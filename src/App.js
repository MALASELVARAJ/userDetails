import React, { createContext, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import SignupForm from './form/signup';
import UserTable from './userTable/userTable';

export const themeContext = createContext();

function App() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const message = "Welcome to the User Table!";

  return (
    <div>
      <themeContext.Provider value={{ theme }}>
        <h1>App component</h1>
        <button onClick={toggleTheme}>Toggle Theme</button>

        <Routes>
          <Route path="/" element={<SignupForm />} />
          <Route path="/signup" element={<SignupForm />} />
          <Route path="/usertable" element={<UserTable message={message} />} />
        </Routes>
      </themeContext.Provider>
    </div>
  );
}

export default App;
