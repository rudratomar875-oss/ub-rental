# Security Specification for UB Rental

## Data Invariants
1. A booking must have a valid `vehicleId` that exists in the `vehicles` collection.
2. A booking's `customerId` must match the `request.auth.uid`.
3. A review can only be created for a vehicle that the user has booked and completed (or at least booked).
4. Administrative actions (like updating vehicle details or verifying payments) can only be performed by users with the `admin` role in the `users` collection.
5. Document IDs must be alphanumeric and of reasonable length.
6. PII (customer phone, Aadhaar, license info) should be restricted to the owner and admins.

## The "Dirty Dozen" Payloads (Red Team Tests)
1. **Malicious ID**: Attempt to create a vehicle with an ID like `../../secrets`.
2. **Identity Spoofing**: User A attempts to create a booking with `customerId` of User B.
3. **Privilege Escalation**: User attempts to update their own `role` to `admin` in the `users` collection.
4. **Shadow Field Injection**: Adding an `isVerified: true` field to a booking payload during creation.
5. **State Shortcutting**: User attempts to update a booking status directly to `confirmed` without admin verification.
6. **Price Tampering**: User attempts to set `totalAmount: 0` in their booking request.
7. **Resource Poisoning**: Uploading a 2MB string as a vehicle name.
8. **Orphaned Write**: Creating a review for a vehicle that doesn't exist.
9. **Query Scraping**: Attempting to list all bookings without filtering by `customerId`.
10. **Immortality Breach**: Attempting to change the `createdAt` timestamp of an existing booking.
11. **PII Leak**: An authenticated user attempting to `get` the private details of another user's booking.
12. **Terminal State Modification**: Attempting to change a `completed` or `cancelled` booking back to `pending`.

## Test Runner (Simplified Concept)
The `firestore.rules.test.ts` (conceptual) will verify these via the Firebase Emulators.
