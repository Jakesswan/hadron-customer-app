# Order an RO Plant (the RO enquiry questionnaire)

A customer fills in an 8-step questionnaire to order a reverse-osmosis plant. The app shows a preliminary engineering
check on the answers, and the enquiry goes to Hadron. Hadron's admins see every enquiry under **Order an RO Plant →
Enquiries** and move it along. The customer sees the progress, never Hadron's internal notes.

Rebuilt on 2026-12-09 from the November handover (the original branch and patch were not on this PC). The client is the
reviewed November code. The migration was written again from the handover's rules and tested in PGlite (see Tests).

## Files

| File | What |
|---|---|
| `ro-enquiry.js` | The whole tool: questions (`STEPS`, `AN`), engineering (`assess`, `ionBalance`, `sansCheck`, `completeness`), screens, sending, lists, staff actions; `selfTest()` (22 checks) |
| `supabase/migrations/0023_ro_enquiries.sql` | Table, RLS, triggers, sequence. Applied to production 2026-12-09. |
| `index.html` | Tile (Calculators, after RO Performance), window `window-roenquiry`, script tag, guest access, icon maps, the `#roenq/` route |
| `sw.js` | App-shell entry |
| `qr-app.js` | `#roenq/<id>` opens one enquiry (the push links to it) |
| `auth-ui.js` | A guest's draft carries into the new account; "RO enquiry" in the sync-refusal sheet |
| `supabase-client.js` | `HG_DB.ro_enquiries` |
| `home.js` | Search words |
| `hadron-icons.js` | The `ro_enquiry` icon |

## How it works

* The questionnaire: about you; what the water is for; how much water; where it comes from; the water analysis (a photo
  or PDF of the lab report up to 1 MB, or 30 typed results with a live ion-balance and TDS:EC check); the site; scope,
  budget and timing; review and send with the POPIA consent. Questions branch on earlier answers. A guest can fill it in;
  sending asks for an account, and the draft carries into it. Offline, a send waits in the app's queue.
* The customer's enquiry is written into their own organisation. A trigger copies it to Hadron's organisation
  (`in-<id>`) with the sender's company, name and login e-mail. When Hadron moves the status, a trigger copies the status,
  and only the status, back. Nothing else crosses organisations.
* Hadron is its organisation id `e955af0c-cbbf-4696-a2b9-5cde4f882892`, never `organisations.type` (any organisation's
  admin can set its own type).
* Statuses: submitted (customer sees "Received"), reviewing, quoted ("Proposal sent"), won ("Order placed"), lost, closed,
  withdrawn.

## Server rules (migration 0023)

* Insert: admin, customer_admin or operator, into their own organisation, as themselves. The server sets `ref`,
  `summary`, `status`, `source_*`, `submitted_by_*`; whatever the app sends for them is ignored.
* One enquiry per request; 25 per person and 50 per organisation in 24 hours (Hadron's copies don't count), checked under
  an advisory lock before a reference number is taken.
* Payload: an `answers` object, at most 64 KB outside the attachments, at most 3 photos (JPEG, PNG, WebP) or PDFs per
  attachment question, 6 MB in all.
* Sent content is write-once. The same answers sent again (a lost reply) change nothing; other answers under a sent id are
  refused with "already sent as RO-…", and the app offers to send them as a new enquiry.
* Only Hadron's owners (admin, customer_admin of Hadron) move a status or write notes; only an organisation's owners hide
  an enquiry (`deleted_at`). No deletes through the API.
* References `RO-YYMM-NNNN` (SA time) from `ro_enquiry_seq`; past 9 999 they grow. Gaps mean nothing.
* Optional push to Hadron's admins ("New RO enquiry — RO-…", nothing a customer typed, at most 10 per 10 minutes) through
  `pg_net` and the `notify` Edge Function, only once two Vault secrets exist: `hadron_notify_bearer` and
  `hadron_notify_key`. Without them enquiries still arrive in the app.
* Internal writes (the copy, the echo) are told apart by `pg_trigger_depth() > 1`. A consequence: a status change from the
  SQL editor is refused like any other non-Hadron caller; use the app as a Hadron admin.

## Deploy order (Jaco's OK at each production step)

1. Apply `0023_ro_enquiries.sql` to project `flttrqcstzprtxcdvexx` (name `0023_ro_enquiries`). No warning about Hadron's
   organisation should appear. Add "approved by Jaco and applied to prod <date>" to the file's header.
2. Run the Supabase security advisor: nothing new for `ro_enquiries`.
3. Only then bump the app version and push to `master` (the app writes to the table).
4. Optional: create the two Vault secrets for the push.
5. Smoke test: a test customer sends with a photo and gets a reference; a Hadron admin sees it with "Sent by" and sets
   "Proposal sent" with a note; the customer sees "Proposal sent" and not the note; a viewer can't send; `#roenq/<id>`
   opens it.

Rollback. App: revert and push. Database (deletes every enquiry): `drop table public.ro_enquiries cascade; drop sequence
public.ro_enquiry_seq;` then drop the 7 `public.ro_enquiries_*` functions (listed in the migration's header).

## Tests (2026-12-09)

* `HG_ROENQ.selfTest()` in the app: 22 checks, all pass.
* The migration in PGlite with Supabase-style roles: 53 checks pass (isolation, refused sends use no number, one per
  request, payload limits, write-once, status echo without notes, a retyped "hadron" organisation gets nothing, the login
  e-mail, references past 9 999, a deleted sender organisation, both caps, grants). With Vault and pg_net faked, the push
  goes out at most 10 times in 10 minutes and carries nothing the customer typed.
* Local app as a guest on a phone-sized screen, light and dark: all 8 steps, the review, and the sign-up sheet on Send.
  Staff view (simulated, no server): engineering pre-size, "Sent by", status editor, escaped customer text, the
  `#roenq/` link. No console errors.
* 0023 applied to production 2026-12-09; the security advisor flags nothing for `ro_enquiries`. Tested against production on 2026-12-10 as signed-in users in SQL (send, resend, the copy to Hadron, status and note); both test rows were deleted.

## Open decisions (defaults ship unless Jaco decides otherwise)

* An e-mail to sales@ per enquiry: not built (needs a mail provider in an Edge Function).
* Enquiries into the ERP as leads: not built.
* Wording: "Rent or finance", the budget bands in rand, the offer to arrange a water test, `sales@hadrongrp.com` for
  "Email it instead".
* Limits: 25 per person, 50 per company, 10 pushes per 10 minutes.
* English only, like the Softener and Boiler tools.
