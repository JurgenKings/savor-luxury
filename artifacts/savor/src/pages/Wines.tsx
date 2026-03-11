import { useState } from "react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/PageTransition";
import { MOCK_WINES } from "@/data/mock";

const types = ["All", "Red", "White", "Sparkling"];

export default function Wines() {
  const [filter, setFilter] = useState("All");

  const filteredWines = filter === "All" 
    ? MOCK_WINES 
    : MOCK_WINES.filter(w => w.type === filter);

  return (
    <PageTransition>
      <div className="container mx-auto px-6 md:px-12 py-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h1 className="font-display text-5xl md:text-6xl mb-6">The Cellar</h1>
            <p className="text-muted-foreground text-lg">
              Our award-winning cellar houses over 2,000 carefully curated vintages, designed to perfectly complement your culinary journey.
            </p>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-2 w-full md:w-auto">
            {types.map(t => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-6 py-2 rounded-full border transition-all duration-300 whitespace-nowrap ${
                  filter === t 
                    ? "border-primary bg-primary/10 text-primary" 
                    : "border-border text-muted-foreground hover:border-primary/50"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 md:p-12 shadow-2xl">
          <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-border text-muted-foreground uppercase tracking-widest text-xs font-semibold">
            <div className="col-span-4">Vintage</div>
            <div className="col-span-3">Region</div>
            <div className="col-span-4">Tasting Notes</div>
            <div className="col-span-1 text-right">Price</div>
          </div>
          
          <div className="divide-y divide-border/50">
            {filteredWines.map((wine, i) => (
              <motion.div 
                key={wine.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6 md:py-8 items-center group hover:bg-white/[0.02] px-4 -mx-4 rounded-lg transition-colors cursor-pointer"
              >
                <div className="col-span-1 md:col-span-4">
                  <span className="inline-block px-2 py-1 bg-border rounded text-[10px] uppercase tracking-wider text-muted-foreground mb-2 md:hidden">{wine.type}</span>
                  <h3 className="font-display text-xl text-foreground group-hover:text-primary transition-colors">{wine.name}</h3>
                </div>
                <div className="col-span-1 md:col-span-3 text-muted-foreground">
                  {wine.region}
                </div>
                <div className="col-span-1 md:col-span-4 text-sm text-muted-foreground/80 italic">
                  {wine.notes}
                </div>
                <div className="col-span-1 text-left md:text-right font-display text-lg text-primary">
                  {wine.price}
                </div>
              </motion.div>
            ))}
          </div>
          
          {filteredWines.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              No wines found for this category.
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
