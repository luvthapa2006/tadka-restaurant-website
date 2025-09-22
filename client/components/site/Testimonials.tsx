import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const testimonials = [
  {
    name: "Aarav",
    quote:
      "Absolutely loved the flavors at Clement. The butter chicken was rich and the naan was perfectly fluffy!",
  },
  {
    name: "Maya",
    quote:
      "A stylish space with authentic taste. The paneer tikka and mango lassi were my favorites!",
  },
  {
    name: "Rahul",
    quote:
      "Top-notch service and amazing food. Definitely coming back for the biryani!",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="testimonials" className="container py-16 md:py-24">
      <div className="text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold">Guests Say</h2>
        <p className="mt-2 text-muted-foreground">What our customers love about us</p>
      </div>
      <div className="relative mx-auto mt-8 max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl border bg-card/80 p-8 text-center shadow-sm"
          >
            <p className="text-lg md:text-xl leading-relaxed">“{testimonials[index].quote}”</p>
            <footer className="mt-4 text-sm text-muted-foreground">— {testimonials[index].name}</footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>
    </section>
  );
}
