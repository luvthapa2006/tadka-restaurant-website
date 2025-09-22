import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import FeaturedDishes from "@/components/site/FeaturedDishes";
import Testimonials from "@/components/site/Testimonials";

export default function Index() {
  return (
    <div>
      <Hero />
      <About />
      <FeaturedDishes />
      <Testimonials />
    </div>
  );
}
