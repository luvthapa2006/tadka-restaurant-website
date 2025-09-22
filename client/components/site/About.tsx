import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="container py-16 md:py-24">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="font-display text-3xl md:text-4xl font-bold">Our Story</h2>
          <p className="mt-4 text-muted-foreground">
            At Clement, we celebrate the timeless art of Indian cooking. From fragrant spices to slow-cooked curries,
            every dish is a tribute to tradition with a modern twist.
          </p>
          <ul className="mt-6 grid gap-3 text-sm">
            <li className="flex items-start gap-2"><span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-primary" />Farm-fresh ingredients</li>
            <li className="flex items-start gap-2"><span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-primary" />Authentic recipes and modern techniques</li>
            <li className="flex items-start gap-2"><span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-primary" />Warm hospitality and a stylish ambience</li>
          </ul>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
          <div className="grid grid-cols-3 grid-rows-2 gap-3">
            <img src="https://i.ibb.co/gFbM7jgs/chef-ind.png" alt="Chef preparing Indian dish" className="col-span-2 row-span-2 h-66 w-full rounded-lg object-cover" />
            <img src="https://i.ibb.co/203kywvW/Gemini-Generated-Image-akx1g5akx1g5akx1.png" alt="Spices and ingredients" className="h-33 w-full rounded-lg object-cover" />
            <img src="https://i.ibb.co/zHPMttX6/Gemini-Generated-Image-gduiu4gduiu4gdui.png" alt="Restaurant interior" className="h-33 w-full rounded-lg object-cover" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
