import Nav from "./_ui/Nav";
import Splash from "./_ui/Splash";
import { Ambient } from "./_ui/Motion";
import Hero from "./_ui/Hero";
import Work from "./_ui/Work";
import Numbers from "./_ui/Numbers";
import Journey from "./_ui/Journey";
import Stack from "./_ui/Stack";
import Contact from "./_ui/Contact";
import Footer from "./_ui/Footer";

export default function Home() {
  return (
    <main className="site">
      <Splash />
      <Ambient />
      <Nav />
      <Hero />
      <Work />
      <Numbers />
      <Journey />
      <Stack />
      <Contact />
      <Footer />
    </main>
  );
}
