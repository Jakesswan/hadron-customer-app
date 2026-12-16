# Hadron Group — Cloud Setup (Supabase)

This is a one-time setup. Once you've finished it, every device that signs in
gets the same data, the customer portal works, and push notifications can fire.

Estimated time: **30–45 minutes**.

---

## 1. Create the Supabase project

1. Go to <https://supabase.com> and sign in (use your Hadron Google account so
   billing and ownership stay in one place).
2. Click **New project** and pick the **Hadron Group** organisation.
3. Project settings:
   - **Name:** Hadron Customer Interface
   - **Database password:** generate a strong one and stash it in 1Password.
   - **Region:** Central EU, Frankfurt (`eu-central-1`). `privacy.html` says the
     data is stored there: if you choose another region, change that page too.
   - **Pricing plan:** Free tier is fine to start. Upgrade to Pro ($25/mo)
     when you go live so the project never pauses.
4. Click **Create new project** and wait ~2 minutes while it provisions.

## 2. Run the schema, then every migration

The schema file on its own is an **old** version of the database. The migrations
add the rules that keep companies apart and the tables that the app uses now.
Do all of the steps below, in this order.

1. In the project dashboard, open **SQL Editor → New query**.
2. Open `supabase-schema.sql` from this repo, copy the **whole file**, paste it
   into the editor, and click **Run**. You should see "Success. No rows returned."
3. Run the files in `supabase/migrations/` the same way, **one at a time, in
   number order**: `0001`, `0002` and so on, up to `0021`. (There is no `0022`.)
   Read the comment at the top of each file first. Stop at the first error and
   solve it before you go on.
   - `0016` uses the `pg_cron` extension: if it can't create it, turn it on under
     **Database → Extensions** and run the file again.
4. Create the Hadron organisation **with this exact id**. Migration `0023` sends
   every RO enquiry to the organisation with this id, so a random id would mean
   that Hadron never receives them:

   ```sql
   insert into public.organisations (id, name, slug, type)
     values ('e955af0c-cbbf-4696-a2b9-5cde4f882892', 'Hadron Group', 'hadron', 'hadron');
   ```

5. Run `0023`. No warning about Hadron's organisation should appear. The file
   contains this project's own address for the `notify` function
   (`https://….supabase.co/functions/v1/notify`): for a new project, change it to
   the new project's address first.
6. Run the later migrations, in order. `0024` expects the notify key in Vault and
   the function `notify_sample_reported()`, so do **step 8** before it.
   - **Skip `0025` on a new project.** Step 8 already creates
     `notify_sample_reported()` so that it fires on `'released'`, which is the
     change `0025` makes. `0025` looks for the old `'reported'` condition, so on
     a new project it stops with "the condition to change was not found". (An
     older project that still has the `'reported'` version does need `0025`.)
     Run `0026` and the later files as usual.
7. Check the result with `supabase/VERIFY_ISOLATION.sql`, and look at
   **Advisors → Security** in the dashboard.

⚠️ **Run each file once, and never run `supabase-schema.sql` again on a database
that has the migrations.** It would put old rules and functions back over the
newer ones.

## 3. Enable auth providers

1. **Authentication → Providers**
2. **Email** is on by default. Under it, turn **Confirm email** ON before you let
   real users in. That needs your own mail sender: set it up under
   **Authentication → Emails → SMTP Settings**.
3. **Google** — click it, toggle **Enable**:
   - Get a Google OAuth client ID at
     <https://console.cloud.google.com/apis/credentials>.
   - Application type: **Web application**.
   - Authorized JavaScript origins:
     - `https://app.hadrongrp.com`
   - Authorized redirect URIs: copy the **Callback URL** Supabase shows
     (looks like `https://YOUR-PROJECT.supabase.co/auth/v1/callback`).
   - Paste the Google **Client ID** and **Client secret** back into Supabase
     and **Save**.

## 4. Set the URL allow-list

1. **Authentication → URL Configuration**
2. **Site URL**: `https://app.hadrongrp.com`
3. **Redirect URLs**: add, one per line:
   - `https://app.hadrongrp.com/**`
   - `http://localhost:8080/` (for local development only)

The domain itself is set up in `docs/CUSTOM_DOMAIN.md`.

## 5. Plug the keys into the app

1. In the project dashboard, **Project Settings → API Keys**.
2. Copy:
   - **Project URL** — visible at the top of Project Settings → General, formatted `https://<project-ref>.supabase.co`
   - **Publishable key** — under "Publishable and secret API keys", starts with `sb_publishable_…`
     (older projects may show this as "anon public" instead — both work)
3. Open `supabase-client.js` and set the two values near the top:

   ```js
   const SUPABASE_URL      = 'https://abcd1234.supabase.co';
   const SUPABASE_ANON_KEY = 'sb_publishable_…';
   ```

4. Both values are public-facing. Row-level security in the database (the schema
   **and** the migrations) is what actually guards the data.

   ⚠️ Never put the **Secret key** (`sb_secret_…`) or the service-role key in a
   file, a function body, a commit or a chat. Those keys pass every access rule.

## 6. Create your first user (Hadron staff)

1. Open the deployed app in a browser.
2. On the login screen, click **Sign up**, and enter your work email and a strong
   password, or sign in with Google.
3. Go back to Supabase → **Authentication → Users**. Confirm your user
   is listed.
4. Open **SQL Editor → New query** and run, replacing the email. (The Hadron
   organisation must be there already, from step 2.)

   ```sql
   update public.profiles
     set role = 'admin',
         organisation_id = 'e955af0c-cbbf-4696-a2b9-5cde4f882892'
     where email = 'you@example.com';
   ```

5. Sign out and back in. Profile should now show "Hadron staff (admin)".

