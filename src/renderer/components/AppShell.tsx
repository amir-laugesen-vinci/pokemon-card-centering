import { CardWorkspace } from './CardWorkspace';

export function AppShell() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="app-kicker">Desktop grading tool</p>
          <h1>Pokemon Card Centering</h1>
        </div>
        <div className="ratio-pills" aria-label="Allowed centering ratios">
          <span>Front 60/40</span>
          <span>Back 75/25</span>
        </div>
      </header>
      <CardWorkspace />
    </div>
  );
}
