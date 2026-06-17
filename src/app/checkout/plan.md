# Checkout Page Plan

## Current State
- **Logic**: Client-side form for shipping details (name, email, phone, address, city, state, pincode). Integrates with Razorpay via `/api/razorpay/create-order` and `/api/razorpay/verify-payment`.
- **Layout**: Two columns. Left side is the shipping form. Right side is a sticky order summary showing items and total.
- **UX**: Button is disabled until required fields are filled. Switches to "Processing..." during API calls.
- **Aesthetics**: Standard utility-class form inputs. Functional but lacks a premium, high-trust visual feel.

## Planned Changes
*(Waiting for user input...)*
