import { useContext, useState } from "react";
import { StyleContext } from "./StyleContext";

export function MoodTracker() {
  const [mood, setMood] = useState<string>("Neutre");
  const context = useContext(StyleContext);
  const { colorToPass, fontToPass } = context ?? {
    colorToPass: "green",
    fontToPass: 4,
  };

  return (
    <>
      <p style={{ color: colorToPass, fontSize: fontToPass }}>
        Humeur : {mood}
      </p>
      <button
        onClick={() => {
          setMood("Heureux");
        }}
      >
        Heureux
      </button>
      <button
        onClick={() => {
          setMood("Stressé");
        }}
      >
        Stressé
      </button>
      <button
        onClick={() => {
          setMood("Calme");
        }}
      >
        Calme
      </button>
    </>
  );
}
