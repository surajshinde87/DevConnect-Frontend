import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Register from "./components/Auth/Register";
import Home from "./pages/Home";
import Profile from "./components/Profile";
import PrivateRoute from "./components/PrivateRoute"; // fixed typo "LOgin"
import Login from "./components/Auth/LOgin";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check token on app mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        
        <Route
          path="/profile"
          element={
            <PrivateRoute isLoggedIn={isLoggedIn}>
              <Profile />
            </PrivateRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
