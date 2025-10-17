import { useTheme } from "./useTheme";
import Header from "./Header";

function AppContent() {
  const {theme} =useTheme();

  const themeStyles ={
    light: {
        backgroundColor: "#ffffff",
        color: "#000000",
        justifyContent: "center",
    },
    dark: {
        backgroundColor: "#222222",
        color: "#ffffff",
    },
    };
const styles = themeStyles[theme]; //selecciona el tema del momento

  return (
    <div style={styles}>
      <Header />
      <main>
        <p>Contenido de mi app</p>
      </main>
    </div>
  );
}

export default AppContent;
