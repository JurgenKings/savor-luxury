import { motion } from "framer-motion";
import { PageTransition } from "@/components/PageTransition";
import { MOCK_TEAM } from "@/data/mock";

export default function Team() {
  return (
    <PageTransition>
      <div className="container mx-auto px-6 md:px-12 py-24">
        <div className="max-w-3xl mb-24">
          <h1 className="font-display text-5xl md:text-6xl mb-6">The Artisans</h1>
          <div className="w-16 h-1 bg-primary mb-8" />
          <p className="text-muted-foreground text-lg leading-relaxed">
            Behind every extraordinary dining experience is a team of devoted craftsmen. Meet the visionaries who translate raw ingredients into poetry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {MOCK_TEAM.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-6">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <p className="text-foreground italic leading-relaxed transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    "{member.bio}"
                  </p>
                </div>
              </div>
              <h3 className="font-display text-3xl mb-2">{member.name}</h3>
              <span className="text-primary tracking-widest uppercase text-xs">{member.role}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
