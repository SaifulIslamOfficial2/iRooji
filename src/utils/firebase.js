import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';

const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:             import.meta.env.VITE_FIREBASE_APP_ID,
};

// Validate config — dev এ warning দেবে
if (!firebaseConfig.apiKey && import.meta.env.DEV) {
  console.warn('[iRooji] Firebase config missing! frontend/.env এ VITE_FIREBASE_* variables দাও।');
}

const app      = initializeApp(firebaseConfig);
export const auth     = getAuth(app);
export const provider = new GoogleAuthProvider();

provider.setCustomParameters({ prompt: 'select_account' });

export async function signInWithGoogle() {
  try {
    const result  = await signInWithPopup(auth, provider);
    const idToken = await result.user.getIdToken();
    return { idToken, user: result.user };
  } catch (err) {
    // popup blocked বা cancel হলে meaningful error দাও
    if (err.code === 'auth/popup-closed-by-user') {
      throw new Error('Google login বাতিল করা হয়েছে।');
    }
    if (err.code === 'auth/popup-blocked') {
      throw new Error('Popup blocked! Browser এর popup permission চালু করুন।');
    }
    throw err;
  }
}

export async function firebaseSignOut() {
  try { await signOut(auth); } catch (_) {}
}
