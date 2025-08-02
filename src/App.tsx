import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Header from "./components/Sections/Header";
import Services from "./components/Sections/Service";
import Products from "./components/Sections/Products";
import Testimonials from "./components/Sections/Testimonials";
import Gallery from "./components/Sections/Gallery";

function App() {
  return (
    <div className="overflow-x-hidden font-body">
      <Navbar />
      <main>
        <Header />
        <Services />
        <Products />
        <Testimonials />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}

export default App;
