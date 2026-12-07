import React from "react";
import { NavLink } from "react-router-dom";
import { FaTachometerAlt } from "react-icons/fa";
import { FiAlignJustify, FiUser } from "react-icons/fi";


const AdminSideBare = () => {
  return (
    <div
      className="admin-sidebar"
      style={{
        backgroundColor: '#2d3748', 
        color: 'white',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        width: '16rem',
        padding: '1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      }}
    >
      <style>{`@media (max-width: 768px) { .admin-sidebar { width: 4.5rem !important; padding: .75rem .5rem !important; } .admin-sidebar h3 { font-size: 0 !important; } .admin-sidebar a { justify-content: center; padding: .75rem .25rem !important; } .admin-sidebar a span { display: none; } }`}</style>
      <h3 style={{
                    backgroundColor: 'teal',
                    height: '3rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    textAlign: 'center',
                    color: 'white'
                }}>Gestion Atlas Royal</h3>

      <NavLink to="/admin" style={({ isActive }) => ({
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                textDecoration: 'none',
                                padding: '0.5rem',
                                borderRadius: '4px',
                                color: isActive ? 'white' : '#d4af37',         
                                backgroundColor: isActive ? '#d4af37' : 'transparent', 
                                border: isActive ? 'none' : 'none',
                            })}
                            >
        <FaTachometerAlt />
        <span>Tableau de bord</span>
      </NavLink>

      <NavLink to="/admin-reservations" style={({ isActive }) => ({
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                textDecoration: 'none',
                                padding: '0.5rem',
                                borderRadius: '4px',
                                color: isActive ? 'white' : '#d4af37',         
                                backgroundColor: isActive ? '#d4af37' : 'transparent', 
                                border: isActive ? 'none' : 'none',
                            })}>
        <FiAlignJustify />
        <span>Réservations</span>
      </NavLink>

      <NavLink to="/admin-clients" style={({ isActive }) => ({
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                textDecoration: 'none',
                                padding: '0.5rem',
                                borderRadius: '4px',
                                color: isActive ? 'white' : '#d4af37',         
                                backgroundColor: isActive ? '#d4af37' : 'transparent', 
                                border: isActive ? 'none' : 'none',
                            })}>
        <FiUser />
        <span>Clients</span>
      </NavLink>
     
    </div>
  );
};

export default AdminSideBare;
