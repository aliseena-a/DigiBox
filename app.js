// This is an Express server that takes the commands from the client and stores
// into one of two databases.The first database will be Firebase, which is used 
// for authentication of the user, as well as entering a passkey for the shared 
// drive. The second database is a SQLite database that is used to store files 
// uploaded by users who are logged in.

import express from 'express';
import dotenv from 'dotenv';

import { initializeApp } from 'firebase/app'
import { getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    GoogleAuthProvider,
    signInWithPopup } from "firebase/auth";

  
dotenv.config()

const app = express()
const port = 3000

// firebase variable, again, we're using express.
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID,
  measurementId: process.env.FIREBASE_MEASUREMENT_ID
};


const fbApp = initializeApp(firebaseConfig);

// Initialize Firebase Auth
const auth = getAuth(fbApp);

// Middleware to parse JSON bodies
app.use(express.json());

// Sign Up route
app.post('/signup', (req, res) => {
  const { email, password } = req.body;

  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      res.status(201).send({ message: "User created successfully", user });
    })
    .catch((error) => {
      res.status(400).send({ message: error.message });
    });
});

// Sign In route
app.post('/signin', (req, res) => {
  const { email, password } = req.body;

  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      res.status(200).send({ message: "User signed in successfully", user });
    })
    .catch((error) => {
      res.status(400).send({ message: error.message });
    });
});

// Google Sign In route
app.post('/google-signin', (req, res) => {
  const provider = new GoogleAuthProvider();

  signInWithPopup(auth, provider)
    .then((result) => {
      const credential = GoogleAuthProvider.credentialFromResult(result);
      const token = credential.accessToken;
      const user = result.user;
      res.status(200).send({ message: "Google sign-in successful", user, token });
    })
    .catch((error) => {
      res.status(400).send({ message: error.message });
    });
});

// Default route
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Login route
app.get('/login', (req, res) => {
  res.send('Login!');
});

// Start the server
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});