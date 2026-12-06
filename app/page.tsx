import { Hero } from "@/components/home/Hero";
import { Work } from "@/components/home/Work";
import { Skills } from "@/components/home/Skills";
import { About } from "@/components/home/About";
import { Experience } from "@/components/home/Experience";

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Skills />
      <About />
      <Experience />
    </>
  );
}
