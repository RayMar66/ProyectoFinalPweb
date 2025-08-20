// services/authService.js
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged 
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase/config";

// Registrar nuevo usuario
export const registerUser = async ({ email, password, firstName, lastName, username }) => {
  try {
    // Verificar si el username ya existe
    const usernameDoc = await getDoc(doc(db, 'usernames', username));
    if (usernameDoc.exists()) {
      throw new Error('Este nombre de usuario ya está en uso');
    }

    // Crear usuario en Authentication
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Actualizar el perfil con el nombre completo
    await updateProfile(user, {
      displayName: `${firstName} ${lastName}`
    });

    // Guardar datos adicionales en Firestore
    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      email: user.email,
      firstName,
      lastName,
      username,
      displayName: `${firstName} ${lastName}`,
      createdAt: new Date(),
      photoURL: user.photoURL || null,
      postsCount: 0
    });

    // Reservar el username
    await setDoc(doc(db, 'usernames', username), {
      uid: user.uid
    });

    return {
      user,
      userData: {
        uid: user.uid,
        email: user.email,
        displayName: `${firstName} ${lastName}`,
        username,
        firstName,
        lastName
      }
    };
  } catch (error) {
    console.error('Error al registrar usuario:', error);
    throw error;
  }
};

// Iniciar sesión
export const loginUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Obtener datos adicionales del usuario
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    const userData = userDoc.exists() ? userDoc.data() : null;
    
    return {
      user,
      userData
    };
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    throw error;
  }
};

// Cerrar sesión
export const logoutUser = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Error al cerrar sesión:', error);
    throw error;
  }
};

// Obtener datos del usuario actual
export const getCurrentUserData = async (uid) => {
  try {
    const userDoc = await getDoc(doc(db, 'users', uid));
    return userDoc.exists() ? userDoc.data() : null;
  } catch (error) {
    console.error('Error al obtener datos del usuario:', error);
    return null;
  }
};

// Escuchar cambios en la autenticación
export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};