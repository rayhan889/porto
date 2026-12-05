import { Experience } from "@/components/home/Experience";
import { HeroDither } from "@/components/home/HeroDither";
import { IntroSection } from "@/components/home/IntroSection";
import { SelectedWork } from "@/components/home/SelectedWork";
import { StackLoader } from "@/components/home/StackLoader";
import { Writing } from "@/components/home/Writing";

export default function Home() {
  return (
    <>
      <HeroDither />
      <IntroSection />
      <Experience />
      <SelectedWork />
      <StackLoader />
      <Writing />
    </>
  );
}
