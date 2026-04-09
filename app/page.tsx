import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Mission } from "@/components/Mission";
import { HowDifferent } from "@/components/HowDifferent";
import { Features } from "@/components/Features";
import { Impact } from "@/components/Impact";
import { Trust } from "@/components/Trust";
import { Waitlist } from "@/components/Waitlist";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Mission />
        <HowDifferent />
        <Features />
        <Impact />
        <Trust />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
