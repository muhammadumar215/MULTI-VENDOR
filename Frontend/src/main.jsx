import React from "react";
import ReactDOM from 'react-dom/client';
import './style.css';
import App from "./App/app";
import { BrowserRouter } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter> 
  </React.StrictMode>
)

// BrowserRouter wrap our app and enable the routing functionality.