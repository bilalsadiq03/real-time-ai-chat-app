import { useState } from "react";
import ImageStage from "./components/ImageState";
import SubtitleBar from "./components/SubtitleBar";

function App() {
  const [subtitle, setSubtitle] = useState("The AI will start talking soon...");
  const [highlightTarget, setHighlightTarget] = useState(null);

  return (
    <div style={{ textAlign: "center", padding: "20px", fontFamily: "sans-serif" }}>
      <h1>🤖 Talk with Your AI Friend</h1>

      <ImageStage
        imageUrl="/cat.png"
        highlightTarget={highlightTarget}
      />

      <SubtitleBar text={subtitle} />

      {/* For now just demo buttons to simulate future behavior */}
      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => {
            setSubtitle("Wow! Look at this cute cat! 🐱");
            setHighlightTarget("cat");
          }}
        >
          Simulate AI Message + Tool Call
        </button>
      </div>
    </div>
  );
}

export default App;
