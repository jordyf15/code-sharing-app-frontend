# Code Sharing App Frontend

This is the frontend of a simple code-sharing application called NoteCode. This application will allow users to store and share coding snippets.

Below are the requirements of the application from the challenge:

- Create a Coding Sharing App - NoteCode following given design.
- By default, users should see an HTML given snippet. See Code Guide for default HTML code.
- When users select the Share button, a new ID should be generated, and users can access the saved code with the generated ID. See Code Guide for more details.
- After code is saved and shared, Share button should be disabled until users make an edit .
- Users can choose the language and theme they want to save and share.
- The application should be responsive on all devices.
- User authentication is not required
- Deploy the solution and submit Repository URL and Demo URL.

## Live Demo

https://code-sharing-app-e9145.web.app/

Note:  
In order to be able to deploy a live demo for this application for free. The backend application has been replaced by using firestore.

## Environment variables

There are environment variables that is required to be provided in the .env file:

- REACT_APP_API_URL: the api url of the backend application.

## Installation and usage

```
git clone https://github.com/jordyf15/code-sharing-app-frontend.git
cd code-sharing-app-frontend
yarn install
yarn start
```
