import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { About } from "@/components/site/about";
import { Treatments } from "@/components/site/treatments";
import { Results } from "@/components/site/results";
import { Faq } from "@/components/site/faq";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Treatments />
        <Results />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
