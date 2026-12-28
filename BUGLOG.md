## Task 2: Booking Engine Bug Fixes

## Bug Log

| # | Complaint(s) | Symptom (what people saw) | Root cause (file, function, why it was wrong) | Fix | Test that proves it |
|---|---|---|---|---|---|
| 1 | C2 | The Saturday booking page did not show the 11:00 pm slot at Vijay Nagar, even though the venue was open until midnight. | `src/venues.js`, slot opening-hours logic: Friday and Saturday late closing hours were not correctly included. | Updated the opening-hours logic to include the 23:00 slot on Fridays and Saturdays. | `test/slots.test.js`: "VN-C1 on a Saturday also has the late 23:00 slot". |
| 2 | C3 | A Thursday 5:00 pm box-cricket booking was charged Rs 800 instead of Rs 1,400. | `src/pricing.js`, `priceFor()`: the peak-price condition did not include the 17:00 starting hour. | Changed the peak-hour condition so that pricing starts at 17:00. | `test/pricing.test.js`: "weekday box cricket: off-peak before 17:00, peak from 17:00". |
| 3 | C5 | A valid Indian mobile number entered with the +91 country code was rejected. | `src/phone.js`, `normalisePhone()`: the phone number was not correctly normalized before validation. | Removed spaces and hyphens, removed the Indian country code or leading zero, and validated the remaining 10-digit number. | `test/holds.test.js`: "one phone number may hold at most 2 slots at a time, however it is written" verifies that a +91 prefixed mobile number is accepted with HTTP 201. |

## Final Test Results

- Total tests passed: 39
- Total tests failed: 0
- Final result: All 39 tests passed successfully.

## Additional Fix

Added a database migration named `db/migrations/002_prevent_double_bookings.sql` to prevent more than one active hold or confirmed booking for the same slot using a partial unique index.

## Replay Verification

- Replay date: 2026-11-28
- Requests processed: 497
- Fingerprint: `43ce276db1`
- Result: Every response matched the expected result.

- Replay date: 2026-12-05
- Requests processed: 499
- Fingerprint: `c81cc53bd3`

## Evidence

Before-fix and after-fix screenshots for C2, C3 and C5 are included in this repository.
