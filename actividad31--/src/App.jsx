import React from "react";
import CounterClass from "./components/CounterClass";
import CounterFunction from "./components/CounterFunction";

function App() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: "80px",
        marginTop: "100px",
      }}
    >
      <CounterClass initial={23} />
      <CounterFunction initial={23} />
    </div>
  );
}

export default App;