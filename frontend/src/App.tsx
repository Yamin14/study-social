import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './components/auth/Login'
import Register from './components/auth/Register'
import Unauthorized from './components/auth/Unauthorized'
import Connections from './components/connections/Connections'
import FindPeople from './components/connections/FindPeople'
import Feed from './components/dashboard/Feed'
import Post from './components/dashboard/Post'
import NotFound from './components/layout/NotFound'
import Spinner from './components/layout/Spinner'
import EditProfile from './components/profile/EditProfile'
import ViewProfile from './components/profile/ViewProfile'
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/auth/ProtectedRoute';
import GuestRoute from './components/auth/GuestRoute';
import useAuthStore from './store/authStore';
import { useEffect, useState } from 'react';
import api from './api/api';
import Alert from './components/layout/Alert';
import AuthCallback from './components/auth/AuthCallback';
import EditPost from './components/dashboard/EditPost';
import ProfilePosts from './components/profile/ProfilePosts';

function App() {

  const { setUser } = useAuthStore();
  const [loading, setLoading] = useState(true);

  // fetch user
  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      try {
        const response = await api.get('/users/me');
        setUser(response.data.user);
      } catch (error) {
        console.error("Failed to fetch user:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [])

  //return
  if (loading) {
    return <Spinner />
  }

  return (
    <BrowserRouter>
      <Alert />
      <Routes>

        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          {/* Protected Routes */}
          <Route index element={<Feed />} />
          <Route path='/posts/:postId' element={<Post />} />
          <Route path='/posts/edit/:postId' element={<EditPost />} />

          <Route path='/profiles/:userId' element={<ViewProfile />} />
          <Route path='/profiles/:userId/posts' element={<ProfilePosts />} />
          <Route path='/profiles/:userId/edit' element={<EditProfile />} />

          <Route path='/connections' element={<Connections />} />
          <Route path='/find-people' element={<FindPeople />} />
        </Route>

        {/* Guest Routes */}
        <Route path='/auth/login' element={<GuestRoute><Login /></GuestRoute>} />
        <Route path='/auth/register' element={<GuestRoute><Register /></GuestRoute>} />

        {/* Other Routes */}
        <Route path='/auth/callback' element={<AuthCallback />} />
        <Route path='/unauthorized' element={<Unauthorized />} />
        <Route path='*' element={<NotFound />} />
        
      </Routes>
    </BrowserRouter>
  )
}

export default App
