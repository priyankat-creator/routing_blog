import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import About from "./pages/About";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Comments from "./pages/Comments";
import Related from "./pages/Related";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

function App() {

  const isLoggedIn = true;

  return (
    <div>

      <Navbar />

      <Routes>

        {/* Basic Routes */}

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/blog"
          element={<Blog />}
        />

        {/* Dynamic + Nested Routes */}

        <Route
          path="/blog/:postId"
          element={<BlogPost />}
        >

          <Route
            path="comments"
            element={<Comments />}
          />

          <Route
            path="related"
            element={<Related />}
          />

        </Route>

        {/* Login */}

        <Route
          path="/login"
          element={<Login />}
        />

        {/* Protected Routes */}

        <Route
          element={
            <ProtectedRoute
              isLoggedIn={isLoggedIn}
            />
          }
        >

          <Route
            path="/dashboard"
            element={<Dashboard />}
          >

          <Route
            path="profile"
            element={<Profile />}
          />

          <Route
            path="settings"
            element={<Settings />}
          />
</Route>
        </Route>

      </Routes>

    </div>
  );
}

export default App;