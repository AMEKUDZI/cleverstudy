// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAB5tU2ct6-AEFgysAQ49nRDugixdTTNSY",
    authDomain: "cleverstudy-51e50.firebaseapp.com",
    projectId: "cleverstudy-51e50",
    storageBucket: "cleverstudy-51e50.firebasestorage.app",
    messagingSenderId: "1068938281867",
    appId: "1:1068938281867:web:c7420cedc47da38930a58e"
};

// Initialize Firebase with error handling
try {
    firebase.initializeApp(firebaseConfig);
    
    // Initialize Firebase services
    const auth = firebase.auth();
    const db = firebase.firestore();
    
    // Export for use in other files
    window.auth = auth;
    window.db = db;
    
    console.log('Firebase initialized successfully');
} catch (error) {
    console.error('Firebase initialization failed:', error);
    
    // Provide fallback auth and db objects to prevent crashes
    window.auth = {
        onAuthStateChanged: () => {},
        signInWithEmailAndPassword: () => Promise.reject(new Error('Firebase unavailable')),
        createUserWithEmailAndPassword: () => Promise.reject(new Error('Firebase unavailable')),
        sendPasswordResetEmail: () => Promise.reject(new Error('Firebase unavailable')),
        signOut: () => Promise.reject(new Error('Firebase unavailable'))
    };
    window.db = {
        collection: () => ({
            doc: () => ({
                set: () => Promise.reject(new Error('Firebase unavailable'))
            })
        })
    };
}