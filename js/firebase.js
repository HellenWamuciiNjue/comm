
/* Mtaa Connect - FIREBASE CONNECTION */

const firebaseConfig = {
  apiKey: "AIzaSyBI-MrWNZ8Pg-7m3J0pKp21-q6i3c-LTMM",
  authDomain: "worktap-2a6cc.firebaseapp.com",
  projectId: "worktap-2a6cc",
  storageBucket: "worktap-2a6cc.firebasestorage.app",
  messagingSenderId: "300406220484",
  appId: "1:300406220484:web:1bee5e7a04239d903a4b91",
  measurementId: "G-BKQT9SXGLW"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Connect to Firebase services
window.auth = firebase.auth();
window.db = firebase.firestore();

// Confirm connection
console.log("🔥 Mtaa Connect connected to Firebase!");
console.log("Firebase project:", firebase.app().options.projectId);
