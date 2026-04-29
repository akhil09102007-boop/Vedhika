import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from './Sidebar';
import ColumnNavigation from './ColumnNavigation';
import VedhikaAI from '../ai/VedhikaAI';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <div className="home-page">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="home-content">
        <div className="home-header">
          <motion.button
            className="menu-button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSidebarOpen(true)}
          >
            ⋮
          </motion.button>
          <h1 className="welcome-text">Welcome, {user?.name || 'User'}!</h1>
        </div>

        <div className="home-main">
          <motion.div
            className="intro-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2>Continue Your Learning Journey</h2>
            <p>Choose from various educational resources to enhance your knowledge</p>
          </motion.div>

          <ColumnNavigation />
        </div>

        <motion.button
          className="ai-widget-button"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAI(!showAI)}
        >
          🤖
        </motion.button>

        {showAI && <VedhikaAI onClose={() => setShowAI(false)} />}
      </div>
    </div>
  );
};

export default HomePage;