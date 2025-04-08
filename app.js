// This is an Express server that takes the commands from the client and stores
// into one of two databases.The first database will be Firebase, which is used 
// for authentication of the user, as well as entering a passkey for the shared 
// drive. The second database is a SQLite database that is used to store files 
// uploaded by users who are logged in.

import 'dotenv/config'
import express from 'express'
import cors from 'cors'

import { initializeApp } from 'firebase/app'
import { getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    GoogleAuthProvider,
    signInWithPopup } from "firebase/auth";

const app = express()

// We must use middleware for server to work correctly.
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const port = 3000

// firebase variable, again, we're using express.
// These are stored in an environment variable for security reasons.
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

//Taken From Firebase Docs https://firebase.google.com/docs/auth/web/password-auth
const provider = new GoogleAuthProvider();
const auth = getAuth();

//Sign up (whenever there's a register api call)
app.post('/register', (req, res) => {
  const email = req.body.email;
  const password = req.body.password;
  // Create user with email and password
  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      // Signed up 
      const user = userCredential.user;
      res.send('User Created');
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      res.status(400).send({errorCode, errorMessage});
    });
});

app.post('/login', (req, res) => {
  const email = req.body.email;
  const password = req.body.password;

  //Sign in
  signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    res.send('The user has successfully logged in');
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    res.status(400).send({errorCode, errorMessage});
  });
});

//GAuth https://firebase.google.com/docs/auth/web/google-signin
app.get('/auth/google', (req, res) => {
  signInWithPopup(auth, provider)
  .then((result) => {
    // This gives you a Google Access Token. You can use it to access the Google API.
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const token = credential.accessToken;
    // The signed-in user info.
    const user = result.user;
    // IdP data available using getAdditionalUserInfo(result)
    res.send('The user has successfully logged in with Google');
  }).catch((error) => {
    // Handle Errors here.
    const errorCode = error.code;
    const errorMessage = error.message;
    // The email of the user's account used.
    const email = error.customData.email;
    // The AuthCredential type that was used.
    const credential = GoogleAuthProvider.credentialFromError(error);
    res.status(400).send({errorCode, errorMessage});
  });
});

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})