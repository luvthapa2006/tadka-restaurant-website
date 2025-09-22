import { useMemo, useState } from "react";
import { categories, dishes } from "@/data/menu";

export default function MenuPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const results = useMemo(() => {
    return dishes.filter((d) => {
      const matchQuery = `${d.name} ${d.description}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchCategory = category === "All" ? true : d.category === category;
      return matchQuery && matchCategory;
    });
  }, [query, category]);

  return (
    <div className="container py-16">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h1 className="font-display text-4xl font-bold">Our Menu</h1>
          <p className="mt-2 text-muted-foreground">
            Explore our categories and find your new favorite dish.
          </p>
        </div>
        <div className="flex w-full max-w-md items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dishes..."
            aria-label="Search dishes"
            className="flex-1 rounded-md border bg-background px-3 py-2 text-sm outline-none ring-primary focus:ring-2"
          />
        </div>
      </div>

      <div className="mt-6 overflow-x-auto">
        <div className="inline-flex min-w-full items-center gap-2">
          <button
            onClick={() => setCategory("All")}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              category === "All"
                ? "bg-primary text-primary-foreground border-primary"
                : "hover:bg-muted"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                category === c
                  ? "bg-primary text-primary-foreground border-primary"
                  : "hover:bg-muted"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {results.map((item) => (
          <article
            key={item.id}
            className="group overflow-hidden rounded-xl border bg-card shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute left-2 top-2 rounded-md bg-black/60 px-2 py-1 text-xs text-white">₹{item.price}</span>
            </div>
            <div className="p-4">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
            </div>
          </article>
        ))}
        {results.length === 0 && (
          <p className="col-span-full text-center text-muted-foreground">No dishes match your search.</p>
        )}
      </div>
    </div>
  );
}
