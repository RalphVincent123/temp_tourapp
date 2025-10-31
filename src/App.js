import HeroBanner from "./component/HeroBanner";
import Navbar from "./component/Navbar";
import About from "./component/About";
import Services from "./component/Services";
import SectionBanner from "./component/SectionBanner";
import Footer from "./component/Footer";
function App() {
  return (
    <>
      <Navbar />
      <HeroBanner />
      <About />
      <Services />
      <SectionBanner />
      <Footer />
    </>
  );
}

export default App;
