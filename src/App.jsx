import ThemeProvider from "./components/ThemeProvider";
import AppContent from "./components/AppContent";

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;

