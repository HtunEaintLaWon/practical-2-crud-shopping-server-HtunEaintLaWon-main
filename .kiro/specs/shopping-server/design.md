# Design Document: Shopping Server

## Overview

A minimal Express.js REST API server that serves two in-memory product collections (snacks and electronics) over 6 GET endpoints. The server is designed as a learning tool for students, so it prioritizes simplicity: all code lives in a single `index.js` file, data is stored in plain arrays (no database), and Swagger UI is auto-generated at `/api-docs` for interactive route exploration. Nodemon handles auto-restart during development, with swagger output files ignored to prevent restart loops.

### Key Design Decisions

- **Single file**: All routes, data, and config in `index.js` to keep the project approachable for beginners.
- **In-memory data**: No database dependency. Snacks and electronics are hardcoded arrays, making the project zero-config.
- **swagger-autogen**: Generates the OpenAPI spec from route definitions automatically, writing to `swagger-output.json`.
- **nodemon with ignore**: The `nodemonConfig` in `package.json` (or `.nodemonrc.json`) ignores `swagger-output.json` to avoid restart loops when swagger-autogen writes the file.

## Architecture

The architecture is intentionally flat — a single Express application with middleware and route handlers.

```mermaid
graph TD
    Client[HTTP Client / Browser] -->|GET requests| Express[Express.js Server - index.js]
    Express -->|/api-docs| SwaggerUI[Swagger UI Middleware]
    SwaggerUI -->|reads| SwaggerJSON[swagger-output.json]
    Express -->|/snacks, /electronics, /| RouteHandlers[Route Handlers]
    RouteHandlers -->|reads| InMemoryData[In-Memory Arrays]
    SwaggerAutogen[swagger-autogen] -->|generates| SwaggerJSON
```

### Request Flow

1. Client sends a GET request to one of the 6 routes.
2. Express matches the route to its handler in `index.js`.
3. The handler reads from the in-memory arrays and returns JSON.
4. For `/api-docs`, `swagger-ui-express` serves the interactive docs using the generated `swagger-output.json`.

## Components and Interfaces

### index.js (Single File)

All components live in `index.js`:

| Component | Responsibility |
|---|---|
| **Data Arrays** | `snacks` and `electronics` — hardcoded arrays of product objects |
| **Express App** | Creates the Express instance, applies JSON middleware |
| **Route: GET /** | Returns all products (both lists), filters by `?category=`, `?maxPrice=`, and/or `?sort=` query params |
| **Route: GET /snacks** | Returns the full snacks array, or filters by `?maxPrice=` and/or sorts by `?sort=` query param |
| **Route: GET /snacks/:id** | Returns a single snack by ID, or 404 |
| **Route: GET /electronics** | Returns the full electronics array, or filters by `?maxPrice=` and/or sorts by `?sort=` query param |
| **Route: GET /electronics/:id** | Returns a single electronic by ID, or 404 |
| **Swagger Setup** | Configures `swagger-ui-express` to serve docs at `/api-docs` using `swagger-output.json` |
| **swagger-autogen script** | A small script (can be inline or a separate `swagger.js`) that generates `swagger-output.json` from the Express routes |
| **Server Listen** | Starts the server on a configurable port (default 3000) |

### External Dependencies

| Package | Purpose |
|---|---|
| `express` | HTTP server framework |
| `swagger-ui-express` | Serves Swagger UI at `/api-docs` |
| `swagger-autogen` | Auto-generates OpenAPI spec from route definitions |
| `nodemon` | Dev dependency for auto-restart on file changes |

### API Endpoints

| Method | Path | Query Params | Response |
|---|---|---|---|
| GET | `/` | `category` (optional: `"snacks"` or `"electronics"`), `maxPrice` (optional: positive number), `sort` (optional: `"asc"` or `"desc"`) | All products or filtered/sorted list |
| GET | `/snacks` | `maxPrice` (optional: positive number), `sort` (optional: `"asc"` or `"desc"`) | Array of all snacks, or filtered/sorted by price |
| GET | `/snacks/:id` | — | Single snack object or 404 |
| GET | `/electronics` | `maxPrice` (optional: positive number), `sort` (optional: `"asc"` or `"desc"`) | Array of all electronics, or filtered/sorted by price |
| GET | `/electronics/:id` | — | Single electronic object or 404 |
| GET | `/api-docs` | — | Swagger UI HTML |

## Data Models

All data is in-memory. No persistence layer.

### Snack Object

```json
{
  "id": 1,
  "name": "Chips",
  "price": 2.99,
  "quantity": 50
}
```

| Field | Type | Description |
|---|---|---|
| `id` | number | Unique identifier |
| `name` | string | Snack name |
| `price` | number | Price in dollars |
| `quantity` | number | Stock quantity |

### Electronic Object

```json
{
  "id": 1,
  "name": "Headphones",
  "price": 29.99,
  "quantity": 20
}
```

| Field | Type | Description |
|---|---|---|
| `id` | number | Unique identifier |
| `name` | string | Electronic item name |
| `price` | number | Price in dollars |
| `quantity` | number | Stock quantity |

### Root Endpoint Response (no category filter)

```json
{
  "snacks": [ /* ...snack objects */ ],
  "electronics": [ /* ...electronic objects */ ]
}
```

### Error Response

```json
{
  "error": "Item not found"
}
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Collection list endpoint returns all items

