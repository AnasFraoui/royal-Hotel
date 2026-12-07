import React from "react";
import { useNavigate } from "react-router-dom";
import { resetDemoData } from "../Services/demoBackend";

const AdminNav = ()=>{
    const navigate = useNavigate();
     const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user"); 
    navigate("/login"); 
  };
  const handleReset = () => {
    if (!window.confirm("Réinitialiser toutes les données de démo ?")) return;
    resetDemoData();
    handleLogout();
  };

    return(
        <div  style={{
            
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                height: '3rem',
                fontWeight: 700,
                backgroundColor: '#d4af37',
                padding: '0 1rem',
                color: '#2d3748'
            }}>
            <p style={{fontSize: '21px',}}>Administration Atlas Royal</p>
            <button onClick={handleReset} style={{ background: 'transparent', color: '#2d3748', fontWeight: 700, border: '1px solid #2d3748', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer', marginLeft: 'auto', marginRight: '0.75rem' }}>Réinitialiser la démo</button>
            <button onClick={handleLogout} style={{
                backgroundColor: 'red',
                color: 'white',
                fontWeight: 700,
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '4px',
                cursor: 'pointer'
                }}>Se déconnecter</button>
        </div>
    );
}
export default AdminNav;