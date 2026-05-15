import "./index.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PrincipalPage from "./pages/principalPage";

function App() {
  return (
    <>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 pt-16">
          <PrincipalPage />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
