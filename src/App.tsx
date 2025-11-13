import "./App.css";
import YouTubeIframe from "./components/YouTubeIframe";

function App() {
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>React + Vite + YouTube Iframe</h1>
      <YouTubeIframe videoId="vTYKCARxAtI" width="100%" height="360" />
      <p>Click play to watch on the embedded YouTube player.</p>
    </div>
  );
}

export default App;