*For any* set of items in a collection (snacks or electronics), a GET request to the collection's list endpoint (`/snacks` or `/electronics`) should return a JSON array containing exactly all items in that collection, with HTTP status 200.

**Validates: Requirements 1.1, 1.2, 2.1, 2.2**

### Property 2: Root endpoint returns all products

*For any* combination of snacks and electronics data, a GET request to `/` without a category query parameter should return a JSON object containing both the complete snacks array and the complete electronics array, with HTTP status 200.

**Validates: Requirements 3.1, 3.2**

### Property 3: Valid ID lookup returns matching item

*For any* collection (snacks or electronics) and any ID that exists in that collection, a GET request to `/{collection}/:id` should return the exact item with that ID and HTTP status 200.

**Validates: Requirements 4.1, 5.1**

### Property 4: Invalid ID lookup returns 404

*For any* collection (snacks or electronics) and any ID that does not exist in that collection, a GET request to `/{collection}/:id` should return HTTP status 404 and a JSON error message.

**Validates: Requirements 4.2, 5.2**

### Property 5: Category filter returns correct subset

*For any* valid category value ("snacks" or "electronics") and any combination of product data, a GET request to `/?category={value}` should return a JSON array containing exactly the items from the matching collection and no items from the other collection, with HTTP status 200.

**Validates: Requirements 6.1, 6.2**

### Property 6: Invalid category returns 400

*For any* string that is not "snacks" or "electronics", a GET request to `/?category={value}` should return HTTP status 400 and a JSON error message indicating the category is invalid.

**Validates: Requirements 6.3**

### Property 7: MaxPrice filter returns correct subset

*For any* collection endpoint (`/snacks`, `/electronics`, or `/`) and any valid positive number maxPrice, a GET request with `?maxPrice={value}` should return only items whose price is less than or equal to maxPrice, with HTTP status 200. Every item in the response must satisfy `item.price <= maxPrice`, and no item from the source data satisfying that condition should be missing from the response.

**Validates: Requirements 7.1, 7.2, 7.3**

### Property 8: Invalid maxPrice returns 400

*For any* non-numeric or non-positive maxPrice value, a GET request with `?maxPrice={value}` should return HTTP status 400 and a JSON error message indicating the maxPrice is invalid.

**Validates: Requirements 7.4**

### Property 9: Sort ascending returns items in ascending price order

*For any* collection endpoint (`/snacks`, `/electronics`, or `/`) and any set of items, a GET request with `?sort=asc` should return items sorted by price in ascending order. For every consecutive pair of items in the response, the first item's price must be less than or equal to the second item's price. The response must contain the same set of items as an unsorted request (no items added or removed).

**Validates: Requirements 8.1, 8.3, 8.5**

### Property 10: Sort descending returns items in descending price order

*For any* collection endpoint (`/snacks`, `/electronics`, or `/`) and any set of items, a GET request with `?sort=desc` should return items sorted by price in descending order. For every consecutive pair of items in the response, the first item's price must be greater than or equal to the second item's price. The response must contain the same set of items as an unsorted request (no items added or removed).

**Validates: Requirements 8.2, 8.4, 8.6**

### Property 11: No sort parameter preserves default order

