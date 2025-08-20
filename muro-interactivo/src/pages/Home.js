import React, { useState } from 'react';
import CreatePost from '../components/posts/CreatePost';
import PostList from '../components/posts/PostList';
import { useAuth } from '../context/Authcontext';

const Home = () => {
  const { currentUser } = useAuth();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handlePostCreated = () => {
    // Trigger a refresh of the post list
    setRefreshTrigger(prev => prev + 1);
    // Force a page reload to get the latest posts
    window.location.reload();
  };

  return (
    <div className="home-page">
      <div className="home-header">
        <h1>Muro Interactivo</h1>
        <p>Comparte tus pensamientos con la comunidad</p>
      </div>

      {currentUser && (
        <div className="create-post-section">
          <CreatePost onPostCreated={handlePostCreated} />
        </div>
      )}

      <div className="posts-section">
        <PostList key={refreshTrigger} />
      </div>
    </div>
  );
};

export default Home;