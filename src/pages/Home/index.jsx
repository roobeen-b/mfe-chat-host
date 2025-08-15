import React from "react";
import { Link } from "react-router";

export const HomePage = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Home Page</h1>
      <Link to="/inquiry">Inquiry</Link>
    </div>
  );
};
