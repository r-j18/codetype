export const firebaseConfig = {
  apiKey: "AIzaSyBsOHvxHY2wlw-GTVkEzNmly16PdBzxWpM",
  authDomain: "codetype-e2963.firebaseapp.com",
  projectId: "codetype-e2963",
  storageBucket: "codetype-e2963.firebasestorage.app",
  messagingSenderId: "134142427083",
  appId: "1:134142427083:web:7c4a5f6b56fe7129c5c04e",
  measurementId: "G-0G3STQWP28"
};

export function isFirebaseConfigured() {
  return Boolean(
    firebaseConfig &&
    firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.includes("YOUR_") &&
    firebaseConfig.projectId
  );
}
