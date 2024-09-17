# 3. Use PostgreSQL for Server-Side Database

Date: 2024-09-17

## Status

Accepted

## Context

We need to choose a database system for server-side data storage in DaMP.

## Decision

We will use PostgreSQL as our server-side database.

## Consequences

### Positive:
- Robust, open-source solution with strong community support
- Advanced features like JSON support and full-text search
- Good performance for complex queries
- Lower hosting costs compared to some NoSQL solutions

### Negative:
- May require more setup and maintenance compared to some managed NoSQL solutions
- Less flexibility for unstructured data compared to document databases
- Potential scalability challenges for extremely high write loads
