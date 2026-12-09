import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { About } from "./components/sections/About";
import { Booking } from "./components/sections/Booking";
import { Hero } from "./components/sections/Hero";
import { Reviews } from "./components/sections/Reviews";
import { Services } from "./components/sections/Services";
import { Visit } from "./components/sections/Visit";

function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <Services />
      <Booking />
      <Reviews />
      <About />
      <Visit />
      <Footer />
    </div>
  );
}

export default App;
