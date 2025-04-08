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
import { getFirestore, collection, addDoc, getDocs, setDoc, updateDoc } from "firebase/firestore";
import { getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    GoogleAuthProvider,
    signOut} from "firebase/auth";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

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
const storage = getStorage(fbApp);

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

//Code taken from https://firebase.google.com/docs/storage/web/upload-files and
// 
app.post('/upload', (req, res) => {
  const filename = req.body.filename;
  const size = req.body.size;
  const user = req.body.user;

  // Now, we can upload the file to storage and generate a URL to access it.
  const storageRef = ref(storage, filename);

  //After this, we can create a blob to access the file and upload to storage. (Taken from docs)
  uploadBytes(storageRef, req.body.file).then((snapshot) => {
    console.log('Uploaded a blob or file!');})
    // Get the URL for the uploaded file
    .then(() => {
      return getDownloadURL(storageRef);
    })
    .then((url) => {
      console.log('File available at', url);
      res.status(200).send(url); // This will send it back to the client as a 200 response
    }).error((error) => {
      console.error('Error uploading file:', error);
      res.status(500).send('Error uploading file');
    });

  // from the URL, we can create a new constant to store the file in the database.
  const fileRef = ref(storage, url);
  const fileData = {
    filename: filename,
    url: url,
    size: size,
    user: user,
    ref: fileRef
  };

  // Now, we can add it to the database with setDoc
  setDoc(doc(db, 'files', filename), fileData)
    .then(() => {
      // We send this as both a clog and a response to the client.
      console.log('File data added to Firestore!');
      res.status(200).send('File data added to Firestore!');
    })
    .catch((error) => {
      console.error('Error adding file data to Firestore:', error);
      res.status(500).send('Error adding file data to Firestore');
    });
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

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})