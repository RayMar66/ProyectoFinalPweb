import React from 'react';
import { User, Calendar } from 'lucide-react';

const PostItem = ({ post }) => {
  const formatDate = (timestamp) => {
    if (!timestamp) return 'Hace un momento';
    
    let date;
    if (timestamp.seconds) {
      // Firestore timestamp
      date = new Date(timestamp.seconds * 1000);
    } else {
      // JavaScript Date
      date = new Date(timestamp);
    }
    
    const now = new Date();
    const diffInMs = now - date;
    const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
    const diffInHours = Math.floor(diffInMinutes / 60);
    const diffInDays = Math.floor(diffInHours / 24);
    
    if (diffInMinutes < 1) {
      return 'Hace un momento';
    } else if (diffInMinutes < 60) {
      return `Hace ${diffInMinutes} minuto${diffInMinutes !== 1 ? 's' : ''}`;
    } else if (diffInHours < 24) {
      return `Hace ${diffInHours} hora${diffInHours !== 1 ? 's' : ''}`;
    } else if (diffInDays < 7) {
      return `Hace ${diffInDays} día${diffInDays !== 1 ? 's' : ''}`;
    } else {
      return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  return (
    <div className="post-item">
      <div className="post-header">
        <div className="post-author">
          <div className="user-avatar">
            <User size={20} />
          </div>
          <div className="author-info">
            <h4>{post.autorNombre || 'Usuario Anónimo'}</h4>
            <p className="user-handle">@{post.autorUsuario || 'usuario'}</p>
          </div>
        </div>
        
        <div className="post-date">
          <Calendar size={14} />
          <span>{formatDate(post.fechaCreacion || post.createdAt)}</span>
        </div>
      </div>
      
      <div className="post-content">
        <p>{post.contenido}</p>
      </div>
      
      <div className="post-footer">
        <div className="post-meta">
          <span>Post ID: {post.id}</span>
        </div>
      </div>
    </div>
  );
};

export default PostItem;