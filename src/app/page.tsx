import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { LatestBlogs } from "@/components/sections/LatestBlogs";
import { Books } from "@/components/sections/Books";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <About />
      <Projects />
      <LatestBlogs />
      <Books />
      <Contact />
    </main>
  );
}
