import React, { useState } from 'react';
import { useAuth } from '../../context/Authcontext';
import { createPost } from '../../services/postService';
import { Send, MessageSquare } from 'lucide-react';

const CreatePost = ({ onPostCreated }) => {
  const { userProfile } = useAuth();
  const [postContent, setPostContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!postContent.trim()) {
      setError('El contenido del post no puede estar vacío');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await createPost(
        { 
          contenido: postContent.trim()
        }, 
        userProfile
      );
      
      setPostContent('');
      if (onPostCreated) {
        onPostCreated();
      }
    } catch (error) {
      console.error("Error al crear post:", error);
      setError('Error al publicar. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-post">
      <div className="create-post-header">
        <MessageSquare size={24} />
        <h3>¿Qué estás pensando?</h3>
      </div>
      
      <form className="create-post-form" onSubmit={handleSubmit}>
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
        
        <div className="form-group">
          <textarea
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
            placeholder="Comparte algo interesante..."
            rows="4"
            className="post-textarea"
          />
          <div className={`char-counter ${postContent.length > 500 ? 'char-warning' : ''}`}>
            {postContent.length}/500 caracteres
          </div>
        </div>
        
        <div className="create-post-footer">
          <div className="user-posting">
            Publicando como: <span className="user-name">
              {userProfile?.nombre} {userProfile?.apellido}
            </span>
          </div>
          
          <button
            type="submit"
            disabled={loading || !postContent.trim() || postContent.length > 500}
            className="post-submit-btn"
          >
            <Send size={16} />
            {loading ? 'Publicando...' : 'Publicar'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;