export function createHud() {
  const container = document.createElement("div");
  container.className = "hud";

  container.innerHTML = `
    <div class="hud__eyebrow">AUXILIARY SCAN GRID</div>
    <div class="hud__title">JARVIS // LEON</div>
    <div class="hud__meta">
      <span>CORE STABILITY 98.2%</span>
      <span>SECTOR A-03</span>
    </div>
  `;

  document.body.appendChild(container);

  return {
    dispose() {
      container.remove();
    }
  };
}
