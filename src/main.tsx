import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./App.css";
import { Exersice01 } from "./component/Exersice01";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Exersice01></Exersice01>
  </StrictMode>
);
