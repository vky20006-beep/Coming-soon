import { Hero } from "@/components/sections/Hero";
import { Sports } from "@/components/sections/Sports";
import { Facilities } from "@/components/sections/Facilities";
import { Pricing } from "@/components/sections/Pricing";
import { Booking } from "@/components/sections/Booking";
import { Gallery } from "@/components/sections/Gallery";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Sports />
      <Facilities />
      <Pricing />
      <Booking />
      <Gallery />
      <Contact />
    </>
  );
}
