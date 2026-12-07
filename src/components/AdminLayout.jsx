
import React from "react";
import AdminNav from "../pages/AdminNav";
import AdminSideBare from "../pages/AdminSideBare";

const AdminLayout = ({ children }) => {
  return (
      <div className="admin-layout" style={{ display: "flex", minHeight: "100vh" }}>
      <AdminSideBare />
      <div className="admin-content" style={{ marginLeft: "16rem", flex: 1, minWidth: 0 }}> 
        <AdminNav />
        <div style={{ padding: "1rem" }}>{children}</div>
      </div>
      <style>{`@media (max-width: 768px) { .admin-content { margin-left: 4.5rem !important; } .admin-content > div { padding: .75rem !important; } }`}</style>
    </div>
  );
};

export default AdminLayout;
