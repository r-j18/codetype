import { firebaseConfig, isFirebaseConfigured } from './firebaseConfig.js';
import { getState, saveState, resetAll, setSaveListener } from '../storage.js';

const FIREBASE_VERSION = '13.5.1';
const BASE_URL = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}`;

let app = null;
let auth = null;
let db = null;
let authMod = null;
let firestoreMod = null;

let currentUser = null;
let syncStatus = 'guest'; // 'guest' | 'synced' | 'syncing' | 'offline'
let lastSyncedAt = null;
let debounceTimer = null;
let pendingWrite = false;
let initialized = false;

let onCloudPullCallback = null;
let onToastCallback = null;
const authListeners = new Set();
const statusListeners = new Set();

function notifyAuth() {
  for (const cb of authListeners) {
    try { cb(currentUser); } catch (e) { console.error(e); }
  }
}

function setSyncStatus(next) {
  syncStatus = next;
  for (const cb of statusListeners) {
    try { cb(syncStatus, lastSyncedAt); } catch (e) { console.error(e); }
  }
}

export function onAuthChange(cb) {
  authListeners.add(cb);
  cb(currentUser);
  return () => authListeners.delete(cb);
}

export function onSyncStatusChange(cb) {
  statusListeners.add(cb);
  cb(syncStatus, lastSyncedAt);
  return () => statusListeners.delete(cb);
}

export function getCurrentUser() {
  return currentUser;
}

export function getSyncStatus() {
  return { status: syncStatus, lastSyncedAt };
}

async function pushStateToCloud(stateObj) {
  if (!db || !firestoreMod || !currentUser) return false;
  if (!navigator.onLine) {
    pendingWrite = true;
    setSyncStatus('offline');
    return false;
  }

  setSyncStatus('syncing');
  try {
    const payload = {
      ...stateObj,
      ownerUid: currentUser.uid
    };
    const ref = firestoreMod.doc(db, 'users', currentUser.uid);
    await firestoreMod.setDoc(ref, {
      state: payload,
      updatedAt: payload.updatedAt || Date.now()
    }, { merge: true });
    pendingWrite = false;
    lastSyncedAt = Date.now();
    setSyncStatus('synced');
    return true;
  } catch (err) {
    console.warn('Cloud sync deferred:', err);
    pendingWrite = true;
    setSyncStatus('offline');
    return false;
  }
}

export function scheduleCloudSync() {
  if (!currentUser || !db) return;
  pendingWrite = true;
  setSyncStatus('syncing');
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    flushCloudSync();
  }, 1500);
}

export async function flushCloudSync() {
  clearTimeout(debounceTimer);
  debounceTimer = null;
  if (!currentUser || !db || !pendingWrite) return;
  const local = getState();
  await pushStateToCloud(local);
}

export async function syncNow() {
  if (!currentUser || !db) return;
  await reconcileWithCloud(currentUser, true);
}

async function reconcileWithCloud(user, manual = false) {
  if (!db || !firestoreMod || !user) return;
  if (!navigator.onLine) {
    setSyncStatus('offline');
    return;
  }

  setSyncStatus('syncing');
  try {
    const ref = firestoreMod.doc(db, 'users', user.uid);
    const snap = await firestoreMod.getDoc(ref);
    const local = getState();
    const localTs = Number(local.updatedAt || 0);

    if (!snap.exists()) {
      const stamped = saveState({ ...local, ownerUid: user.uid }, { silentCloud: true });
      await pushStateToCloud(stamped);
      onToastCallback?.('Saved local progress to cloud');
      return;
    }

    const data = snap.data() || {};
    const cloudState = data.state || null;
    const cloudTs = Number(data.updatedAt || cloudState?.updatedAt || 0);

    if (cloudState && cloudTs > localTs) {
      saveState({ ...cloudState, ownerUid: user.uid }, { silentCloud: true, preserveUpdatedAt: true });
      lastSyncedAt = Date.now();
      setSyncStatus('synced');
      onCloudPullCallback?.();
      onToastCallback?.('Synced from cloud');
    } else if (localTs > cloudTs) {
      const stamped = saveState({ ...local, ownerUid: user.uid }, { silentCloud: true, preserveUpdatedAt: true });
      await pushStateToCloud(stamped);
      onToastCallback?.('Saved local progress to cloud');
    } else {
      lastSyncedAt = Date.now();
      setSyncStatus('synced');
      if (manual) onToastCallback?.('Already up to date');
    }
  } catch (err) {
    console.warn('Cloud reconcile failed:', err);
    setSyncStatus('offline');
  }
}

export async function initAuthSync({ onCloudPull, onToast } = {}) {
  onCloudPullCallback = onCloudPull || null;
  onToastCallback = onToast || null;

  if (initialized) return Boolean(auth);
  initialized = true;

  setSaveListener(() => {
    if (currentUser) scheduleCloudSync();
  });

  window.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushCloudSync();
  });
  window.addEventListener('pagehide', () => flushCloudSync());
  window.addEventListener('online', () => {
    if (currentUser && pendingWrite) flushCloudSync();
  });

  if (!isFirebaseConfigured()) {
    setSyncStatus('guest');
    return false;
  }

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

    authMod.onAuthStateChanged(auth, async (user) => {
      currentUser = user || null;
      notifyAuth();
      if (currentUser) {
        await reconcileWithCloud(currentUser);
      } else {
        setSyncStatus('guest');
      }
    });
    return true;
  } catch (err) {
    console.error('Failed to initialize Firebase:', err);
    setSyncStatus('guest');
    return false;
  }
}

export async function signInWithGoogle() {
  if (!auth || !authMod) throw new Error('Firebase is not configured.');
  const provider = new authMod.GoogleAuthProvider();
  try {
    return await authMod.signInWithPopup(auth, provider);
  } catch (err) {
    if (err?.code === 'auth/popup-blocked' || err?.code === 'auth/operation-not-supported-in-this-environment') {
      return authMod.signInWithRedirect(auth, provider);
    }
    throw err;
  }
}

export async function signInWithEmail(email, password) {
  if (!auth || !authMod) throw new Error('Firebase is not configured.');
  return authMod.signInWithEmailAndPassword(auth, email, password);
}

export async function signUpWithEmail(email, password) {
  if (!auth || !authMod) throw new Error('Firebase is not configured.');
  return authMod.createUserWithEmailAndPassword(auth, email, password);
}

export async function resetPassword(email) {
  if (!auth || !authMod) throw new Error('Firebase is not configured.');
  return authMod.sendPasswordResetEmail(auth, email);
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
  notifyAuth();
  return trimmed;
}

export async function signOutUser() {
  await flushCloudSync();
  if (auth && authMod) {
    await authMod.signOut(auth);
  }
  resetAll();
  onCloudPullCallback?.();
}
