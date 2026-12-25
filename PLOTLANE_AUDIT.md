# Plotlane blueprint re-audit — 25 Dec 2026
Reference: Plotlane_End_to_End_Product_Blueprint.pdf (84 pages; S01–S46, four mobile layouts, T01–T24).
This is a **fictional sandbox**, not a real property brokerage, legal opinion, payment or government integration. The following records distinguish implemented screens from exact production contract parity.

| Screen | Implementation / improvement | Remaining limitation |
|---|---|---|
| S01 Browse | Dense 6/4/3/2 photo grid; one heading; slim filters, minimum area, price and sort | No infinite cursor UI; sample photography |
| S02 Map search | Split list/map, prices, marker-card focus, bbox search | External tile availability, no dedicated mobile draggable sheet |
| S03 Detail | Gallery, facts, review, map, fee estimate, mobile booking access | Coarse fictional location, not actual parcel |
| S04 Gallery | Next/previous, keyboard, touch, zoom, thumbnails | No actual capture metadata |
| S05 Saved | Server-backed saved properties | No optimistic toggle; delisted handling limited |
| S06 Compare | Up to three saved properties in aligned table | Selection supports any three saved plots; no scoring |
| S07 Review | Illustrative public findings and scope | No authentic signed review, PDF or expiry policy |
| S08 Help | Searchable categories and support | No formal article approval/version workflow |
| S09 Sign-in | Password visibility, safe return path, sandbox accounts separate | No live identity provider or MFA |
| S10 Register | Email, optional fictional mobile, password, consent | No live phone/email deliverability |
| S11 Verify/recover | Sandbox fixed code and temporary recovery context | No real OTP provider or separate hashed email/phone challenge |
| S12 Buyer dashboard | Saved, visits, purchases, offers, notifications | Limited next-action ranking |
| S13 Profile | Name, language, password, marketing preference | No live re-verification or session revocation |
| S14 Visit | Date, time, party, conflict rejection and staff confirmation | No real-world visit or external calendar |
| S15 Visits | List, reschedule and cancellation | No live directions/disclosure |
| S16 Messaging | Participant-gated threads, timestamps, notifications | No real-time websocket, file attachments or read receipts |
| S17 Assistant | Grounded deterministic listing/process help, support links | No LLM integration |
| S18 Seller dashboard | Inventory, review state and enquiries | Limited visit/task metrics |
| S19 Basics | Private draft, edit, price/area validation | Area in sq yd; no autosave on blur |
| S20 Location/photos | Manual location, map, visual sample-photo selection | No real photo upload or drag/reorder |
| S21 Documents | Four required synthetic document types; sample text upload, access checks | No actual file scanning/object storage |
| S22 Submit | Exact listing summary, four required docs, declaration, revision snapshot | No real legal mandate |
| S23 Progress | Timeline/history, held revision resumes original review stage | No actual SLA or assignment deadlines |
| S24 Enquiries | Offers, accept or decline | Counteroffer flow implemented; offer expiration pending |
| S25 Initiation | Verified sandbox account, exclusive reservation, funding rail | No waitlist |
| S26 Token | Quote expiry, remaining price, explicit simulation | No external agreement/payment intent |
| S27 Payment result | Success/failure retry, receipt; replay blocked | No external bank receipt |
| S28 Purchase | Stage timeline, coordinator, funding, documents, appointment, handover | Blocker and resolution workflow; no comprehensive task ownership/SLAs |
| S29 Loan | Cash/loan, preferred bank, contribution, plan reference, consent | No real bank application |
| S30 Registration | Separate party confirmations, reschedule, registration evidence gate | No government office integration |
| S31 Vault | Participant-scoped download of synthetic text files | No actual escrow, expiring storage URLs or versions |
| S32 Handover | Preference, packet tracking, custody and receipt confirmation | No courier integration/physical document delivery |
| S33 Ops | Role-scoped navigation and queue metrics | No SLA urgency analytics |
| S34 Intake | Queue + eligibility, hold / rejection reason, assignment | Limited configurable rubric |
| S35 Review workspace | Evidence, history, actions | No full private-data/assigned-case ACL matrix |
| S36 Field queue | Assigned inspections | No offline cache |
| S37 Field evidence | Dedicated page; check-in, road width, condition, findings | Manual fictional coordinates, no capture video |
| S38 Lawyer | Dedicated page; structured ownership, encumbrance, planning findings | No actual professional signature |
| S39 Publication | Dedicated review; maker/checker, consent, discrepancy blocking | No automatic review expiry |
| S40 Transaction ops | Evidence-based consecutive transitions, two-party appointment confirmation | Simulated evidence still user-entered |
| S41 Finance | Ledger, refund queue and export | No second finance approver or provider reconciliation |
| S42 Support inbox | Ticket queue and reply/resolve | Assignment, priority, escalation and status filters; no timed SLA |
| S43 Support thread | Customer-safe reply; reopened by new reply | No safe attachments |
| S44 Admin | Suspend/activate, sandbox invitation record | No live invite delivery, MFA or dual approval |
| S45 Policies | Version history snapshot, audit CSV, sandbox fee settings | No dual-approval rollout |
| S46 Notifications | Server-persisted, read/unread filter, individual and all read, deep links | No email/SMS/push delivery |

## Contracts
Core state transitions, JSON command aliases, scoped read APIs, request validation, CSRF, file-backed sandbox tests and Mongo option are implemented. Exact REST request/response examples, durable distributed transactions, full schema/index design, object storage, provider webhooks, outbox, independent approvals, production secrets/session management and launch-gate requirements are not complete. Do not enable live actions.

## Regression coverage
Run `node tests/plotlane-contract.cjs`. This uses real registered Express handler functions, actual state transitions and file-backed store with a lightweight offline HTTP adapter (not a real HTTP server or real browser). It checks 54 screen route renders, 60 action checks, multiple access assertions, full seller review → public listing → buyer loan reservation → registration → handover, payment failure/retry and refund paths, messaging, visits, support, admin and scoped API calls.
