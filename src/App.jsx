import { useState } from "react";
import Header from "./Header.jsx";
import Kpi from "./kpi.jsx";
import { initialRovers } from "./rovers.js";
import "./App.css";

export default function App() {
  const [rovers, setRovers] = useState(initialRovers);

  return (
    <>
      <Header />
      <main className="page">
        <Kpi rovers={rovers} />
      </main>
    </>
  );
}