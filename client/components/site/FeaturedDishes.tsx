import { motion } from "framer-motion";
import { dishes } from "@/data/menu";

export default function FeaturedDishes() {
  const featured = dishes.filter((d) => d.featured).slice(0, 8);
  return (
    <section id="menu" className="container py-16 md:py-24 bg-muted/50">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">Featured Dishes</h2>
          <p className="mt-2 text-muted-foreground">Curated favorites our guests love.</p>
        </div>
        <a href="/menu" className="text-primary hover:underline">View full menu →</a>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {featured.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.03 }}
            className="group overflow-hidden rounded-xl border bg-card shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <span className="absolute left-2 top-2 rounded-md bg-black/60 px-2 py-1 text-xs text-white">₹{item.price}</span>
            </div>
            <div className="p-4">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
