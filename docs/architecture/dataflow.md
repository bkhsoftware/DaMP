# Data Flow in DaMP's Hybrid P2P Architecture

## Overview

This document describes the flow of data in DaMP's hybrid Peer-to-Peer (P2P) architecture, highlighting how information moves between peers and interacts with the minimal central server.

## Key Components

1. Client PWA (Peer)
2. P2P Network
3. Central Server (Bahnhof, Sweden)

## Data Flow Scenarios

### 1. User Registration and Authentication

1. User initiates registration in the PWA
2. PWA generates a public/private key pair locally
3. PWA sends registration request to the central server with email, password, and public key
4. Central server stores user information and returns a JWT
5. PWA stores the JWT and private key securely in local storage

### 2. Peer Discovery

1. PWA connects to the central server's signaling service
2. PWA requests a list of active peers from the signaling service
3. Signaling service returns a list of peer IDs and their public keys
4. PWA initiates WebRTC connections with peers using the signaling service

### 3. Data Synchronization Between Peers

1. Peer A makes a change to local data (e.g., creates a new meal plan)
2. Peer A's PWA encrypts the changed data using peers' public keys
3. Peer A's PWA sends sync request to connected peers
4. Receiving peers (B, C, etc.) decrypt the data using their private keys
5. Receiving peers merge the changes into their local databases
6. In case of conflicts, peers use a predefined conflict resolution strategy

### 4. Offline Data Creation/Modification

1. User creates or modifies data while offline
2. PWA stores changes in local IndexedDB
3. PWA flags the data for synchronization
4. When the user comes online, the PWA initiates sync process with peers

### 5. Meal Planning Algorithm Execution

1. User requests a meal plan generation
2. PWA executes the meal planning algorithm locally using IndexedDB data
3. If connected to peers, PWA may request additional data or processing power
4. Generated meal plan is stored locally and flagged for sync with peers

### 6. Anonymous Analytics

1. PWA collects anonymous usage data
2. At predetermined intervals, PWA sends aggregated, anonymized data to the central server
3. Central server stores analytics data for app improvement purposes

### 7. Application Updates

1. Central server hosts new application versions
2. PWA periodically checks for updates with the central server
3. If an update is available, PWA downloads and applies the update
4. PWA may also receive update notifications from peers

## Data Storage

- Primary data storage is in the client's IndexedDB
- Encrypted backups of user data may be stored on peers with user consent
- Central server only stores essential user account information and anonymous analytics

## Security Measures

- All peer-to-peer data transfers are end-to-end encrypted
- Communication with the central server is secured via HTTPS
- Sensitive local data is encrypted before storage in IndexedDB
- Users have granular control over what data is shared with peers

This data flow design ensures that DaMP operates primarily in a decentralized manner, with the central server providing essential services for authentication, peer discovery, and application updates.
