import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
//da la capacidad a la app de cambiar de rutas sin recargar
import { BrowserRouter } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";

createRoot(document.getElementById("root")).render(
<BrowserRouter>
<NavBar></NavBar>
<App />
</BrowserRouter>
);
