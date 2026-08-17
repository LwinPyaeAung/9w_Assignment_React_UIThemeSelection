import { SettingsProvider } from "./context/SettingsContext.jsx";
import Header from "./components/Header.jsx";
import SettingsPanel from "./components/SettingsPanel.jsx";
import PreviewCard from "./components/PreviewCard.jsx";
import "./App.css";

function App() {
  return (
    <SettingsProvider>
      <div className="app">
        <Header />
        <main className="app-main">
          <SettingsPanel />
          <PreviewCard />
        </main>
      </div>
    </SettingsProvider>
  );
}

export default App;
