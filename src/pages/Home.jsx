// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  // Since AuthContext is removed, set this manually or get from another source later
  const isLoggedIn = false; // Change to `true` to test logged-in view

  return (
    <div>
      {/* Navbar */}
      <nav className="bg-gray-800 text-white px-4 py-3 flex justify-between items-center shadow-md">
        <div className="text-xl font-bold">DevConnect</div>
        <ul className="flex gap-6">
          <li>
            <Link to="/" className="hover:text-gray-300">Home</Link>
          </li>
          {!isLoggedIn ? (
            <>
              <li>
                <Link to="/login" className="hover:text-gray-300">Login</Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-gray-300">Register</Link>
              </li>
            </>
          ) : (
            <li>
              <Link to="/profile" className="hover:text-gray-300">Profile</Link>
            </li>
          )}
        </ul>
      </nav>

      {/* Content */}
      <main className="p-8 text-center">
        <h1 className="text-4xl font-semibold mb-4">Welcome to DevConnect</h1>
        <p className="text-lg text-gray-600">
          A simple blogging platform built with Spring Boot and React.
        </p>
      </main>
    </div>
  );
};

export default Home;
