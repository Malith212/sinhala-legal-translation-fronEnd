import React, { useState } from "react";
import axios from "axios";

function App() {
  const [text, setText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTranslate = async () => {
    if (!text.trim()) {
      setError("Please enter English text.");
      return;
    }

    setLoading(true);
    setError("");
    setTranslatedText("");

    try {
      const response = await axios.post("http://127.0.0.1:8000/translate", {
        text: text,
      });

      setTranslatedText(response.data.translated_text);
    } catch (err) {
      setError("Failed to translate text.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        backgroundColor: "#0f172a",
        color: "white",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <h1>Sinhala Legal Translation - Phase 1</h1>
        <p>English privacy policy text to Sinhala translation</p>

        <textarea
          rows="10"
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "10px",
            border: "1px solid #334155",
            backgroundColor: "#1e293b",
            color: "white",
            marginTop: "20px",
            fontSize: "16px",
          }}
          placeholder="Paste English privacy policy text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <br />

        <button
          onClick={handleTranslate}
          style={{
            marginTop: "20px",
            padding: "12px 24px",
            border: "none",
            borderRadius: "10px",
            backgroundColor: "#2563eb",
            color: "white",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          {loading ? "Translating..." : "Translate"}
        </button>

        {error && (
          <p style={{ color: "#f87171", marginTop: "20px" }}>{error}</p>
        )}

        {translatedText && (
          <div
            style={{
              marginTop: "30px",
              padding: "20px",
              borderRadius: "12px",
              backgroundColor: "#1e293b",
              border: "1px solid #334155",
            }}
          >
            <h2>Sinhala Output</h2>
            <p>{translatedText}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;