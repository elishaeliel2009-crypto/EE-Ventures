const firebaseConfig = {
  apiKey: "AIzaSyCysBZvqlxzcK4wLF62Fh6BJ-Egf13bMHo8",
  authDomain: "ee-ventures.firebaseapp.com",
  projectId: "ee-ventures",
  storageBucket: "ee-ventures.firebasestorage.app",
  messagingSenderId: "979415742372",
  appId: "1:979415742372:web:ace44c40a217b378033331"
};
firebase.initializeApp(firebaseConfig);
var db = firebase.firestore();