# Minimal Server Backend Architecture

## Overview
The minimal server provides essential services for authentication, initial peer discovery, and application updates.

## Components
1. Authentication Service
2. Peer Discovery Service
3. Application Update Service
4. Analytics Service (Anonymous data collection)

## Technology Stack
- Runtime: Node.js
- Framework: Express.js
- Database: PostgreSQL
- ORM: Sequelize

## File Structure
/server
  /src
    /config
      database.js
      server.js
    /controllers
      authController.js
      peerDiscoveryController.js
      updateController.js
      analyticsController.js
    /models
      user.js
      peerInfo.js
      appVersion.js
    /routes
      authRoutes.js
      peerDiscoveryRoutes.js
      updateRoutes.js
      analyticsRoutes.js
    /services
      authService.js
      peerDiscoveryService.js
      updateService.js
    /utils
      encryption.js
      validation.js
    app.js
  package.json
  .env
