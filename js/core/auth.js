import { firebaseConfig, isFirebaseConfigured } from './firebaseConfig.js';

const FIREBASE_VERSION = '10.12.2';
const BASE_URL = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}`;

let app = null;
let auth = null;
let db = null;
let authMod = null;
let firestoreMod = null;
let currentUser = null;
const listeners = new Set();

function notifyListeners() {
  for (const cb of listeners) {
    try {
      cb(currentUser);
    } catch (err) {
      console.error('Auth listener error:', err);
    }
  }
}

export function onAuthChange(cb) {
  listeners.add(cb);
  cb(currentUser);
  return () => listeners.delete(cb);
}

export function getCurrentUser() {
  return currentUser;
}

export async function initAuth() {
  if (!isFirebaseConfigured()) {
    return false;
  }
  if (auth) return true;

  try {
    const [appMod, aMod, fsMod] = await Promise.all([
      import(`${BASE_URL}/firebase-app.js`),
      import(`${BASE_URL}/firebase-auth.js`),
      import(`${BASE_URL}/firebase-firestore.js`)
    ]);
    authMod = aMod;
    firestoreMod = fsMod;

    app = appMod.initializeApp(firebaseConfig);
    auth = authMod.getAuth(app);
    db = firestoreMod.getFirestore(app);

    authMod.onAuthStateChanged(auth, (user) => {
      currentUser = user || null;
      notifyListeners();
    });
    return true;
  } catch (err) {
    console.error('Failed to initialize Firebase Auth:', err);
    return false;
  }
}

export async function signInWithGoogle() {
  if (!auth || !authMod) throw new Error('Firebase is not configured.');
  const provider = new authMod.GoogleAuthProvider();
  return authMod.signInWithPopup(auth, provider);
}

export async function signInWithEmail(email, password) {
  if (!auth || !authMod) throw new Error('Firebase is not configured.');
  return authMod.signInWithEmailAndPassword(auth, email, password);
}

export async function signUpWithEmail(email, password) {
  if (!auth || !authMod) throw new Error('Firebase is not configured.');
  return authMod.createUserWithEmailAndPassword(auth, email, password);
}

export async function signOutUser() {
  if (!auth || !authMod) return;
  return authMod.signOut(auth);
}

export async function updateUsername(newName) {
  if (!auth || !authMod || !auth.currentUser) {
    throw new Error('Sign in first to update your username.');
  }
  const trimmed = newName.trim();
  if (!trimmed) throw new Error('Username cannot be empty.');
  await authMod.updateProfile(auth.currentUser, { displayName: trimmed });
  if (db && firestoreMod) {
    const ref = firestoreMod.doc(db, 'users', auth.currentUser.uid);
    await firestoreMod.setDoc(ref, { username: trimmed }, { merge: true });
  }
  notifyListeners();
  return trimmed;
}

export async function saveProgressToCloud(stateObj) {
  if (!db || !firestoreMod || !currentUser) {
    throw new Error('Sign in first to save to cloud.');
  }
  const ref = firestoreMod.doc(db, 'users', currentUser.uid);
  await firestoreMod.setDoc(
    ref,
    {
      progress: stateObj,
      updatedAt: new Date().toISOString()
    },
    { merge: true }
  );
}

export async function loadProgressFromCloud() {
  if (!db || !firestoreMod || !currentUser) {
    throw new Error('Sign in first to load from cloud.');
  }
  const ref = firestoreMod.doc(db, 'users', currentUser.uid);
  const snap = await firestoreMod.getDoc(ref);
  if (!snap.exists()) return null;
  return snap.data()?.progress || null;
}
