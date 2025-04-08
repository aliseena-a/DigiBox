// This is an Express server that takes the commands from the client and stores
// into one of two databases.The first database will be Firebase, which is used 
// for authentication of the user, as well as entering a passkey for the shared 
// drive. The second database is a SQLite database that is used to store files 
// uploaded by users who are logged in.

// Package imports
import 'dotenv/config'
import express from 'express'
import cors from 'cors'

// Firebase imports
import { initializeApp } from 'firebase/app'
import { getFirestore, collection, addDoc, getDocs } from "firebase/firestore";
import { getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    GoogleAuthProvider,
    signOut} from "firebase/auth";

// Initialize the app
const app = express()

// We must use middleware for server to work correctly.
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

//Set port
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

// Initialize Firebase
const fbApp = initializeApp(firebaseConfig);
const db = getFirestore(fbApp);

//Taken From Firebase Docs https://firebase.google.com/docs/auth/web/password-auth
const provider = new GoogleAuthProvider();
const auth = getAuth();

//Sign up (whenever there's a register api call), taken from docs
app.post('/register', (req, res) => {
  // Extract the body's email and password value from the client
  const email = req.body.email;
  const password = req.body.password;
  // Create user with email and password
  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      // Signed up 
      const user = userCredential.user;
      res.status(200).send('User Created');
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      res.status(400).send({errorCode, errorMessage});
    });
});

app.post('/login', (req, res) => {
  // Extract the body's email and password value from the client
  const email = req.body.email;
  const password = req.body.password;

  //Sign in (taken from docs)
  signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    res.status(200).send('The user has successfully logged in');
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    res.status(400).send({errorCode, errorMessage});
  });
});

//GAuth https://firebase.google.com/docs/auth/web/google-signin
app.get('/googleauth', (req, res) => {
  res.json({ clientId: process.env.FIREBASE_CLIENT_ID });
});

app.post('/logout', (req, res) => {
  // If logged in, sign out the user, else throw error
  signOut(auth).then(() => {
    res.status(200).send('User logged out successfully');
  }).catch((error) => {
    res.status(400).send('Error logging out user');
  });
});

app.get('/', (req, res) => {
  res.send('Hello World!')
})

// Start the server
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});


// retrieve data from the firebase database
app.get("/data", async (req, res) => {
  try {
    const querySnapshot = await getDocs(collection(db, "files"));
    const data = [];

    querySnapshot.forEach((doc) => {
      data.push({ id: doc.id, ...doc.data() });
    });

    res.status(200).json({ message: "Data retrieved", data });
  } catch (error) {
    console.error("Error getting documents:", error);
    res.status(500).json({ message: "Failed to retrieve data" });
  }
});

