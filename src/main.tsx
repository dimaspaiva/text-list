import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

function buildApp() {
  return (
    <StrictMode>
      <App />
    </StrictMode>
  );
}

function getRootContainer() {
  const rootContainer = document.getElementById("root");
  if (!rootContainer) throw new Error("Missing root container");
  return rootContainer;
}

function renderApp(rootContainer: HTMLElement) {
  const StrictModeApp = buildApp();
  createRoot(rootContainer).render(StrictModeApp);
}

function main() {
  const rootContainer = getRootContainer();
  renderApp(rootContainer);
}

main();
