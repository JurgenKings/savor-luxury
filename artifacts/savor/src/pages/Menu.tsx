import { useState } from "react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/PageTransition";
import { MenuCard } from "@/components/MenuCard";
import { MOCK_MENU } from "@/data/mock";

const categories = ["All", "Appetizers", "Mains", "Desserts"];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredMenu = activeCategory === "All" 
    ? MOCK_MENU 
    : MOCK_MENU.filter(item => item.category === activeCategory);

  return (
    <PageTransition>
      <div className="container mx-auto px-6 md:px-12 py-24">
        <div className="text-center mb-20">
          <h1 className="font-display text-5xl md:text-6xl mb-6">The Tasting Menu</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A symphony of flavors meticulously crafted for the discerning palate. Our menu evolves with the seasons, ensuring only the most exceptional ingredients grace your plate.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Sticky Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="sticky top-32 flex flex-col gap-4">
              <h3 className="font-display text-xl text-foreground mb-4 border-b border-border pb-4">Categories</h3>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-left text-lg tracking-wide transition-all duration-300 ${
                    activeCategory === cat 
                      ? "text-primary translate-x-2" 
                      : "text-muted-foreground hover:text-foreground hover:translate-x-1"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </aside>

          {/* Menu Grid */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredMenu.map((item, i) => (
              <MenuCard 
                key={item.id}
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
                delay={i * 0.1}
              />
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
