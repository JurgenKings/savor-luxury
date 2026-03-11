import { motion } from "framer-motion";
import { Link } from "wouter";
import { PageTransition } from "@/components/PageTransition";
import { Scene3D } from "@/components/Scene3D";

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const textVariant = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function Home() {
  return (
    <PageTransition>
      {/* HERO SECTION */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden -mt-24">
        <Scene3D />
        
        <div className="relative z-10 text-center px-4">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="flex flex-col items-center"
          >
            <motion.span variants={textVariant} className="text-primary tracking-[0.3em] uppercase text-sm mb-6 block">
              Welcome to Savor
            </motion.span>
            <motion.h1 variants={textVariant} className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground leading-tight mb-4">
              Uncompromising <br />
              <span className="italic text-primary">Elegance</span>
            </motion.h1>
            <motion.p variants={textVariant} className="text-muted-foreground max-w-lg mt-6 mb-10 text-lg">
              A sensory journey where classical technique meets modern artistic expression.
            </motion.p>
            <motion.div variants={textVariant}>
              <Link 
                href="/reservations"
                className="px-8 py-4 bg-primary text-primary-foreground font-semibold tracking-widest uppercase text-sm hover:bg-primary/90 transition-colors rounded-sm"
              >
                Book Your Experience
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* PARALLAX EXPERIENCE SECTION */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-4xl md:text-5xl mb-6">The Philosophy</h2>
            <div className="w-12 h-1 bg-primary mb-8" />
            <p className="text-muted-foreground leading-relaxed text-lg mb-6">
              At Savor, we believe that dining is an immersive theatrical experience. Every plate is a canvas, every ingredient is curated with profound respect for its origin.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg mb-8">
              We source exclusively from sustainable purveyors, transforming the finest global provisions into fleeting moments of perfection.
            </p>
            <Link href="/team" className="text-primary hover:text-primary/80 border-b border-primary/30 pb-1 uppercase tracking-widest text-sm transition-colors">
              Meet Our Culinary Team
            </Link>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              {/* restaurant chef plating detail */}
              <img 
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800&q=80" 
                alt="Chef plating a dish" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-card border border-border p-6 hidden md:flex flex-col justify-center shadow-2xl">
              <span className="text-primary font-display text-4xl mb-2">★★★</span>
              <span className="text-sm tracking-widest uppercase text-muted-foreground">Michelin Guide</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CAROUSEL PREVIEW */}
      <section className="py-24 bg-card/30 border-y border-border">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-primary tracking-[0.2em] uppercase text-xs mb-2 block">Tasting Menu</span>
              <h2 className="font-display text-4xl">Featured Creations</h2>
            </div>
            <Link href="/menu" className="hidden md:block text-muted-foreground hover:text-primary transition-colors">
              View Full Menu &rarr;
            </Link>
          </div>
          
          <div className="flex overflow-x-auto gap-8 pb-8 snap-x snap-mandatory hide-scrollbar">
            {[
              { name: "Caviar & Brioche", img: "https://images.unsplash.com/photo-1599596489370-13768fb308ba?w=800&q=80" },
              { name: "Smoked Venison", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80" },
              { name: "Gold Leaf Sphere", img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80" }
            ].map((item, i) => (
              <div key={i} className="min-w-[300px] md:min-w-[400px] snap-center group cursor-pointer">
                <div className="aspect-[4/5] overflow-hidden mb-6 relative">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <span className="text-primary font-display text-2xl italic">Discover</span>
                  </div>
                </div>
                <h3 className="font-display text-2xl group-hover:text-primary transition-colors">{item.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
