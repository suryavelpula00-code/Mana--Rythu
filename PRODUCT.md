# Product vision and requirements

## Problem and purpose
Farmers may face language, literacy, connectivity and fragmented-information barriers when seeking
timely crop guidance. Mana Rythu aims to make basic agricultural information easier to access
through Telugu voice and simple text, with English as a secondary language.

## Target users and beneficiaries
Primary users are smallholder and family farmers in Andhra Pradesh and Telangana, including
people more comfortable speaking than typing. Secondary beneficiaries include farmer producer
organizations, extension workers, rural service centres and agricultural educators.

## Expected impact and business potential
Potential impact includes faster access to understandable information, better preparation for
extension visits, improved awareness of official information and reduced friction in seeking help.
Possible future models include institutional licensing, FPO partnerships, CSR-funded deployments
and paid tools for agri-service organizations. No revenue model is validated by this prototype.

## Assumptions
- Farmers may have Android phones and intermittent connectivity.
- Telugu is the default language; English is available.
- Initial launch geography is Andhra Pradesh and Telangana.
- No live data credentials are supplied; all sample weather, market and scheme data are labelled.
- The first version is a demonstration, not a replacement for extension services.

## Functional requirements
1. Telugu-first welcome screen and English language switch.
2. Voice capture where browser support exists; editable transcript.
3. Telugu/English typed Q&A with category classification and follow-up prompts.
4. Speech playback where browser support exists.
5. Crop photo selection and preview; no automated diagnosis is claimed.
6. Weather, market, schemes and seasonal guidance panels with simulated-data labels.
7. Irrigation/fertilizer prompts that request crop and field context rather than invent dosage.
8. Local farmer profile, conversation history and saved guidance.
9. Offline state indicator and local saved data.
10. Responsive mobile-first interface and Android wrapper pathway.

## Advantages and disadvantages
Advantages: simple deployment, no API keys required, Telugu-first interaction, transparent demo
data, offline persistence for saved content, low-cost open-source stack.
Disadvantages: browser voice support varies; no verified live weather/market/scheme feeds; photo
analysis is not connected; local storage is device-specific; no production authentication or
multi-device synchronization.

## Dependencies and implementation challenges
Speech recognition and speech synthesis depend on browser/device support and language packs.
Live services need official data sources, API agreements, rate limits and freshness monitoring.
Reliable Telugu speech recognition may require evaluating specialized speech APIs and rural
accent/dialect coverage. Scaling requires a production database, authentication, observability,
security review and human agronomy governance.
