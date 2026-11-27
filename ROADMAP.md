# Roadmap and scalability

## Stage 1 — hackathon prototype
Responsive Telugu/English web app, keyless demo API, local saved guidance, simulated panels,
documentation and Docker startup.

## Stage 2 — field validation
Pilot with farmers and extension experts; evaluate Telugu dialects, speech accuracy, usability,
low-end Android devices and offline needs. Replace sample content with expert-reviewed regional
knowledge and dated official links.

## Stage 3 — trusted integrations
Integrate verified weather, mandi and government sources under permitted terms. Add Bhashini or
other Indic speech integrations after quality and privacy review. Add retrieval-based answers with
source citations and expert escalation.

## Stage 4 — production
PostgreSQL, secure user accounts, consent, image storage, moderation, audit trails, monitoring,
disaster recovery, notification queues and FPO/extension dashboards.

## Scale considerations
For 50,000+ farmers, plan load tests, caching, horizontal API scaling, queue-based notifications,
regional content governance, database backups, data retention and multilingual support. Do not
assume the current demo architecture is production-ready at that scale.
