# Plotlane sandbox

The land branch starts a self-contained, server-backed fictional marketplace. Run `npm ci` then `npm start`; browse /land. On Render, the existing build/start settings work. No payment, messaging, identity, or legal provider is enabled. The original Traveloa app is preserved in legacy-app.js; enable TRAVELOA_LEGACY=true only for that legacy deployment.

Use /sandbox to select the buyer, seller, intake, field, lawyer, reviewer, coordinator, finance, support or administrator. Each browser obtains a separate random fictional workspace. Copy its code to a second browser to share that same fictional workspace. Never use real data or credentials. All sample records, photos and documents are illustrative, not actual advertised properties.

ATLASDB_URL enables MongoDB-backed workspace and session persistence. Without it, JSON files in .plotlane-data (or PLOTLANE_DATA_DIR) persist on the current instance filesystem; Render ephemeral storage does not survive replacement or restart deployment. SESSION_SECRET should be a strong random secret; without it sandbox sessions reset on process restart. SANDBOX_MODE=false refuses to start: real financial/legal services are not implemented.

Explore the complete sandbox flow: buyer saves/visits or makes offer and messages seller; seller creates listing and adds sample documents; intake assigns field, field records evidence, intake accepts QA, advocate records sample opinion, reviewer independently publishes; buyer reserves and simulates payment, coordinator records each evidence gate, buyer acknowledges handover. Finance handles simulated refunds. Customer support has ticket conversation and resolution. Admin manages sandbox policy and user access.

The assistant uses deterministic grounded sandbox responses. Photos are illustrative, not evidence. Documents are generated sample text records. Real provider integrations, live legal checks, identity verification, delivery, actual escrow, and real communications require separately approved implementation and are deliberately disabled.
