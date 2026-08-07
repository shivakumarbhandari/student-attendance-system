import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { typography } from "./styles/theme";
import App from "./App";

Object.assign(
  document.documentElement.style,
  {
    minWidth: "320px",
    minHeight: "100%",
    background: "#f4f7fb",
  }
);

Object.assign(document.body.style, {
  margin: "0",
  minWidth: "320px",
  minHeight: "100vh",
  fontFamily: typography.fontFamily,
  background: "#f4f7fb",
});

createRoot(
  document.getElementById("root")
).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);