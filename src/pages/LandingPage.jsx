import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Bento from "../components/Bento";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function LandingPage() {
  return (
    <div className="page page-enter">
      <a className="skip-link" href="#main">Langsung ke konten</a>
      <Nav />
      <main id="main">
        <Hero />
        <Bento />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
