# P2P API Design for DaMP

## Overview

This document outlines the API design for the Peer-to-Peer (P2P) network in the DaMP application. The API will facilitate communication between peers and with the minimal central server hosted on Bahnhof in Sweden.

## P2P Network Protocol

We'll use WebRTC for direct peer-to-peer connections, with a simple signaling server to facilitate initial connections.

### Signaling Server API

Base URL: `https://signal.damp-app.se`

#### Endpoints:

1. **Register Peer**
   - `POST /register`
   - Request: `{ peerId: string, publicKey: string }`
   - Response: `{ token: string }`

2. **Get Online Peers**
   - `GET /peers`
   - Response: `{ peers: [{ peerId: string, publicKey: string }] }`

3. **Send Offer**
   - `POST /offer`
   - Request: `{ from: string, to: string, offer: RTCSessionDescriptionInit }`
   - Response: `{ success: boolean }`

4. **Get Offers**
   - `GET /offers/:peerId`
   - Response: `{ offers: [{ from: string, offer: RTCSessionDescriptionInit }] }`

5. **Send Answer**
   - `POST /answer`
   - Request: `{ from: string, to: string, answer: RTCSessionDescriptionInit }`
   - Response: `{ success: boolean }`

### P2P Data Sync Protocol

Once a WebRTC connection is established, peers will use a custom protocol for data synchronization:

1. **Sync Request**
   - `{ type: 'SYNC_REQUEST', lastSyncTimestamp: number }`

2. **Sync Response**
   - `{ type: 'SYNC_RESPONSE', data: EncryptedData, timestamp: number }`

3. **Data Update**
   - `{ type: 'DATA_UPDATE', entityType: string, entityId: string, data: EncryptedData, timestamp: number }`

4. **Conflict Resolution Request**
   - `{ type: 'CONFLICT_RESOLUTION', entityType: string, entityId: string, localVersion: EncryptedData, remoteVersion: EncryptedData }`

5. **Conflict Resolution Response**
   - `{ type: 'CONFLICT_RESOLUTION_RESULT', entityType: string, entityId: string, resolvedData: EncryptedData }`

## Central Server API

Base URL: `https://api.damp-app.se`

### Authentication

- All endpoints except `/auth/register` and `/auth/login` require a valid JWT token in the Authorization header.

### Endpoints

1. **User Registration**
   - `POST /auth/register`
   - Request: `{ email: string, password: string, publicKey: string }`
   - Response: `{ token: string, userId: string }`

2. **User Login**
   - `POST /auth/login`
   - Request: `{ email: string, password: string }`
   - Response: `{ token: string, userId: string }`

3. **Get User Profile**
   - `GET /user/profile`
   - Response: `{ userId: string, email: string, publicKey: string }`

4. **Update User Profile**
   - `PUT /user/profile`
   - Request: `{ email?: string, publicKey?: string }`
   - Response: `{ success: boolean }`

5. **Get App Version**
   - `GET /app/version`
   - Response: `{ version: string, updateRequired: boolean }`

6. **Submit Anonymous Analytics**
   - `POST /analytics`
   - Request: `{ eventType: string, eventData: object }`
   - Response: `{ success: boolean }`

## Data Encryption

- All data shared between peers must be encrypted using the recipient's public key.
- The central server never receives unencrypted user data.

## Consent Management

- Before sharing any data, peers must exchange and verify consent tokens.
- Consent tokens are signed by the user's private key and contain permissions for specific data types.

## Error Handling

- All API responses should include appropriate HTTP status codes.
- Error responses should include a message field with a human-readable error description.

This P2P API design provides a framework for secure and efficient data sharing between peers in the DaMP application, with minimal reliance on the central server. The central server primarily handles authentication, initial peer discovery, and non-sensitive operations like app version checking and anonymous analytics.
