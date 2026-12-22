import { isFirebaseConfigured } from '../cloud/firebaseConfig.js';
import {
  initAuthSync,
  onAuthChange,
  onSyncStatusChange,
  signInWithGoogle,
  signInWithEmail,
  signUpWithEmail,
  resetPassword,
  updateUsername,
  syncNow,
  signOutUser
} from '../cloud/authSync.js';

export function initAccountModal({ onCloudPull, onToast } = {}) {
  const btn = document.getElementById('account-btn');
  const avatarEl = document.getElementById('account-avatar');
  const labelEl = document.getElementById('account-label');
  const syncDotEl = document.getElementById('account-sync-dot');

  const modal = document.getElementById('account-modal');
  const closeBtn = document.getElementById('account-modal-close');
  const signedOutView = document.getElementById('account-signed-out');
  const signedInView = document.getElementById('account-signed-in');
  const configNotice = document.getElementById('account-config-notice');
  const statusEl = document.getElementById('account-status');

  const googleBtn = document.getElementById('account-google-btn');
  const emailForm = document.getElementById('account-email-form');
  const emailInput = document.getElementById('account-email');
  const passwordInput = document.getElementById('account-password');
  const authSubmitBtn = document.getElementById('account-auth-submit');
  const toggleModeBtn = document.getElementById('account-toggle-mode');
  const forgotBtn = document.getElementById('account-forgot-btn');

  const userNameEl = document.getElementById('account-user-name');
  const userEmailEl = document.getElementById('account-user-email');
  const lastSyncedEl = document.getElementById('account-last-synced');
  const usernameForm = document.getElementById('account-username-form');
  const usernameInput = document.getElementById('account-username-input');
  const syncNowBtn = document.getElementById('account-sync-now');
  const signOutBtn = document.getElementById('account-signout-btn');

  if (!btn || !modal) return;

  let isSignUpMode = false;

  function setStatus(msg, isError = false) {
    if (!statusEl) return;
    statusEl.textContent = msg || '';
    statusEl.classList.toggle('error', Boolean(isError));
  }

  function formatAuthError(err) {
    const code = err?.code || '';
    if (code === 'auth/wrong-password' || code === 'auth/invalid-credential') return 'Incorrect email or password.';
    if (code === 'auth/user-not-found') return 'No account found with that email.';
    if (code === 'auth/email-already-in-use') return 'Email is already in use.';
    if (code === 'auth/weak-password') return 'Password should be at least 6 characters.';
    if (code === 'auth/invalid-email') return 'Please enter a valid email address.';
    return err?.message || 'Authentication failed.';
  }

  function openModal() {
    setStatus('');
    modal.classList.remove('hidden');
  }

  function closeModal() {
    modal.classList.add('hidden');
  }

  btn.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  if (!isFirebaseConfigured()) {
    configNotice?.classList.remove('hidden');
  } else {
    configNotice?.classList.add('hidden');
  }

  initAuthSync({ onCloudPull, onToast });

  toggleModeBtn?.addEventListener('click', () => {
    isSignUpMode = !isSignUpMode;
    if (authSubmitBtn) authSubmitBtn.textContent = isSignUpMode ? 'Create account' : 'Sign in';
    if (toggleModeBtn) toggleModeBtn.textContent = isSignUpMode ? 'Have an account? Sign in' : 'Create account';
    setStatus('');
  });

  onSyncStatusChange((status, lastSyncedAt) => {
    if (syncDotEl) {
      syncDotEl.dataset.status = status;
      syncDotEl.classList.toggle('hidden', status === 'guest');
    }
    if (lastSyncedEl) {
      if (!lastSyncedAt) {
        lastSyncedEl.textContent = status === 'offline' ? 'Offline — changes queued' : 'Not synced yet';
      } else {
        const timeStr = new Date(lastSyncedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        lastSyncedEl.textContent = `Last synced: ${timeStr}`;
      }
    }
  });

  onAuthChange((user) => {
    if (user) {
      const display = user.displayName || user.email?.split('@')[0] || 'User';
      const initial = display.trim().charAt(0).toUpperCase() || 'U';
      if (avatarEl) {
        avatarEl.textContent = initial;
        avatarEl.classList.remove('hidden');
      }
      if (labelEl) {
        labelEl.textContent = display.length > 14 ? display.slice(0, 14) + '…' : display;
      }
      btn.classList.add('active');
      signedOutView?.classList.add('hidden');
      signedInView?.classList.remove('hidden');
      if (userNameEl) userNameEl.textContent = display;
      if (userEmailEl) userEmailEl.textContent = user.email || '';
      if (usernameInput) usernameInput.value = user.displayName || '';
    } else {
      avatarEl?.classList.add('hidden');
      if (labelEl) labelEl.textContent = 'Sign in';
      btn.classList.remove('active');
      signedOutView?.classList.remove('hidden');
      signedInView?.classList.add('hidden');
    }
  });

  googleBtn?.addEventListener('click', async () => {
    setStatus('Signing in with Google...');
    try {
      await signInWithGoogle();
      setStatus('Signed in!');
    } catch (err) {
      setStatus(formatAuthError(err), true);
    }
  });

  emailForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = emailInput?.value.trim();
    const password = passwordInput?.value;
    if (!email || !password) return;
    setStatus(isSignUpMode ? 'Creating account...' : 'Signing in...');
    try {
      if (isSignUpMode) {
        await signUpWithEmail(email, password);
        setStatus('Account created!');
      } else {
        await signInWithEmail(email, password);
        setStatus('Signed in!');
      }
    } catch (err) {
      setStatus(formatAuthError(err), true);
    }
  });

  forgotBtn?.addEventListener('click', async () => {
    const email = emailInput?.value.trim();
    if (!email) {
      setStatus('Enter your email above first.', true);
      return;
    }
    setStatus('Sending reset email...');
    try {
      await resetPassword(email);
      setStatus('Password reset email sent!');
    } catch (err) {
      setStatus(formatAuthError(err), true);
    }
  });

  usernameForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = usernameInput?.value.trim();
    if (!name) return;
    setStatus('Updating username...');
    try {
      await updateUsername(name);
      setStatus('Username updated!');
    } catch (err) {
      setStatus(formatAuthError(err), true);
    }
  });

  syncNowBtn?.addEventListener('click', async () => {
    setStatus('Syncing...');
    await syncNow();
    setStatus('Sync complete.');
  });

  signOutBtn?.addEventListener('click', async () => {
    await signOutUser();
    setStatus('Signed out.');
  });
}
