import BackToTop from "./components/BackToTop/backToTop";
import Footer from "./components/Footer";
import Header from "./components/Header/header";
import { Outlet } from "react-router-dom";
function App() {
  return (
    <>
      <Header />

      <Outlet />

      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
