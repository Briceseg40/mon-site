import { Hero } from "@/components/home/Hero";
import { Pains } from "@/components/home/Pains";
import { Gains } from "@/components/home/Gains";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { HomeFaq } from "@/components/home/HomeFaq";
import { CtaBanner } from "@/components/layout/CtaBanner";

const steps = [
  { title: "On fait connaissance", text: "Vous remplissez le formulaire, je vous réponds par écrit et on s'appelle si vous préférez. Ça ne vous engage à rien." },
  { title: "Je vous envoie un devis", text: "Gratuit et détaillé, avec ce qui est compris, le planning et le prix. Vous décidez ensuite, sans pression." },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pains />
      <Gains />
      <AboutPreview />
      <FeaturedProjects />
      <ServicesPreview />
      <HomeFaq />
      <CtaBanner title={<>On en parle ?</>} steps={steps} />
    </>
  );
}
