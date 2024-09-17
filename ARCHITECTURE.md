# DaMP Architecture

This document provides an overview of the DaMP (Diet and Meal Planner) application architecture.

## System Overview

DaMP is designed as a Progressive Web Application (PWA) with a focus on local-first data management and optional cloud synchronization. 

For a comprehensive overview of the DaMP system architecture, including key features, data flow, and scalability considerations, refer to: 
- [System Overview](./docs/architecture/system-overview.md).

## Key Components

1. P2P Network:
   - WebRTC for peer connections
   - Distributed Hash Table (DHT) for peer discovery and data location
   - Data encryption for shared user data
   - Optional data sharing with clear user consent

2. Central Services:
   - User authentication and management
   - Initial peer connection and network entry
   - Application updates distribution
   - Fallback for critical operations

3. Client-Side Application:
   - Progressive Web App (PWA) for cross-platform compatibility
   - Local-first data management with IndexedDB
   - Offline functionality
   - P2P network interface

4. Shared Components:
   - Meal planning algorithm (distributed version)
   - Data synchronization and conflict resolution

For detailed information on each component, refer to:
- [Component Descriptions](./docs/architecture/component-descriptions.md)

## Data Flow

1. User data is primarily stored and processed locally on the client device.
2. Optional: Encrypted user data is shared across the P2P network for backup and synchronization.
3. Peers connect and share data directly when online.
4. Central services provide authentication, initial connections, and critical operations.

For a detailed explanation of data flow within the system, see [Data Flow](./docs/architecture/data-flow.md).

![Data Flow Diagram](./docs/diagrams/data-flow.png)

## Database Design

DaMP uses a hybrid database approach with a local-first strategy and optional cloud synchronization.

- [Database Overview](./docs/database/database-overview.md)
- [Local Database Design](./docs/database/local-database-design.md)
- [Cloud Database Design](./docs/database/cloud-database-design.md)
- [Data Synchronization Strategy](./docs/database/data-synchronization.md)

### Entity-Relationship Diagrams

- [Local Database ERD](./docs/database/diagrams/local-db-erd.png)
- [Cloud Database ERD](./docs/database/diagrams/cloud-db-erd.png)

## Security and Privacy

- End-to-end encryption for all P2P data transfers
- Optional data sharing with clear user consent
- Encryption of shared user data, accessible only by the owner

For more details on our security measures, refer to:
- [Security Plan](./docs/security-plan.md)

## Deployment and DevOps

The hybrid P2P approach significantly reduces server infrastructure needs. For details on our streamlined deployment process, refer to:
- [Deployment and DevOps Plan](./docs/deployment-devops-plan.md)

## Scalability

Our scalability strategy is outlined in [Scalability](./docs/architecture/scalability.md).

## Architecture Decision Records

For key architectural decisions, including the adoption of a hybrid P2P approach, refer to:
- [Architecture Decision Records](./docs/ADRs/)

## Technology Stack

### Frontend
- React.js with Hooks
- Progressive Web App (PWA) using Create React App
- Redux with Redux Toolkit for state management
- Material-UI for component library
- IndexedDB with Dexie.js for offline storage
- Workbox for service worker management

### Backend
- Node.js runtime
- Express.js framework
- PostgreSQL database
- Sequelize ORM

### API
- RESTful API
- JWT for authentication

### Cloud Services
- PostgreSQL will serve as our primary database for cloud storage
- Heroku Postgres will be used for hosting the cloud database
- Sequelize will be employed as an Object-Relational Mapper (ORM) for easier interaction with PostgreSQL

### Development Tools
- Git & GitHub for version control
- npm for package management
- Webpack for bundling
- ESLint & Prettier for code quality
- Jest & React Testing Library for testing

### CI/CD
- GitHub Actions

### Monitoring and Analytics
- Sentry for error tracking
- Google Analytics for usage data

## API and Backend Architecture

Our backend follows a modular architecture with clearly defined responsibilities for each component. The API is designed to be RESTful, with endpoints for all major functionalities of the DaMP application.

For detailed information, refer to:
- [API Design](./docs/api-design.md)
- [Backend Architecture](./docs/backend-architecture.md)

## Frontend Architecture

Our frontend follows a component-based architecture using React. It's designed to be modular, reusable, and maintainable.

For detailed information on the frontend architecture and component design, refer to:
- [Frontend Architecture](./docs/frontend-architecture.md)

## State Management

Our application uses a hybrid approach to state management, combining React's built-in state management, Context API, Redux, and specialized libraries for form and server state management.

For detailed information on our state management strategy, refer to:
- [State Management Strategy](./docs/state-management-strategy.md)
This state management strategy provides a comprehensive approach to handling different types of state in your application. It leverages the strengths of various libraries and techniques to create a flexible and maintainable state management system.

## Offline Functionality and Sync Mechanism

DaMP implements an offline-first approach, allowing full functionality without an internet connection and seamless synchronization when online.

For detailed information on our offline capabilities and sync mechanism, refer to:
- [Offline Functionality and Sync Mechanism Design](./docs/offline-sync-design.md)

## Security

Security is a top priority for DaMP. We have implemented a comprehensive security plan that covers data protection, authentication, API security, and more.

For detailed information on our security measures and practices, refer to:
- [Security Plan](./docs/security-plan.md)

## Testing Strategy

DaMP employs a comprehensive testing strategy to ensure high-quality, reliable software. Our approach includes unit testing, integration testing, end-to-end testing, performance testing, and more.

For detailed information on our testing approach, refer to:
- [Testing Strategy](./docs/testing-strategy.md)

## Deployment and DevOps

DaMP follows a robust deployment and DevOps strategy to ensure reliable, secure, and scalable operations. Our approach includes CI/CD pipelines, infrastructure as code, and comprehensive monitoring and alerting systems.

For detailed information on our deployment and DevOps practices, refer to:
- [Deployment and DevOps Plan](./docs/deployment-devops-plan.md)

