# Traveloa land marketplace demo

This branch preserves the existing Traveloa stays experience when the original database is configured. The land marketplace is available at /land; the root falls back to /land only when no database URL is configured.

## Demo flows

- Browse fictional Jaipur plots and filter by locality, land type, city and maximum price.
- Open an approved sample plot to see area, asking price, road access and a dated example verification checklist.
- Submit a seller listing. New submissions start as **Pending review** and only appear on Browse after the staff demo approves them.
- Review sample submissions at /land/staff: approve and publish, hold, reject, or return a case to pending.
- Save a preferred date and time window for a simulated site visit.

## Prototype boundaries

The properties, people and prices are fictional. Seller submissions, review actions and site visit requests are stored in the current browser's local storage only. They are not sent to the server or staff. The staff screen is open and has no authentication. There is no document upload, actual due diligence, legal opinion, appointment booking, checkout, payment, registry process, or postal delivery. Do not enter real personal, property or document information.

The dated verification summary is a UI example and every check is marked as not reviewed. It is not a claim that any land or seller was verified. The legacy Traveloa stay listing creation flow still needs MAP_TOKEN for Mapbox geocoding.

## Running locally

Install dependencies and run npm start. PORT is respected. The land demo does not need a MongoDB connection; the legacy Traveloa stays experience needs its existing environment configuration.

## Before using this as a real service

Replace browser-only state with authenticated server-side workflows and access controls. Add secure seller identity and document collection, role-based staff review, immutable audit history, qualified legal review, notification and visit scheduling, and listing publication checks. Define the buyer/seller agreement, funds flow, cancellation and refund rules, registration workflow, and handling of original documents before accepting payments. Have Indian property counsel review the operating model and each transaction process.
