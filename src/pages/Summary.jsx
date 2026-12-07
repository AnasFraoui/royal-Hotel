
import React, { useEffect, useState } from "react";
import SummaryCard from "./SummaryCard";
import { FiHome, FiCheckCircle, FiXSquare } from "react-icons/fi";
import { getAdminSummary } from "../Services/api";

const Summary = () => {
  const [summary, setSummary] = useState({
    totalRooms: 0,
    availableRooms: 0,
    reservedRooms: 0
  });
  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const data = await getAdminSummary();
        setSummary(data);
      } catch (error) {
        console.error("Failed to fetch admin summary:", error);
      }
    };

    fetchSummary();
  }, []);
  return (
    <div style={{ padding: "2rem" }}>
      
      <h4 >Tableau de bord</h4>

      
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "2rem",           // space between cards
          minHeight: "auto"
        }}
      >
        <SummaryCard icon={<FiHome />} text="Chambres au total" number={summary.totalRooms} />
        <SummaryCard icon={<FiCheckCircle />} text="Chambres disponibles" number={summary.availableRooms} />
        <SummaryCard icon={<FiXSquare />} text="Chambres réservées" number={summary.reservedRooms} />
      </div>
    </div>
  );
};

export default Summary;
