import * as React from "react";
import Timer from "./Timer";

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f3f2f1",
      }}
    >
      <main>
        <Timer />
      </main>
    </div>
  );
}
