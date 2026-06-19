import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import { Marquee } from "@/components/marquee";
import Story from "@/components/story";
import Cocktails from "@/components/cocktails";
import Gallery from "@/components/gallery";
import Visit from "@/components/visit";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Marquee />
        <Story />
        <Cocktails />
        <Gallery />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
