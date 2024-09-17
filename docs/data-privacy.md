# Data Privacy in DaMP

## Overview

DaMP (Diet and Meal Planner) is designed with a strong focus on user privacy, leveraging a hybrid Peer-to-Peer (P2P) architecture to minimize centralized data storage and give users control over their personal information.

## Key Privacy Features

### 1. Decentralized Data Storage

- User data is primarily stored locally on the user's device.
- Minimal personal information is stored on the central server (only for authentication purposes).

### 2. End-to-End Encryption

- All data shared between peers is encrypted end-to-end.
- Only the intended recipient can decrypt and read the shared data.

### 3. User Consent for Data Sharing

- Users have granular control over what data is shared with peers.
- Consent is explicitly required before any data is shared on the P2P network.

### 4. Minimal Central Server Interaction

- The central server does not have access to user's meal plans, recipes, or health data.
- Server interactions are limited to authentication, peer discovery, and anonymous analytics.

### 5. Anonymous Analytics

- Usage data sent to the central server is anonymized and aggregated.
- Users can opt-out of analytics collection.

## Data Handling Practices

### Personal Data Collection

- Email address (for account creation)
- Public key (for P2P encryption)
- Basic profile information (optional)

### Data Storage Locations

1. Local Device:
   - All user-generated data (meal plans, recipes, health information)
   - Encrypted private key

2. P2P Network:
   - Encrypted backups of user data (with explicit consent)

3. Central Server:
   - Email address
   - Hashed password
   - Public key

### Data Encryption

- Local data is encrypted using the Web Crypto API.
- P2P data transfers use libsodium for end-to-end encryption.
- Communication with the central server is secured via HTTPS.

### Data Retention and Deletion

- Users can delete their account and all associated data at any time.
- Local data can be cleared from the device within the app settings.
- P2P shared data is automatically removed from peers after a set period.

## User Rights and Controls

- Access and download all personal data stored in the app.
- Modify or correct personal information at any time.
- Choose what data to sync across devices or share with peers.
- Opt-out of P2P data sharing entirely.

## Compliance

- GDPR compliant for EU users.
- Adheres to CCPA requirements for California residents.
- Regular privacy impact assessments are conducted.

## Third-Party Services

- DaMP does not share personal data with third parties.
- Anonymous, aggregated data may be used for app improvement and research purposes.

## Updates to Privacy Policy

Users will be notified of any changes to our data handling practices or privacy policy through the app and via email.

For any privacy concerns or questions, please contact our Data Protection Officer at privacy@damp-app.se.
