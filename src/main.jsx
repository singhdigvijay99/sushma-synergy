import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>

      {/* ✅ ADD THIS BLOCK */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#111",
            color: "#c9a84c",
            border: "1px solid rgba(201,168,76,0.3)"
          }
        }}
      />

      <App />

    </BrowserRouter>
  </React.StrictMode>
);