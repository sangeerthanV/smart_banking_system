import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { CustomerProvider } from "@/context/CustomerContext.jsx";

createRoot(document.getElementById("root")).render(
  <CustomerProvider>
    <App />
  </CustomerProvider>
);
