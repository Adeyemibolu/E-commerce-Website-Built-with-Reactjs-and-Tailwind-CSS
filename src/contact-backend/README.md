# Contact Backend API

This project is a backend application for handling contact form submissions from the FreshGrocers frontend. It uses Express.js for the server, Mongoose for MongoDB interactions, and includes validation and logging functionalities.

## Project Structure

- **src/**: Contains the main application code.
  - **index.js**: Entry point of the application, sets up the server and routes.
  - **config/**: Configuration files.
    - **db.js**: MongoDB connection configuration.
  - **controllers/**: Contains the logic for handling requests.
    - **contactController.js**: Handles contact form submissions.
  - **models/**: Mongoose models.
    - **Contact.js**: Defines the schema for contact data.
  - **routes/**: API route definitions.
    - **contactRoutes.js**: Defines routes for contact submissions.
  - **middleware/**: Custom middleware functions.
    - **validateContact.js**: Validates incoming contact data.
  - **utils/**: Utility functions.
    - **logger.js**: Logging functions for the application.
  
- **tests/**: Contains unit tests for the application.
  - **contact.test.js**: Tests for the contact functionality.

- **.env.example**: Template for environment variables.
- **.gitignore**: Specifies files to ignore in version control.
- **package.json**: Project metadata and dependencies.
- **README.md**: Documentation for the project.

## Getting Started

### Prerequisites

- Node.js and npm installed on your machine.
- MongoDB database (local or cloud).

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd contact-backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up your MongoDB database:
   - Create a MongoDB database using MongoDB Atlas or a local instance.
   - Update the `.env` file with your MongoDB connection string.

### Running the Application

1. Start the server:
   ```
   node src/index.js
   ```

2. The server will be running on `http://localhost:5000` (or the port specified in your configuration).

### API Endpoints

- **POST /api/contact**: Submits contact form data. Expects a JSON body with the following fields:
  - `name`
  - `email`
  - `phone`
  - `subject`
  - `message`

### Testing

- Use Postman or similar tools to test the API endpoints.
- Run unit tests using:
  ```
  npm test
  ```

### Deployment

- Optionally, deploy the backend to a cloud service like Heroku or Vercel.
- Update the frontend to point to the deployed backend URL.

## Conclusion

This backend application provides a robust solution for handling contact form submissions, ensuring data is validated and stored in MongoDB. Follow the steps above to set up and run the application successfully.