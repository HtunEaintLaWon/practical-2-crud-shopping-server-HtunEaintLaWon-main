# Implementation Plan: Shopping Server

## Overview

Build a single-file Express.js shopping server with in-memory product data, GET routes with filtering/sorting, and auto-generated Swagger docs. Implementation uses JavaScript with Jest + supertest for testing and fast-check for property-based tests.

## Tasks

- [x] 1. Initialize project and set up dependencies
  - Run `npm init -y` to create `package.json`
  - Install dependencies: `express`, `swagger-ui-express`, `swagger-autogen`
  - Install dev dependencies: `nodemon`, `jest`, `supertest`, `fast-check`
  - Add `"start": "nodemon index.js"` and `"test": "jest"` scripts to `package.json`
  - Configure nodemon to ignore `swagger-output.json` (add `nodemonConfig` to `package.json`)
  - _Requirements: 10.1, 10.2, 10.3, 10.4, 11.1_

- [x] 2. Create index.js with data and core routes
  - [x] 2.1 Define in-memory data arrays and Express app setup
    - Create `index.js` with `express` import, app creation, `express.json()` middleware
    - Define `snacks` array with at least 3 snack objects (id, name, price, quantity)
    - Define `electronics` array with at least 3 electronic objects (id, name, price, quantity)
    - Export the app for testing (use `module.exports` alongside `app.listen`)
    - _Requirements: 11.1_

  - [x] 2.2 Implement GET /snacks and GET /electronics list routes
    - Implement `GET /snacks` returning the full snacks array with status 200
    - Implement `GET /electronics` returning the full electronics array with status 200
    - Support `?maxPrice=` query param: validate it's a positive number (return 400 if invalid), filter items where `price <= maxPrice`
    - Support `?sort=` query param: validate it's "asc" or "desc" (return 400 if invalid), sort results by price
    - When both `maxPrice` and `sort` are provided, filter first then sort
    - _Requirements: 1.1, 1.2, 2.1, 2.2, 7.1, 7.2, 7.4, 8.1, 8.2, 8.3, 8.4, 8.7, 8.8, 8.9_

  - [x] 2.3 Implement GET /snacks/:id and GET /electronics/:id routes
    - Implement `GET /snacks/:id` returning matching snack or 404 with `{ "error": "Item not found" }`
    - Implement `GET /electronics/:id` returning matching electronic or 404 with `{ "error": "Item not found" }`
    - Parse `:id` as a number for comparison
    - _Requirements: 4.1, 4.2, 5.1, 5.2_

  - [x] 2.4 Implement GET / root route
    - Without `category` param: return `{ snacks: [...], electronics: [...] }` with status 200
    - With `?category=snacks`: return snacks array only, with status 200
    - With `?category=electronics`: return electronics array only, with status 200
    - With invalid category: return 400 with `{ "error": "Invalid category. Use 'snacks' or 'electronics'." }`
    - Support `?maxPrice=` filtering on root route (applies to both collections or filtered category)
    - Support `?sort=` sorting on root route (applies to both collections or filtered category)
    - Validate maxPrice and sort params with same rules as collection endpoints
    - _Requirements: 3.1, 3.2, 6.1, 6.2, 6.3, 7.3, 7.4, 8.5, 8.6, 8.7, 8.8, 8.9_

- [x] 3. Checkpoint - Verify core routes
  - Ensure all tests pass, ask the user if questions arise.

- [x] 4. Set up Swagger auto-generated docs
  - [x] 4.1 Create swagger.js autogen script
    - Create `swagger.js` that uses `swagger-autogen` to generate `swagger-output.json` from `index.js`
    - Configure API title, description, and host info
    - Add a `"swagger"` script to `package.json` to run `swagger.js`
    - _Requirements: 9.2, 9.4_

  - [x] 4.2 Wire Swagger UI into index.js
    - Import `swagger-ui-express` and the generated `swagger-output.json` in `index.js`
    - Mount Swagger UI at `/api-docs` using `swaggerUi.serve` and `swaggerUi.setup`
    - _Requirements: 9.1, 9.3_

