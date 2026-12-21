
# Assignment 2 - Personal Portfolio Management System

Student: Aruzhan Kazhumuratova  
Group: SE-2511

## Objective

The purpose of this assignment is to create a backend application using Node.js and Express.js, implement CRUD operations, use MVC architecture, and test API endpoints in Postman.

## Step 1. Project Setup

First, I created a project folder, initialized it using "npm init -y" and installed Express using "npm install express".

![Project setup](screenshots/01-project-setup.png)

Then I created the app.js file, added express.json() middleware and started the server on port 3000.

![Express server](screenshots/02-express-server.png)

To run the project, install the dependencies using "npm install" and start the server using "node app.js".

The server is available at http://localhost:3000.

## Step 2. MVC Architecture

I divided the project into separate folders: models, controllers, routes and middleware.

The model manages data, the controller handles requests and responses, and the routes connect endpoints to controller functions.

![MVC structure](screenshots/03-mvc-structure.png)

## Step 3. Model

I created profileModel.js to store profiles in a JavaScript array. Each profile contains an ID, name, email, professional title and biography.

The model contains functions for retrieving, creating, updating and deleting profiles. Each new profile receives an automatically generated ID.

Since the data is stored in an array, changes are reset when the server restarts.

![Profile model](screenshots/04-model-part1.png)

## Step 4. Controller

I created profileController.js to handle incoming requests, call model functions and return JSON responses with the appropriate HTTP status codes.

If a profile is not found, the controller passes an error to the error-handling middleware.

![Profile controller](screenshots/07-controller-part2.png)

## Step 5. Routes

I created profileRoutes.js using express.Router() and connected the routes to app.js.

The following API endpoints were implemented:

- GET /api/profiles - get all profiles.
- GET /api/profiles/:id - get a profile by ID.
- POST /api/profiles - create a new profile.
- PUT /api/profiles/:id - update an existing profile.
- DELETE /api/profiles/:id - delete a profile.

![Profile routes](screenshots/08-profile-routes.png)

## Step 6. Validation Middleware

I created validateProfile.js to check incoming data before creating or updating a profile.

The middleware checks that all required fields are non-empty strings and that the email format is valid. If the data is invalid, the server returns 400 Bad Request.

![Validation middleware](screenshots/09-validation-middleware.png)

## Step 7. Error Handling

I implemented centralized error handling in app.js.

The application returns:

- 400 Bad Request for invalid input.
- 404 Not Found for nonexistent profiles or routes.
- 500 Internal Server Error for unexpected server errors.

All error messages are returned in JSON format.

![Error handling](screenshots/10-error-handling.png)

## Step 8. Postman Testing

I tested all implemented endpoints in Postman using both valid and invalid requests.

### Get all profiles

GET /api/profiles

The server returned all profiles with status 200 OK.

![Get all profiles](screenshots/11-get-all-profiles.png)

### Get profile by ID

GET /api/profiles/1

The server returned the requested profile with status 200 OK.

![Get profile by ID](screenshots/12-get-profile-by-id.png)

### Profile not found

GET /api/profiles/999

The requested profile does not exist. The server returned 404 Not Found.

![Profile not found](screenshots/13-profile-not-found.png)

### Create a profile

POST /api/profiles

A new profile was successfully created. The server returned 201 Created.

![Create profile](screenshots/14-create-profile.png)

### Update a profile

PUT /api/profiles/2

The professional title and biography were successfully updated. The server returned 200 OK.

![Update profile](screenshots/15-update-profile.png)

### Delete a profile

DELETE /api/profiles/2

The profile was successfully deleted. The server returned 200 OK.

![Delete profile](screenshots/16-delete-profile.png)

### Check profile deletion

GET /api/profiles/2

After deleting the profile, I tried to retrieve it again. The server returned 404 Not Found.

![Verify deletion](screenshots/17-verify-deletion.png)

### Missing required fields

POST /api/profiles

I sent a request without all required fields. The server returned 400 Bad Request.

![Missing fields](screenshots/18-missing-fields.png)

### Invalid email

POST /api/profiles

I entered an incorrect email format. The server returned 400 Bad Request.

![Invalid email](screenshots/19-invalid-email.png)

### Invalid update

PUT /api/profiles/1

I tried to update a profile with an empty name field. The server returned 400 Bad Request.

![Invalid update](screenshots/20-invalid-update.png)

### Unknown route

GET /api/unknown

I sent a request to a route that does not exist. The server returned 404 Not Found.

![Unknown route](screenshots/21-unknown-route.png)

## Conclusion

During this assignment, I learned how to organize an Express application using MVC architecture. I implemented CRUD operations, validation middleware and centralized error handling.

I also practiced working with HTTP methods, request bodies, route parameters and status codes in Postman. This assignment helped me better understand how backend applications work.
