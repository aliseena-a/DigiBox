// This is an Express server that takes the commands from the client and stores
// into Firebase. We're using Authentication for user auth, Storage to save files
// and Firestore to store the metadata of the files.

// Package imports
import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import multer from 'multer'

// Firebase imports
import { initializeApp } from 'firebase/app'
import { getFirestore, collection, doc, addDoc, getDocs, setDoc, updateDoc, query, where } from "firebase/firestore";
import { getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    GoogleAuthProvider,
    sendPasswordResetEmail,
    signOut,
    onAuthStateChanged} from "firebase/auth";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

// Initialize the app
const app = express()

// We must use middleware for server to work correctly.
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
const upload = multer()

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
const { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, fetchSignInMethodsForEmail } = require('firebase/auth');

// Helper function for email validation
const isValidEmail = (email) => {
  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  return emailRegex.test(email);
};

// Helper function for password strength validation
const isValidPassword = (password) => {
  const minLength = 6;
  // At least one number, one lowercase, one uppercase, one special character, and minimum length of 6 characters
  const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
  return passwordRegex.test(password) && password.length >= minLength;
};

// Middleware to check if email is already in use
const checkIfEmailExists = async (email) => {
  try {
    const auth = getAuth();
    const methods = await fetchSignInMethodsForEmail(auth, email);
    return methods.length > 0; // If methods are returned, email is registered
  } catch (error) {
    throw new Error('Error checking email availability');
  }
};

app.post('/register', async (req, res) => {
  const { email, password, confirmPassword } = req.body;

  // Check if fields are empty
  if (!email || !password || !confirmPassword) {
    return res.status(400).send('Please provide email, password, and confirm password');
  }

  // Validate email format
  if (!isValidEmail(email)) {
    return res.status(400).send('Invalid email format');
  }

  // Validate password strength
  if (!isValidPassword(password)) {
    return res.status(400).send('Password must be at least 6 characters long, include a number, an uppercase letter, a lowercase letter, and a special character');
  }

  // Validate that password and confirmPassword are the same
  if (password !== confirmPassword) {
    return res.status(400).send('Passwords do not match');
  }

  try {
    // Check if the email is already registered
    const emailExists = await checkIfEmailExists(email);
    if (emailExists) {
      return res.status(400).send('Email is already registered');
    }

    // Create user with email and password
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        res.status(200).send('User Created');
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        res.status(400).send({ errorCode, errorMessage });
      });
  } catch (error) {
    res.status(500).send({ error: 'Internal Server Error' });
  }
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Check if fields are empty
  if (!email || !password) {
    return res.status(400).send('Please provide email and password');
  }

  // Validate email format
  if (!isValidEmail(email)) {
    return res.status(400).send('Invalid email format');
  }

  // Sign in with email and password
  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      res.status(200).send('The user has successfully logged in');
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      res.status(400).send({ errorCode, errorMessage });
    });
});

app.post('/forgotpassword', async (req, res) => {
  const { email } = req.body;

  // Check if email is provided
  if (!email) {
    return res.status(400).send('Please provide an email');
  }

  // Check if email format is valid
  if (!isValidEmail(email)) {
    return res.status(400).send('Invalid email format');
  }

  // Check if email exists before sending reset email
  try {
    const emailExists = await checkIfEmailExists(email);
    if (!emailExists) {
      return res.status(400).send('Email not registered');
    }

    // Send password reset email
    sendPasswordResetEmail(auth, email)
      .then(() => {
        res.status(200).send('Password reset email sent');
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        res.status(400).send({ errorCode, errorMessage });
      });
  } catch (error) {
    res.status(500).send({ error: 'Internal Server Error' });
  }
});




//Code taken from https://firebase.google.com/docs/storage/web/upload-files and
// https://firebase.google.com/docs/firestore/manage-data/add-data
app.post('/upload', upload.single('file'), (req, res) => {
  // First, we have to parse the file from the request body.
  // We do it through Multer, as it can handle formdata and multiple
  // files at once. This is through a recommendation from Express.js
  // https://expressjs.com/en/5x/api.html#req.body
  // https://www.npmjs.com/package/multer#readme

  const file = req.file;

  // Multer related stuff: https://www.npmjs.com/package/multer
  const filename = file.originalname; 
  const size = file.size;

  // User uses the body instead of file.
  const user = req.body.user;
  console.log('User:', user);

  // Taken from Firebase docs + Multer
  // Defintion would use AI in the future to generate a description of the file automatically
  // based on contextual info, but not enough time. This will be a placeholder for now
  const metadata = {
    contentType: file.mimetype,
    definition: 'This is a '+file.mimetype+' file.'
  };

  // Now, we can upload the file to storage and generate a URL to access it.
  const storageRef = ref(storage, 'files/'+user+'/'+filename);

  //After this, we can create a blob to access the file and upload to storage. (Taken from docs)
  uploadBytes(storageRef, file.buffer).then((snapshot) => {
    console.log('Uploaded a blob or file!');
    return getDownloadURL(storageRef);})
    .then((url) => {
      console.log('File available at', url);

    // from the URL, we can create a new constant to store the file in the database.
    const fileData = {
      filename: filename,
      url: url,
      size: size,
      user: user,
      date: new Date().toDateString(), //Best for keeping track of when user uploaded the file
      archived: false, //Need this for Trash 
      metadata: metadata
    };

    // Now, we can add it to the database with setDoc
    setDoc(doc(db, 'files/users/'+user, filename), fileData)
      .then(() => {
        // We send this as both a clog and a response to the client.
        console.log('File data added to Firestore!');
        res.status(200).send('File data added to Firestore!');
      });
    }).catch((error) => {
      console.error('Error uploading file:', error);
      res.status(500).send('Error uploading file');
    });
});

//https://firebase.google.com/docs/auth/web/manage-users#get_the_currently_signed-in_user
app.get('/session', (req, res) => {
  const user = auth.currentUser;
  if (user) {
    // User is signed in.
    console.log('User is signed in:', user.uid);
    res.status(200).send(user.uid);
  } else {
    // No user is signed in.
    console.log('No user is signed in');
    res.status(401).send('No user is signed in');
  }
});

app.get('/files', async (req,res) => {
  const user = req.query.user;
  let recent_files_flag = false;
  if (req.query.get_recent === '1') {
    recent_files_flag = true;
  }

  console.log(recent_files_flag);

  //https://firebase.google.com/docs/firestore/query-data/get-data#get_multiple_documents_from_a_collection
  const querySnapshot = await getDocs(collection(db, 'files/users/'+user));
  const file_array = [];

  if(querySnapshot.empty) {
    res.status(200).send(file_array);
    console.log('No files found for user:', user);
    return;
  }

  querySnapshot.forEach((doc) => {
    file_array.push(doc.data());
  });

  // This flag represents whether the user wants to get recent files or all files.
  // For this, we get the 4 most recent files from the database.
  if (recent_files_flag == true) {
    const recent_files = file_array.slice(-4);
    res.status(200).send(recent_files);
    console.log('Recent files sent');
  } else{
    res.status(200).send(file_array);
    console.log('Files sent');
  }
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

//connecting login page to the database
