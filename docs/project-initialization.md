Project: DaMP (Diet and Meal Planner)

DaMP is a Progressive Web Application (PWA) with a hybrid architecture, combining a central PostgreSQL database with a peer-to-peer (P2P) network. The project aims to provide users with personalized meal planning, nutritional tracking, and recipe management while ensuring data privacy and offline functionality.

Key Technical Aspects:

1. Central Database:
   - PostgreSQL database hosted on a Bahnhof server in Sweden
   - Stores authoritative food data, nutritional information, and categories
   - Managed by the developer for quality control and updates

2. Client-Side Storage:
   - IndexedDB for local data storage in the PWA
   - Mirrors the central database structure with additional user-specific data

3. P2P Network:
   - WebRTC for direct peer-to-peer connections
   - Distributed Hash Table (DHT) for peer discovery
   - Allows sharing of user-generated content and faster data propagation

4. Synchronization:
   - Periodic syncs between client IndexedDB and central PostgreSQL database
   - P2P sync for sharing user-generated content and faster update propagation
   - Conflict resolution strategies prioritizing the central database as authoritative

5. PWA Features:
   - Offline functionality using Service Workers
   - Installable on various devices
   - Push notifications for reminders and updates

6. Security:
   - End-to-end encryption for P2P data transfers
   - Local encryption of sensitive user data
   - JWT-based authentication for central server communication

7. API:
   - RESTful API built with Node.js for central server communication
   - Endpoints for data sync, user authentication, and data submission

8. Core Features:
   - Meal planning with a MINLP solver algorithm
   - Recipe management and sharing
   - Nutritional tracking and goal setting
   - Shopping list generation

9. User Experience:
   - React-based frontend with Material-UI components
   - Customizable themes including dark mode
   - Internationalization support

10. Data Flow:
    - Central server as the authoritative source for core food data
    - Clients sync with the central server and can share data peer-to-peer
    - User-generated content can be submitted to the central server for review

The project is being developed by a sole developer, with a phased approach covering setup, core feature implementation, P2P networking, advanced features, user experience enhancements, security, performance optimization, and deployment.

