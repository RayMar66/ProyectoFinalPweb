import React, { useState, useEffect } from 'react';
import { getAllPosts } from '../../services/postService';
import PostItem from './PostItem';
import { MessageSquare, RefreshCw } from 'lucide-react';

const PostList = ({ refreshTrigger }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const fetchedPosts = await getAllPosts();
      setPosts(fetchedPosts);
      setError('');
    } catch (error) {
      console.error("Error al obtener posts:", error);
      setError('Error al cargar los posts. Intenta refrescar la página.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [refreshTrigger]);

  const handleRefresh = () => {
    fetchPosts();
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Cargando publicaciones...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <button onClick={handleRefresh} className="retry-btn">
          <RefreshCw size={16} />
          Intentar de nuevo
        </button>
      </div>
    );
  }

  return (
    <div className="posts-list">
      <div className="posts-header">
        <div className="posts-title">
          <MessageSquare size={24} />
          <h2>Publicaciones Recientes</h2>
          <span className="posts-count">{posts.length}</span>
        </div>
        
        <button onClick={handleRefresh} className="refresh-btn">
          <RefreshCw size={16} />
          Actualizar
        </button>
      </div>

      {posts.length === 0 ? (
        <div className="no-posts">
          <MessageSquare size={48} />
          <h3>No hay publicaciones aún</h3>
          <p>¡Sé el primero en compartir algo interesante!</p>
        </div>
      ) : (
        <div className="posts-container">
          {posts.map((post) => (
            <PostItem key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
};

export default PostList;