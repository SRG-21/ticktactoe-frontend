import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { ToastContainer } from './components/ui/Toast';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

// Lazy load pages
const Home = React.lazy(() => import('./pages/Home'));
const SinglePlayer = React.lazy(() => import('./pages/SinglePlayer'));
const MultiplayerLobby = React.lazy(() => import('./pages/MultiplayerLobby'));
const MultiplayerGame = React.lazy(() => import('./pages/MultiplayerGame'));
const History = React.lazy(() => import('./pages/History'));
const NotFound = React.lazy(() => import('./pages/NotFound'));
const SignIn = React.lazy(() => import('./pages/SignIn'));
const SignUp = React.lazy(() => import('./pages/SignUp'));

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <React.Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
          <Routes>
            {/* Public routes */}
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            
            {/* Protected routes - require login */}
            <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
            <Route path="/single-player" element={<ProtectedRoute><SinglePlayer /></ProtectedRoute>} />
            <Route path="/multiplayer" element={<ProtectedRoute><MultiplayerLobby /></ProtectedRoute>} />
            <Route path="/multiplayer/:gameId" element={<ProtectedRoute><MultiplayerGame /></ProtectedRoute>} />
            <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </React.Suspense>
      </Layout>
      <ToastContainer />
    </BrowserRouter>
  );
}

export default App;
