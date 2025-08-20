// services/postService.js
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc, 
  where,
  query, 
  orderBy, 
  onSnapshot, 
  serverTimestamp,
  increment 
} from "firebase/firestore";
import { db } from "../firebase/config";

// Crear un nuevo post
export const createPost = async (postData, userData) => {
  try {
    const docRef = await addDoc(collection(db, 'posts'), {
      content: postData.content,
      authorId: userData.uid,
      authorName: userData.displayName || `${userData.firstName} ${userData.lastName}`,
      authorUsername: userData.username,
      authorPhoto: userData.photoURL || null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      likesCount: 0,
      commentsCount: 0,
      imageUrl: postData.imageUrl || null,
      isEdited: false
    });

    // Incrementar contador de posts del usuario
    await updateDoc(doc(db, 'users', userData.uid), {
      postsCount: increment(1)
    });

    return docRef.id;
  } catch (error) {
    console.error('Error al crear post:', error);
    throw error;
  }
};

// Obtener todos los posts (una sola vez)
export const getAllPosts = async () => {
  try {
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    const posts = [];
    querySnapshot.forEach((doc) => {
      posts.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    return posts;
  } catch (error) {
    console.error('Error al obtener posts:', error);
    throw error;
  }
};

// Suscribirse a cambios en tiempo real de los posts
export const subscribeToRealTimePosts = (callback) => {
  const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
  
  return onSnapshot(q, (querySnapshot) => {
    const posts = [];
    querySnapshot.forEach((doc) => {
      posts.push({
        id: doc.id,
        ...doc.data()
      });
    });
    callback(posts);
  }, (error) => {
    console.error('Error en tiempo real:', error);
  });
};

// Editar un post
export const updatePost = async (postId, newContent, authorId) => {
  try {
    const postRef = doc(db, 'posts', postId);
    await updateDoc(postRef, {
      content: newContent,
      updatedAt: serverTimestamp(),
      isEdited: true
    });
  } catch (error) {
    console.error('Error al actualizar post:', error);
    throw error;
  }
};

// Eliminar un post
export const deletePost = async (postId, authorId) => {
  try {
    // Eliminar el post
    await deleteDoc(doc(db, 'posts', postId));
    
    // Decrementar contador de posts del usuario
    await updateDoc(doc(db, 'users', authorId), {
      postsCount: increment(-1)
    });
  } catch (error) {
    console.error('Error al eliminar post:', error);
    throw error;
  }
};

// Dar like a un post (funcionalidad adicional)
export const toggleLike = async (postId, userId) => {
  try {
    // Esta funcionalidad requiere una colección adicional de 'likes'
    // Por simplicidad, solo incrementamos/decrementamos el contador
    // En una implementación real, deberías verificar si el usuario ya dio like
    
    const postRef = doc(db, 'posts', postId);
    await updateDoc(postRef, {
      likesCount: increment(1) // o -1 para quitar like
    });
  } catch (error) {
    console.error('Error al dar like:', error);
    throw error;
  }
};

// Obtener posts de un usuario específico
export const getUserPosts = async (userId) => {
  try {
    const q = query(
      collection(db, 'posts'), 
      where('authorId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    
    const posts = [];
    querySnapshot.forEach((doc) => {
      posts.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    return posts;
  } catch (error) {
    console.error('Error al obtener posts del usuario:', error);
    throw error;
  }
};