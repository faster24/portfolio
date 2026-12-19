import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { LatestBlogs } from "@/components/sections/LatestBlogs";
import { Books } from "@/components/sections/Books";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="flex min-h-[100dvh] flex-col">
      <Hero />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <LatestBlogs />
      <Books />
      <Contact />
    </main>
  );
}
