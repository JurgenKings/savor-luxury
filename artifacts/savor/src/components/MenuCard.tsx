import { motion } from "framer-motion";

interface MenuCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
  delay?: number;
}

export function MenuCard({ name, description, price, image, delay = 0 }: MenuCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-lg bg-card border border-border/50 hover:border-primary/50 transition-colors duration-500"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
      </div>
      
      <div className="absolute bottom-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <div className="flex justify-between items-end mb-2">
          <h3 className="font-display text-2xl text-foreground">{name}</h3>
          <span className="font-display text-xl text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{price}</span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
