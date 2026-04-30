# Requirements Document

## Introduction

A simple Express.js shopping server designed as an educational project for students building their first server. The server manages two in-memory collections (snacks and electronics) and exposes RESTful GET endpoints for retrieving items. Auto-generated Swagger documentation is provided so students can explore and test routes interactively. Nodemon is used for automatic server restarts during development.

## Glossary

- **Server**: The Express.js HTTP server running on a configured port
- **Snack**: An object representing a snack item, stored in the in-memory snacks list
- **Electronic**: An object representing an electronics item, stored in the in-memory electronics list
- **Snacks_List**: The in-memory array of Snack objects
- **Electronics_List**: The in-memory array of Electronic objects
- **Swagger_UI**: The auto-generated API documentation interface served at /api-docs
- **Category**: A query parameter value that is either "snacks" or "electronics", used to filter results on the root endpoint
- **MaxPrice**: A query parameter representing a maximum price value, used to filter items where the item price is less than or equal to the MaxPrice value
- **Sort**: A query parameter value that is either "asc" or "desc", used to sort results by price in ascending or descending order
- **Swagger_Output_File**: The auto-generated JSON file (e.g., swagger-output.json) produced by swagger-autogen, containing the OpenAPI specification for the Server

## Requirements

### Requirement 1: Retrieve All Snacks

**User Story:** As a student, I want to retrieve all snacks from the server, so that I can see the full list of available snack items.

#### Acceptance Criteria

1. WHEN a GET request is made to /snacks, THE Server SHALL respond with a JSON array containing all objects in the Snacks_List
2. WHEN a GET request is made to /snacks, THE Server SHALL respond with HTTP status code 200

### Requirement 2: Retrieve All Electronics

**User Story:** As a student, I want to retrieve all electronics from the server, so that I can see the full list of available electronic items.

#### Acceptance Criteria

1. WHEN a GET request is made to /electronics, THE Server SHALL respond with a JSON array containing all objects in the Electronics_List
2. WHEN a GET request is made to /electronics, THE Server SHALL respond with HTTP status code 200

### Requirement 3: Retrieve All Products

**User Story:** As a student, I want to retrieve all products from the server at once, so that I can see both snacks and electronics together.

#### Acceptance Criteria

1. WHEN a GET request is made to / without a category query parameter, THE Server SHALL respond with a JSON object containing both the Snacks_List and the Electronics_List
2. WHEN a GET request is made to / without a category query parameter, THE Server SHALL respond with HTTP status code 200

### Requirement 4: Retrieve a Single Snack by ID

**User Story:** As a student, I want to retrieve a specific snack by its ID, so that I can view the details of one snack item.

#### Acceptance Criteria

1. WHEN a GET request is made to /snacks/:id with a valid ID matching a Snack in the Snacks_List, THE Server SHALL respond with the matching Snack object and HTTP status code 200
2. IF a GET request is made to /snacks/:id with an ID that does not match any Snack in the Snacks_List, THEN THE Server SHALL respond with HTTP status code 404 and a JSON error message

### Requirement 5: Retrieve a Single Electronic by ID

**User Story:** As a student, I want to retrieve a specific electronic item by its ID, so that I can view the details of one electronic item.

#### Acceptance Criteria

1. WHEN a GET request is made to /electronics/:id with a valid ID matching an Electronic in the Electronics_List, THE Server SHALL respond with the matching Electronic object and HTTP status code 200
2. IF a GET request is made to /electronics/:id with an ID that does not match any Electronic in the Electronics_List, THEN THE Server SHALL respond with HTTP status code 404 and a JSON error message

### Requirement 6: Filter Products by Category

**User Story:** As a student, I want to filter products by category using a query parameter, so that I can retrieve only snacks or only electronics from the root endpoint.

#### Acceptance Criteria

1. WHEN a GET request is made to /?category=snacks, THE Server SHALL respond with a JSON array containing only the objects in the Snacks_List and HTTP status code 200
2. WHEN a GET request is made to /?category=electronics, THE Server SHALL respond with a JSON array containing only the objects in the Electronics_List and HTTP status code 200
3. IF a GET request is made to / with a category query parameter that is not "snacks" or "electronics", THEN THE Server SHALL respond with HTTP status code 400 and a JSON error message indicating the category is invalid

### Requirement 7: Filter Products by Price

