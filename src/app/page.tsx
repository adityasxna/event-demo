import { Hero } from "@/components/Hero";
import { Highlights } from "@/components/Highlights";
import { Speakers } from "@/components/Speakers";
import { Schedule } from "@/components/Schedule";
import { Registration } from "@/components/Registration";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Highlights />
      <Speakers />
      <Schedule />
      <Registration />
      <Footer />
    </div>
  );
}