## 7. Check a customer account (smoke test)

1. Sign up a second user with another email address. The database gives every new
   user a private company of their own and makes them its owner, so there is no
   SQL to run.
2. Log in as each user in different browsers, add a site as each, and confirm
   that they see their own data only.
3. Add colleagues to a company from the app: **Team → invite**.

---

## 8. Push notifications

### 8.1. Generate VAPID keys

```bash
npx web-push generate-vapid-keys
```

You'll get a public + private key. Keep both safe.

### 8.2. Paste the public key into push.js

Only the public key. The private key goes into a Supabase secret (8.4), never into a file.

```js
const VAPID_PUBLIC_KEY = 'BNcRdr...';
```

Commit + redeploy.

### 8.3. Install the Supabase CLI (one-time)

```bash
npm install -g supabase
supabase login
supabase link --project-ref <YOUR-PROJECT-REF>
```

`<YOUR-PROJECT-REF>` is the part of your Supabase URL before `.supabase.co`.

### 8.4. Set the secrets

Make up a long random value for `HADRON_NOTIFY_KEY` (for example with
`openssl rand -hex 32`). It is the password for the `notify` function.

```bash
supabase secrets set VAPID_PUBLIC_KEY=<public key>
supabase secrets set VAPID_PRIVATE_KEY=<private key>
supabase secrets set VAPID_SUBJECT=mailto:sales@hadrongrp.com
supabase secrets set HADRON_NOTIFY_KEY=<the random value>
```

`SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set automatically.

### 8.5. Deploy the function

From the root of this repo:

```bash
supabase functions deploy notify
```

### 8.6. Smoke-test it

From the app, sign in, click **Enable push notifications** on the Profile
screen, accept the OS prompt. Then from your terminal. The anon key here is the
project's public `anon` key (the long one that starts with `eyJ`):

```bash
curl -X POST \
  "https://<YOUR-PROJECT-REF>.supabase.co/functions/v1/notify" \
  -H "Authorization: Bearer <YOUR-ANON-KEY>" \
  -H "x-hadron-key: <HADRON_NOTIFY_KEY>" \
  -H "Content-Type: application/json" \
  -d '{
    "user_id":"<your-profile-id>",
    "title":"Hello from Hadron!",
    "body":"If you can see this, push is working.",
    "link":"./"
  }'
```

You should get `{ "delivered": 1, "failed": 0, "removed_endpoints": 0 }` and
the notification should appear on your device.

### 8.7. Send notifications from the database

The `notify` function accepts trusted server calls only. The app itself can't
call it: a signed-in user gets 403. A database trigger calls it instead, through
`pg_net`, and reads the keys from **Supabase Vault**. Never write a key into the
function body, because everyone who can read the function can then read the key.

1. Turn on `pg_net` under **Database → Extensions**.
2. In the dashboard, open **Integrations → Vault** and add two secrets:
   - `hadron_notify_bearer`: the project's public `anon` key (it only gets the
     call past the gateway)
   - `hadron_notify_key`: the same random value as `HADRON_NOTIFY_KEY` in 8.4
3. Migration `0023` uses the same two secrets to tell Hadron's admins about a new
   RO enquiry. Without them the enquiry still arrives in the app.
4. For "Lab report ready", run this in the SQL Editor, with your project's
   address:

```sql
create or replace function public.notify_sample_reported()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  bearer text;
  hkey   text;
begin
  if new.status = 'released' and old.status is distinct from 'released' then
    select decrypted_secret into bearer from vault.decrypted_secrets where name = 'hadron_notify_bearer';
    select decrypted_secret into hkey   from vault.decrypted_secrets where name = 'hadron_notify_key';
    if bearer is not null and hkey is not null then
      perform net.http_post(
        url := 'https://<YOUR-PROJECT-REF>.supabase.co/functions/v1/notify',
        headers := jsonb_build_object(
          'Content-Type', 'application/json',
          'Authorization', 'Bearer ' || bearer,
          'x-hadron-key', hkey
        ),
        body := jsonb_build_object(
          'org_id', new.organisation_id,
          'role',   'customer_admin',
          'title',  'Lab report ready',
          'body',   'Sample ' || coalesce(new.sample_no, new.id) || ' is ready.',
          'link',   '#lims/sample/' || new.id
        )
      );
    end if;
  end if;
  return new;
exception when others then
  return new;   -- a notification that fails never blocks the lab's own work
end $$;

revoke all on function public.notify_sample_reported() from public, anon, authenticated;

drop trigger if exists trg_notify_sample_reported on public.samples;
create trigger trg_notify_sample_reported
  after update on public.samples
  for each row execute function public.notify_sample_reported();
```

---

## Useful queries

Daily traffic:
```sql
select count(*) as users, count(distinct organisation_id) as orgs
from public.profiles;
```

Latest samples across all customers:
```sql
select s.created_at, o.name as org, st.name as site, s.sample_no, s.status
from public.samples s
join public.organisations o on o.id = s.organisation_id
left join public.sites st on st.id = s.site_id
order by s.created_at desc
limit 50;
```

Pending push subscriptions:
```sql
select count(*), count(distinct user_id) from public.push_subscriptions;
```

---

## Where to ask if something breaks

- Schema problem → don't run `supabase-schema.sql` again (see step 2). Find the
  migration that is missing or failed: **Database → Migrations** lists only those
  applied with the CLI or the API, so also compare the tables and functions with
  the files. Take a backup before you change a live database.
- Auth redirect loop → double-check the **Redirect URLs** allow-list in step 4.
- "Cloud not configured" banner in console → step 5 wasn't done.
- RLS denies a query you think should work → run as the user in SQL Editor:
  `set role authenticated; set local "request.jwt.claim.sub" = '<user-uuid>';`
