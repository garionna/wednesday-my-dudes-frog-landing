import type { FC } from "react";
import { Layout } from "./components/Layout";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { PawsGallery } from "./components/PawsGallery";
import { Testimonials } from "./components/Testimonials";
import { Contacts } from "./components/Contacts";

const App: FC = () => {
  return (
    <Layout>
      <Hero />
      <About />
      <PawsGallery />
      <Testimonials />
      <Contacts />
    </Layout>
  );
};

export default App;


