# DaMP Component Descriptions

## User Interface

The user interface of DaMP is built using React.js and follows a component-based architecture. It is designed to be responsive, accessible, and intuitive.

Key aspects:
- Utilizes Material-UI for consistent and customizable design
- Implements responsive design for various device sizes
- Supports theme customization, including flag-based themes
- Provides clear offline mode indicators and sync status

Main components:
- Dashboard: Displays summary of meal plans, nutritional information, and quick actions
- Meal Planner: Interface for creating and managing meal plans
- Recipe Browser: For searching and viewing recipes
- Shopping List: Displays generated shopping lists based on meal plans
- User Profile: For managing user information and preferences
- Settings: For app configuration and theme selection

## P2P Network Manager

The P2P Network Manager is responsible for handling all peer-to-peer communications and data sharing.

Key features:
- Establishes and manages WebRTC connections between peers
- Implements a Distributed Hash Table (DHT) for peer discovery and data location
- Manages data sharing and synchronization between peers
- Handles encryption and decryption of shared data

Main components:
- Connection Manager: Establishes and maintains peer connections
- DHT Implementation: Manages the distributed hash table for the network
- Data Sync Engine: Synchronizes data between peers
- Encryption Module: Handles end-to-end encryption for shared data

## Local Database

The local database is implemented using IndexedDB, with Dexie.js as a wrapper for easier management. It enables offline functionality and local data persistence.

Key features:
- Stores user data, meal plans, recipes, and shopping lists
- Implements versioning for conflict resolution during sync
- Provides fast, asynchronous data access
- Supports complex queries for efficient data retrieval
- Manages local storage of user data and shared network data
- Implements versioning for conflict resolution in P2P sync

Main stores:
- UserProfile: Stores user information and preferences
- MealPlans: Stores user's meal plans
- Recipes: Stores recipe information
- ShoppingLists: Stores generated shopping lists
- SyncQueue: Manages changes for synchronization with the server
- NetworkPeers: Stores information about known peers
- SharedData: Manages data shared across the P2P network

## Meal Planning Algorithm

The meal planning algorithm is a core component of DaMP, responsible for generating personalized meal plans based on user preferences and nutritional requirements.

Key features:
- Utilizes a Mixed Integer Non-Linear Programming (MINLP) solver
- Considers user dietary preferences, restrictions, and health goals
- Optimizes for nutritional balance and variety
- Supports both online and offline operation

Main steps:
1. Input processing: Parse user preferences and nutritional requirements
2. Food selection: Choose appropriate foods from the database
3. Optimization: Use MINLP solver to create optimal meal combinations
4. Output generation: Format the meal plan for user presentation

## Data Encryption Module

The Data Encryption Module is responsible for ensuring the security of sensitive user data both at rest and in transit.

Key features:
- Implements AES-256 encryption for data at rest
- Uses TLS 1.3 for secure data transmission
- Manages encryption keys securely
- Provides APIs for encrypting and decrypting data

Main components:
- Encryption Engine: Performs the actual encryption and decryption operations
- Key Management: Securely stores and manages encryption keys
- Policy Enforcer: Ensures that encryption is applied according to defined policies

## Offline Functionality Manager

The Offline Functionality Manager ensures that the app remains fully functional without an internet connection.

Key features:
- Manages the Service Worker for offline asset caching
- Coordinates with the Sync Manager for offline data changes
- Provides offline status information to the UI

Main components:
- Service Worker Manager: Handles registration and updates of the Service Worker
- Offline Detection: Monitors network status and triggers offline mode
- Offline Action Queue: Manages actions performed while offline for later synchronization

## Sync Manager

The Sync Manager is responsible for keeping data consistent between the local database and the server.

Key features:
- Implements a bi-directional sync mechanism between local storage and P2P network
- Handles conflict resolution using a version-based approach
- Supports offline changes and background synchronization with peers
- Provides sync status indicators to the user interface

Main components:
- P2P Sync Engine: Manages synchronization with the P2P network
- Conflict Resolver: Manages and resolves conflicts between local and network data
- Queue Manager: Manages the queue of changes to be synced
- Network Monitor: Detects network status to initiate sync when online
- Sync Executor: Performs the actual data synchronization with peers and central server

The Sync Manager ensures that users have access to their latest data across all devices while maintaining a seamless offline experience.

## Central Services Client

A new component that interfaces with the remaining centralized services.

Key features:
- Manages communication with central authentication service
- Handles initial peer discovery and network entry
- Facilitates application updates
- Provides fallback for critical operations when P2P network is unavailable

Main components:
- Auth Client: Interfaces with the central authentication service
- Network Entry Manager: Handles initial peer discovery and network join
- Update Manager: Manages application updates from the central server
- Fallback Operations Handler: Manages critical operations via central server when necessary

## User Consent Manager

A new component to manage user consent for data sharing in the P2P network.

Key features:
- Presents clear information about P2P data sharing benefits and risks
- Manages user consent for sharing specific types of data
- Provides interfaces for users to review and modify their sharing settings

Main components:
- Consent UI: User interface for managing sharing preferences
- Consent Store: Securely stores user consent information
- Data Classifier: Categorizes data for selective sharing based on user preferences

## API Gateway

The API Gateway serves as the single entry point for all client-server communications.

Key features:
- Handles request routing to appropriate microservices
- Implements rate limiting and throttling
- Manages API versioning
- Provides basic request/response transformation

Main components:
- Router: Directs incoming requests to the appropriate service
- Rate Limiter: Enforces usage limits to prevent abuse
- Transformer: Modifies requests/responses as needed
- Monitoring: Tracks API usage and performance

## User Authentication Service

The User Authentication Service manages user identity and access control.

Key features:
- Implements JWT-based authentication
- Supports multi-factor authentication
- Manages user sessions and access tokens
- Integrates with external identity providers (e.g., OAuth)

Main components:
- Token Generator: Creates and validates JWTs
- Password Manager: Handles secure password hashing and verification
- Session Manager: Tracks active user sessions
- MFA Handler: Manages multi-factor authentication processes

## Data Sync Service

The Data Sync Service manages the synchronization of data between the client and server.

Key features:
- Implements bi-directional sync protocol
- Handles conflict resolution
- Manages data versioning
- Provides sync status and progress information

Main components:
- Sync Protocol Handler: Implements the sync algorithm
- Conflict Resolver: Manages and resolves data conflicts
- Version Manager: Tracks and updates data versions
- Sync Status Tracker: Monitors and reports sync progress

## Food Database Service

The Food Database Service manages the comprehensive database of food items and their nutritional information.

Key features:
- Provides CRUD operations for food items
- Supports complex queries for nutritional information
- Manages food categories and relationships
- Integrates with external nutritional databases for updates

Main components:
- Query Engine: Handles complex nutritional queries
- Update Manager: Manages regular updates to the food database
- Category Manager: Maintains food categorization system
- External Integration: Interfaces with third-party nutritional databases

## Analytics Service

The Analytics Service collects and processes user behavior data to improve the app and provide insights.

Key features:
- Tracks user interactions and app usage patterns
- Generates reports on key metrics
- Supports A/B testing
- Ensures GDPR compliance with data collection

Main components:
- Event Tracker: Collects user interaction events
- Report Generator: Creates analytics reports
- A/B Test Manager: Sets up and manages A/B tests
- Data Anonymizer: Ensures user data is anonymized for analysis
