# Student Performance Predictor — Quick Start Guide

## 1. Application Overview

The Student Performance Predictor is a web-based machine learning application that estimates a student's final academic grade out of 20 based on information entered through the user interface.

The application consists of a React frontend, a Python backend powered by FastAPI, and a trained machine learning model implemented using Scikit-learn.

**Live Application:**  
https://student-performance-predictor-wine.vercel.app

**Backend API:**  
https://student-performance-predictor-api-igwv.onrender.com

**API Documentation link:**
https://student-performance-predictor-api-igwv.onrender.com/docs

## 2. Libraries and Technologies Used

### Frontend / Graphical User Interface
**Library:** React  
**Official webpage:** https://react.dev/

React was used to develop the application's user interface. It provides the interactive student information form, input fields, prediction button, and display of the predicted grade.

### Python Backend and Machine Learning
**Machine Learning Library:** Scikit-learn  
**Official webpage:** https://scikit-learn.org/

Scikit-learn was used to develop and train the machine learning model responsible for predicting student performance.

**Backend Framework:** FastAPI  
**Official webpage:** https://fastapi.tiangolo.com/

FastAPI was used to create the backend API, validate incoming student information, and return prediction results to the frontend.

### Frontend-to-Backend Integration
**Technology:** JavaScript Fetch API  
**Official webpage:** https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API

The Fetch API is used by the React frontend to send student information to the FastAPI backend through an HTTP POST request. The backend processes the information and returns the predicted grade in JSON format.

FastAPI's CORS middleware is configured to permit communication between the deployed frontend and backend.

## 3. How to Use the Application

1. Open the application using the frontend webpage link.
2. Complete the student information form. The form is divided into sections covering student information, family background, academics, support and activities, and lifestyle.
3. Enter the required information using the available input fields and dropdown menus.
4. Click **Predict Grade** to submit the information.
5. The application sends the information to the backend, where the trained machine learning model generates a prediction.
6. The predicted final grade is displayed on the webpage, expressed out of 20.
7. Click **Reset Form** to clear the current information and perform another prediction.

## 4. Screenshots and Application Demonstration

The screenshots below demonstrate the application during use.

![Application Form](screenshots/application-form.png)

The screenshot shows the student information form, where users enter details about a student, including academic, family, and lifestyle information.

![Prediction Result](screenshots/prediction-score.png)

The screenshot demonstrates a completed prediction request. After submitting the student's information, the application displays an estimated final grade of 13.54 out of 20.

![Second Prediction Result](screenshots/second-prediction.png)

This screenshot demonstrates another prediction using different student information. The model returns an estimated final grade of 14.17 out of 20, demonstrating that the application can process multiple student profiles.

## 5. Deployment

The frontend is hosted on Vercel, while the Python backend API is hosted on Render.

- Frontend hosting: https://vercel.com/
- Backend hosting: https://render.com/

The deployed frontend communicates with the backend API to generate predictions without requiring the user to run the application locally.