import { useState } from "react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/PageTransition";
import { Link } from "wouter";

export default function Events() {
  const [guests, setGuests] = useState<number>(12);
  const [tier, setTier] = useState<"standard" | "premium" | "luxury">("premium");

  const basePricePerGuest = 150;
  const tierModifiers = { standard: 0, premium: 85, luxury: 195 };
  
  const estimatedTotal = guests * (basePricePerGuest + tierModifiers[tier]);

  return (
    <PageTransition>
      <div className="container mx-auto px-6 md:px-12 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <h1 className="font-display text-5xl md:text-6xl mb-6">Private Dining</h1>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Elevate your special occasions in our exclusive private dining rooms. Perfect for intimate celebrations, corporate gatherings, and rehearsal dinners.
            </p>
            
            <div className="space-y-12">
              <div>
                <h3 className="font-display text-2xl mb-3 text-primary">The Wine Cave</h3>
                <p className="text-muted-foreground">Surrounded by our rarest vintages, this intimate space accommodates up to 12 guests. Includes a dedicated sommelier.</p>
              </div>
              <div>
                <h3 className="font-display text-2xl mb-3 text-primary">The Atrium</h3>
                <p className="text-muted-foreground">A breathtaking glass-enclosed space with panoramic city views. Accommodates up to 45 guests for seated dinners.</p>
              </div>
            </div>
          </div>

          {/* Calculator Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border p-8 md:p-12 rounded-xl shadow-2xl h-fit sticky top-32"
          >
            <h3 className="font-display text-3xl mb-8 border-b border-border pb-6">Event Estimator</h3>
            
            <div className="space-y-8">
              <div>
                <label className="block text-sm uppercase tracking-widest text-muted-foreground mb-4">
                  Number of Guests: {guests}
                </label>
                <input 
                  type="range" 
                  min="8" 
                  max="45" 
                  value={guests} 
                  onChange={(e) => setGuests(parseInt(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  <span>8 min</span>
                  <span>45 max</span>
                </div>
              </div>

              <div>
                <label className="block text-sm uppercase tracking-widest text-muted-foreground mb-4">
                  Experience Tier
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { id: "standard", label: "Classic", desc: "4 Courses" },
                    { id: "premium", label: "Signature", desc: "6 Courses + Pairing" },
                    { id: "luxury", label: "Opulence", desc: "9 Courses + Rare Pairing" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTier(t.id as any)}
                      className={`p-4 rounded-lg border text-left transition-all ${
                        tier === t.id 
                          ? "border-primary bg-primary/10 text-primary" 
                          : "border-border text-muted-foreground hover:border-primary/50"
                      }`}
                    >
                      <div className="font-display text-lg mb-1">{t.label}</div>
                      <div className="text-xs opacity-80">{t.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-border flex justify-between items-end">
                <div>
                  <div className="text-sm uppercase tracking-widest text-muted-foreground mb-1">Estimated Total</div>
                  <div className="font-display text-4xl text-primary">${estimatedTotal.toLocaleString()}</div>
                </div>
                <Link 
                  href="/reservations"
                  className="px-6 py-3 bg-primary text-primary-foreground font-semibold uppercase tracking-wider text-sm hover:bg-primary/90 transition-colors rounded-sm"
                >
                  Inquire Now
                </Link>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </PageTransition>
  );
}
