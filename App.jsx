import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const name = "Instant News";

  return (
    <>
      <Header name={name} />

      <div className="container">
        <Sidebar />
        <MainContent />
      </div>

      <Footer />
    </>
  );
}

export default App;