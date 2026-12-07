import React from "react";

const SummaryCard = ({ icon, text, number }) => {
  return (
    <div
      style={{
        display: "flex",
        backgroundColor: "#ffffff",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
        overflow: "hidden",
        width: "min(300px, 100%)",        // Increased width
        minHeight: "100px",       // Increased height
        margin: "1rem 0"
      }}
    >
     
      <div
        style={{
          backgroundColor: "#008080",
          width: "100px",       
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: "2.2rem",   
          borderTopLeftRadius: "10px",
          borderBottomLeftRadius: "10px",
        }}
      >
        {icon}
      </div>

     
      <div
        style={{
          padding: "1rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center"
        }}
      >
        <p style={{ margin: 0, fontSize: "1.1rem" }}>{text}</p>
        <p style={{ margin: 0, fontWeight: "bold", fontSize: "1.5rem" }}>{number}</p>
      </div>
    </div>
  );
};

export default SummaryCard;
