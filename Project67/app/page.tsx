export default function Home() {
  return (
    <main style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>My Game Site</h1>
      <p>Welcome! Click a game to start.</p>

      <ul>
        <li>
          <a href="/games/clicker">Clicker Game</a>
        </li>
        <li>
          <a href="/games/snake">Snake Game</a>
        </li>
      </ul>
    </main>
  );
}