- [x] 5. Write tests for collection and ID routes
  - [x] 5.1 Write unit tests for GET /snacks and GET /electronics
    - Test that GET /snacks returns all snacks with status 200
    - Test that GET /electronics returns all electronics with status 200
    - Test maxPrice filtering on both endpoints (valid and invalid values)
    - Test sort on both endpoints (asc, desc, invalid)
    - Test combined maxPrice + sort
    - _Requirements: 1.1, 1.2, 2.1, 2.2, 7.1, 7.2, 7.4, 8.1, 8.2, 8.3, 8.4, 8.8, 8.9_

  - [x] 5.2 Write property test: Collection list returns all items (Property 1)
    - **Property 1: Collection list endpoint returns all items**
    - **Validates: Requirements 1.1, 1.2, 2.1, 2.2**

  - [x] 5.3 Write unit tests for GET /snacks/:id and GET /electronics/:id
    - Test valid ID returns correct item with status 200
    - Test non-existent ID returns 404 with error message
    - _Requirements: 4.1, 4.2, 5.1, 5.2_

  - [x] 5.4 Write property test: Valid ID returns matching item (Property 3)
    - **Property 3: Valid ID lookup returns matching item**
    - **Validates: Requirements 4.1, 5.1**

  - [x] 5.5 Write property test: Invalid ID returns 404 (Property 4)
    - **Property 4: Invalid ID lookup returns 404**
    - **Validates: Requirements 4.2, 5.2**

- [x] 6. Write tests for root route
  - [x] 6.1 Write unit tests for GET / root endpoint
    - Test root returns both collections with status 200
    - Test category=snacks returns only snacks
    - Test category=electronics returns only electronics
    - Test invalid category returns 400
    - Test maxPrice filtering on root (with and without category)
    - Test sort on root (with and without category)
    - _Requirements: 3.1, 3.2, 6.1, 6.2, 6.3, 7.3, 8.5, 8.6_

  - [x] 6.2 Write property test: Root returns all products (Property 2)
    - **Property 2: Root endpoint returns all products**
    - **Validates: Requirements 3.1, 3.2**

  - [x] 6.3 Write property test: Category filter returns correct subset (Property 5)
    - **Property 5: Category filter returns correct subset**
    - **Validates: Requirements 6.1, 6.2**

  - [x] 6.4 Write property test: Invalid category returns 400 (Property 6)
    - **Property 6: Invalid category returns 400**
    - **Validates: Requirements 6.3**

- [x] 7. Write tests for filtering and sorting
  - [x] 7.1 Write property test: MaxPrice filter returns correct subset (Property 7)
    - **Property 7: MaxPrice filter returns correct subset**
    - **Validates: Requirements 7.1, 7.2, 7.3**

  - [x] 7.2 Write property test: Invalid maxPrice returns 400 (Property 8)
    - **Property 8: Invalid maxPrice returns 400**
    - **Validates: Requirements 7.4**

  - [x] 7.3 Write property test: Sort ascending order (Property 9)
    - **Property 9: Sort ascending returns items in ascending price order**
    - **Validates: Requirements 8.1, 8.3, 8.5**

  - [x] 7.4 Write property test: Sort descending order (Property 10)
    - **Property 10: Sort descending returns items in descending price order**
    - **Validates: Requirements 8.2, 8.4, 8.6**

  - [x] 7.5 Write property test: No sort preserves default order (Property 11)
    - **Property 11: No sort parameter preserves default order**
    - **Validates: Requirements 8.7**

  - [x] 7.6 Write property test: Invalid sort returns 400 (Property 12)
    - **Property 12: Invalid sort value returns 400**
    - **Validates: Requirements 8.8**

  - [x] 7.7 Write property test: Sort combined with maxPrice (Property 13)
    - **Property 13: Sort combined with maxPrice filters then sorts**
    - **Validates: Requirements 8.9**

- [x] 8. Create README.md for instructors and students
  - Write a project overview explaining what the shopping server does and its educational purpose
  - List prerequisites (Node.js, npm)
  - Document how to install dependencies (`npm install`)
  - Document how to start the server (`npm start` / `nodemon`)
  - Document how to generate Swagger docs (`node swagger.js` or the `npm run swagger` script)
  - Document how to access Swagger UI at `/api-docs`
  - List all available routes with example requests and responses (`GET /`, `GET /snacks`, `GET /snacks/:id`, `GET /electronics`, `GET /electronics/:id`, `GET /api-docs`) including query param examples (`?maxPrice=`, `?sort=`, `?category=`)
  - Document how to run tests (`npm test`)
  - Include a brief explanation of learning objectives: building GET routes, using dynamic route params (`:id`), and working with query params (`req.query`)
  - _Requirements: 1.1, 2.1, 3.1, 4.1, 5.1, 6.1, 7.1, 8.1, 9.1, 9.3, 10.1, 11.1_

- [x] 9. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- All code lives in a single `index.js` file per Requirement 11
- The app must export the Express app instance for supertest to work without starting the server
- Property tests use fast-check with a minimum of 100 iterations each
- Each property test must include a tag comment: `Feature: shopping-server, Property {N}: {title}`
