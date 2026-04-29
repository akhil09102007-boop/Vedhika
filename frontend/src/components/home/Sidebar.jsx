import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const menuItems = [
    { id: 1, icon: '📚', label: 'Notes (Class 1-12)', section: 'notes' },
    { id: 2, icon: '🎯', label: 'Competitive Exam Notes', section: 'competitive' },
    { id: 3, icon: '🚀', label: 'Career Building Sessions', section: 'career' },
    { id: 4, icon: '🗺️', label: 'Career Mindmap (Post 12th)', section: 'mindmap' },
    { id: 5, icon: '☎️', label: 'Contact Us', section: 'contact' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Logged out successfully!');
    navigate('/auth');
  };

  return (
    <>
      {isOpen && (
        <motion.div
          className="sidebar-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />
      )}

      <motion.div
        className="sidebar"
        initial={{ x: -300 }}
        animate={{ x: isOpen ? 0 : -300 }}
        transition={{ type: 'spring', damping: 20 }}
      >
        <div className="sidebar-header">
          <h2>Vedhika Menu</h2>
          <button className="close-button" onClick={onClose}>✕</button>
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <motion.div
              key={item.id}
              className="menu-item"
              whileHover={{ x: 10 }}
              onClick={() => {
                toast.success(`Opening ${item.label}`);
                onClose();
              }}
            >
              <span className="menu-icon">{item.icon}</span>
              <span className="menu-label">{item.label}</span>
            </motion.div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <motion.button
            className="btn-logout"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
          >
            🚪 Logout
          </motion.button>
        </div>
      </motion.div>
    </>
  );
};

export default Sidebar;