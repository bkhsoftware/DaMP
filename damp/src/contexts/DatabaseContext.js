// src/contexts/DatabaseContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';
import { initializeDatabase, db, dbOperations } from '../db';

const DatabaseContext = createContext(null);

export const DatabaseProvider = ({ children }) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    initializeDatabase()
      .then(() => setIsInitialized(true))
      .catch(err => {
        console.error('Database initialization failed:', err);
        setError(err);
      });
  }, []);

  const value = {
    db,
    dbOperations,
    isInitialized,
    error
  };

  if (error) {
    return (
      <div style={{ padding: 20, textAlign: 'center' }}>
        <h2>Failed to initialize database</h2>
        <p>Please try refreshing the page or contact support if the problem persists.</p>
      </div>
    );
  }

  if (!isInitialized) {
    return (
      <div style={{ padding: 20, textAlign: 'center' }}>
        <h2>Initializing database...</h2>
      </div>
    );
  }

  return (
    <DatabaseContext.Provider value={value}>
      {children}
    </DatabaseContext.Provider>
  );
};

export const useDb = () => {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error('useDb must be used within a DatabaseProvider');
  }
  return context;
};