**User Story:** As a student, I want to filter products by maximum price using a query parameter, so that I can see another example of how req.query works and retrieve only affordable items.

#### Acceptance Criteria

1. WHEN a GET request is made to /snacks?maxPrice={value} with a valid numeric MaxPrice, THE Server SHALL respond with a JSON array containing only Snack objects whose price is less than or equal to MaxPrice and HTTP status code 200
2. WHEN a GET request is made to /electronics?maxPrice={value} with a valid numeric MaxPrice, THE Server SHALL respond with a JSON array containing only Electronic objects whose price is less than or equal to MaxPrice and HTTP status code 200
3. WHEN a GET request is made to /?maxPrice={value} with a valid numeric MaxPrice and no category query parameter, THE Server SHALL respond with a JSON object containing both filtered Snacks_List and filtered Electronics_List where each item price is less than or equal to MaxPrice and HTTP status code 200
4. IF a GET request is made with a maxPrice query parameter that is not a valid positive number, THEN THE Server SHALL respond with HTTP status code 400 and a JSON error message indicating the maxPrice value is invalid

### Requirement 8: Sort Products by Price

**User Story:** As a student, I want to sort products by price using a query parameter, so that I can see another example of how req.query works and view items ordered from cheapest to most expensive or vice versa.

#### Acceptance Criteria

1. WHEN a GET request is made to /snacks?sort=asc, THE Server SHALL respond with a JSON array containing all Snack objects sorted by price in ascending order and HTTP status code 200
2. WHEN a GET request is made to /snacks?sort=desc, THE Server SHALL respond with a JSON array containing all Snack objects sorted by price in descending order and HTTP status code 200
3. WHEN a GET request is made to /electronics?sort=asc, THE Server SHALL respond with a JSON array containing all Electronic objects sorted by price in ascending order and HTTP status code 200
4. WHEN a GET request is made to /electronics?sort=desc, THE Server SHALL respond with a JSON array containing all Electronic objects sorted by price in descending order and HTTP status code 200
5. WHEN a GET request is made to /?sort=asc without a category query parameter, THE Server SHALL respond with a JSON object containing both Snacks_List and Electronics_List each sorted by price in ascending order and HTTP status code 200
6. WHEN a GET request is made to /?sort=desc without a category query parameter, THE Server SHALL respond with a JSON object containing both Snacks_List and Electronics_List each sorted by price in descending order and HTTP status code 200
7. WHEN a GET request is made to a collection endpoint without a sort query parameter, THE Server SHALL return items in their default insertion order
8. IF a GET request is made with a sort query parameter that is not "asc" or "desc", THEN THE Server SHALL respond with HTTP status code 400 and a JSON error message indicating the sort value is invalid
9. WHEN a GET request includes both maxPrice and sort query parameters, THE Server SHALL first filter items by MaxPrice and then sort the filtered results by price in the specified order

### Requirement 9: Swagger API Documentation

**User Story:** As a student, I want auto-generated API documentation available in the browser, so that I can explore and test the server routes interactively.

#### Acceptance Criteria

1. THE Server SHALL serve Swagger UI documentation at the /api-docs endpoint
2. THE Swagger_UI SHALL display documentation for all GET routes defined on the Server
3. WHEN a student navigates to /api-docs in a browser, THE Swagger_UI SHALL render an interactive interface for testing each route
4. THE Server SHALL write the Swagger_Output_File to a known path so that nodemon can be configured to ignore the Swagger_Output_File

### Requirement 10: Development Server with Auto-Restart

**User Story:** As a student, I want the server to automatically restart when I change the code, so that I can see my changes without manually stopping and restarting the server.

#### Acceptance Criteria

1. WHEN the student runs the development start command, THE Server SHALL start using nodemon
2. WHEN a change is saved to index.js, THE Server SHALL automatically restart via nodemon
3. THE Server SHALL configure nodemon to ignore Swagger-generated output files so that Swagger auto-generation does not trigger a restart loop
4. WHEN swagger-autogen writes or updates the Swagger output JSON file, THE Server SHALL remain stable without restarting via nodemon

### Requirement 11: Single-File Architecture

**User Story:** As a student, I want all server code in a single file, so that the project is easy to understand and navigate as a beginner.

#### Acceptance Criteria

1. THE Server SHALL have all route handlers, data definitions, and server configuration contained within a single index.js file
