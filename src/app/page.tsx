import { LangProvider } from "@/components/LangContext";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Matrix from "@/components/Matrix";
import Channels from "@/components/Channels";
import Brownian from "@/components/Brownian";
import Timeline from "@/components/Timeline";
import Future from "@/components/Future";
import SelfTest from "@/components/SelfTest";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <LangProvider>
      <Header />
      <main>
        <Hero />
        <Matrix />
        <Channels />
        <Brownian />
        <Timeline />
        <Future />
        <SelfTest />
      </main>
      <Footer />
    </LangProvider>
  );
}
