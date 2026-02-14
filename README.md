# Distributed Counter Service

A single-node implementation of a distributed-safe counter system that guarantees:

- Atomic counter updates  
- Idempotency (no duplicate increments)  
- Concurrency safety  
- Retry safety  
- Horizontally scalable design  

---

## Tech Stack

- Node.js  
- Express  
- MongoDB  

---

## Architecture

Multiple services send increment requests to a central Counter API.

Each request includes:

- counterId  
- requestId (globally unique)  
- delta  

MongoDB is the source of truth.

---

## Data Model

### counters

```json
{
  "_id": "orders",
  "value": 25
}
