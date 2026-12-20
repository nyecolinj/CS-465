CS-465
CS-465 Coursework
Travlr Getaways | CS 465 Full Stack Development

Project Overview

Travlr Getaways is a full stack travel application with two interfaces: a customer-facing website for browsing available trips and an Angular single-page application for administrative management. The project uses the MEAN stack: MongoDB, Express.js, Angular, and Node.js. The Express application serves the customer pages and API endpoints, while the Angular application provides reusable components for viewing and managing trip information. The backend uses MongoDB for trip and user records, with Passport and JSON Web Tokens (JWTs) supporting authentication for protected operations.

Architecture

Frontend Approaches

I worked with both server-rendered pages and an Angular SPA. On the customer-facing side, Express routes and controllers render Handlebars (HBS) views. This approach works well for pages that display travel information because the server prepares the content before sending the page to the browser. JavaScript handles the routing, data access, and application behavior behind these views.

The administrative side uses Angular, which provides a more interactive experience. Instead of requesting a completely new HTML page for each interaction, the SPA uses components, routing, and services to retrieve information and update the interface. The customer website focuses on trip browsing, while the admin interface is designed for adding and editing trip records. Working with both approaches helped me understand the difference between server-side rendering and client-side application behavior.

Why MongoDB?

MongoDB was a good fit for this project because trip records map naturally to documents with fields such as code, name, resort, price, image, and description. Its document-oriented structure works well with the JSON exchanged by the API, and Mongoose provides a way to define schemas and interact with records from Node.js. This helped keep trip information in one database rather than maintaining separate hardcoded lists for the two interfaces.

Functionality

JavaScript and JSON

JavaScript is the programming language used to implement logic, functions, controllers, and application behavior. JSON is a data-interchange format used to represent information as values, objects, and arrays; it does not execute application logic. In Travlr Getaways, Express API endpoints return trip records as JSON, and Angular's HTTP service receives that data and displays it in trip cards. Early in the project, I moved travel information from static HTML into a `trips.json` file and used Handlebars to render the records dynamically. Later, MongoDB and the API became the data source for the Angular interface.

Refactoring and Reusable Components

One major refactoring step was separating the travel page into an MVC structure with routes, controllers, and HBS views. This made it easier to keep request handling and presentation code organized. Another was extracting individual trip displays from the Angular trip listing into a reusable `trip-card` component. The parent `trip-listing` component could then focus on retrieving and iterating over trips while the card handled how one trip appeared. I also introduced a `trip-data` service for HTTP requests and an authentication service for token-related operations. These changes reduced repeated code, made individual pieces easier to debug, and kept UI behavior more consistent.

Testing

REST API methods each serve a different purpose. GET retrieves trip information, POST creates a trip or submits login and registration details, and PUT updates an existing trip. I used Postman to test endpoints such as `GET /api/trips`, `POST /api/trips`, `POST /api/register`, and `POST /api/login`. I checked HTTP status codes and response bodies to distinguish successful requests from problems such as missing routes, invalid input, and failed authentication.

Adding security introduced another testing layer. The backend uses Passport to check login credentials and issues a JWT after successful authentication. Protected trip-changing endpoints are designed to require a valid bearer token. Testing therefore includes requests with a valid token, without a token, and with an invalid or expired token. I also had to check cross-origin requests between the Angular development server and the Express API and confirm that both applications were running before troubleshooting missing data. These experiences showed me why endpoint testing must cover both normal behavior and failure cases.

Reflection

This course connected several technologies that I had previously encountered as separate topics. Building Travlr Getaways gave me practice working across the frontend, backend, database, and authentication layers of one application. I gained more confidence tracing problems from the browser to Angular services, Express routes and controllers, and MongoDB. Some of my most useful learning came from troubleshooting incorrect file paths, misplaced route code, missing controller exports, CORS configuration, and differences between the versions of Angular used by the guide and my development environment.

As an embedded software engineering student with a technical support background, I want to strengthen my ability to design, develop, and troubleshoot complete software systems. This project helped me improve my JavaScript and TypeScript skills, understand MVC and REST API design, work with reusable Angular components, and learn the basic authentication flow involving password hashing and JWTs. Just as importantly, it reinforced the value of testing one change at a time, checking logs carefully, and keeping project files organized. Those habits are useful across software engineering roles and give me a stronger full stack project to discuss with future employers.

Project Structure

- `app_server/`: customer-facing Express routes, controllers, and Handlebars views
- `app_api/`: API routes, controllers, Mongoose models, and authentication configuration
- `app_admin/`: Angular administrative SPA, components, models, and services
- `public/`: static website assets
- `data/`: JSON trip data used during the earlier development stages

Local Development

The project uses separate development servers:

- From the main Travlr project directory, run `npm start` for the Express backend at `http://localhost:3000`.
- From `app_admin/`, run `ng serve` for the Angular admin interface at `http://localhost:4200`.
- A local MongoDB instance must be available for database-backed features.

Required dependencies and environment variables must be configured before starting. Keep `.env`, passwords, and JWT secrets out of source control and public screenshots.