*For any* collection endpoint, a GET request without a `sort` query parameter should return items in their default insertion order, identical to the original in-memory array order.

**Validates: Requirements 8.7**

### Property 12: Invalid sort value returns 400

*For any* string that is not "asc" or "desc", a GET request with `?sort={value}` should return HTTP status 400 and a JSON error message indicating the sort value is invalid.

**Validates: Requirements 8.8**

### Property 13: Sort combined with maxPrice filters then sorts

*For any* collection endpoint, any valid positive maxPrice, and any valid sort value ("asc" or "desc"), a GET request with both `?maxPrice={value}&sort={order}` should return only items with price <= maxPrice, sorted in the specified order. The result must be identical to first filtering by maxPrice and then sorting the filtered set.

**Validates: Requirements 8.9**

## Error Handling

| Scenario | Status Code | Response Body |
|---|---|---|
| GET `/snacks/:id` with non-existent ID | 404 | `{ "error": "Item not found" }` |
| GET `/electronics/:id` with non-existent ID | 404 | `{ "error": "Item not found" }` |
| GET `/?category=invalid` | 400 | `{ "error": "Invalid category. Use 'snacks' or 'electronics'." }` |
| GET `/snacks?maxPrice=abc` or any non-positive number | 400 | `{ "error": "Invalid maxPrice. Must be a positive number." }` |
| GET `/electronics?maxPrice=-5` | 400 | `{ "error": "Invalid maxPrice. Must be a positive number." }` |
| GET `/?maxPrice=notanumber` | 400 | `{ "error": "Invalid maxPrice. Must be a positive number." }` |
| GET `/snacks?sort=cheapest` or any value not "asc" or "desc" | 400 | `{ "error": "Invalid sort. Use 'asc' or 'desc'." }` |
| GET `/electronics?sort=123` | 400 | `{ "error": "Invalid sort. Use 'asc' or 'desc'." }` |
| GET `/?sort=invalid` | 400 | `{ "error": "Invalid sort. Use 'asc' or 'desc'." }` |

All other GET routes always succeed (200) since they return the full in-memory arrays which are always available.

No authentication or authorization is needed — this is a read-only educational server.

## Testing Strategy

### Unit Tests

Use a test framework like **Jest** with **supertest** for HTTP assertions. Unit tests cover specific examples and edge cases:

- GET `/snacks` returns the expected hardcoded snacks array
- GET `/electronics` returns the expected hardcoded electronics array
- GET `/` returns an object with both `snacks` and `electronics` keys
- GET `/snacks/1` returns the snack with id 1
- GET `/snacks/999` returns 404
- GET `/electronics/1` returns the electronic with id 1
- GET `/electronics/999` returns 404
- GET `/?category=snacks` returns only snacks
- GET `/?category=electronics` returns only electronics
- GET `/?category=toys` returns 400
- GET `/snacks?maxPrice=3` returns only snacks with price <= 3
- GET `/electronics?maxPrice=50` returns only electronics with price <= 50
- GET `/?maxPrice=5` returns filtered snacks and electronics with price <= 5
- GET `/snacks?maxPrice=abc` returns 400
- GET `/snacks?maxPrice=-1` returns 400
- GET `/snacks?sort=asc` returns snacks sorted by price ascending
- GET `/snacks?sort=desc` returns snacks sorted by price descending
- GET `/electronics?sort=asc` returns electronics sorted by price ascending
- GET `/?sort=asc` returns both collections sorted by price ascending
- GET `/snacks?sort=cheapest` returns 400
- GET `/snacks?maxPrice=5&sort=asc` returns filtered and sorted results
- GET `/api-docs` returns HTML (Swagger UI) — validates Requirements 8.1, 8.2

### Property-Based Tests

Use **fast-check** with **supertest** for property-based testing. Each property test runs a minimum of 100 iterations.

- Each correctness property (1–13) maps to a single property-based test
- Tests generate random product data and/or random IDs to validate universal behavior
- Each test is tagged with a comment: `Feature: shopping-server, Property {number}: {property_text}`

### Test Configuration

- Framework: Jest
- HTTP testing: supertest
- Property-based testing: fast-check (minimum 100 iterations per property)
- Each property-based test must reference its design document property via tag comment
- Tag format: `Feature: shopping-server, Property {number}: {property_text}`
