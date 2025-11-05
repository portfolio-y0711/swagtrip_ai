import { useState } from "react";

export default function App() {
  const [ask, setAsk] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const askAnything = async () => {
    if (!ask.trim()) return;

    setLoading(true);
    setAnswer("");

    try {
      const response = await fetch("https://qoro8glxig.execute-api.us-east-1.amazonaws.com/Prod/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ask }),
      });

      const text = await response.text();
      const data = JSON.parse(text.replaceAll("\\'", "'"));

      if (data.error !== "") {
        setAnswer(data.error);
      } else {
        setAnswer(`Q. ${ask}\n\nA. ${data.answer.replaceAll("\\n", "\n")}`);
      }

      setAsk("");
    } catch (err) {
      console.error(err);
      setAnswer("⚠️ Error occurred. Check server or network.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") askAnything();
  };

  return (
    <div className="container">
      <h1>🔍 Ask Me Anything</h1>

      <input
        type="text"
        value={ask}
        onChange={(e) => setAsk(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask Me Anything"
        id="ask"
      />

      {loading && <div id="loading">Loading...</div>}

      {answer && (
        <pre id="answer" style={{ whiteSpace: "pre-wrap", marginTop: "1rem" }}>
          {answer}
        </pre>
      )}
    </div>
  );
}
