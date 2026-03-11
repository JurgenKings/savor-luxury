import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/PageTransition";
import { useCreateReservation, type ReservationData } from "@/hooks/use-reservations";
import { Loader2, CheckCircle2 } from "lucide-react";

const TIME_SLOTS = ["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"];

export default function Reservations() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<ReservationData>>({ guests: 2 });
  const [error, setError] = useState("");
  
  const { mutate, isPending, isSuccess, data } = useCreateReservation();

  const handleNext = () => {
    setError("");
    if (step === 1 && !formData.date) return setError("Please select a date.");
    if (step === 2 && !formData.time) return setError("Please select a time.");
    if (step === 3 && (!formData.name || !formData.email || !formData.phone)) return setError("Please fill all required fields.");
    
    setStep(s => s + 1);
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.date || !formData.time) return;
    mutate(formData as ReservationData);
  };

  const slideVariants = {
    enter: { x: 50, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -50, opacity: 0 }
  };

  if (isSuccess) {
    return (
      <PageTransition>
        <div className="container mx-auto px-6 py-32 flex flex-col items-center justify-center min-h-[60vh] text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-primary mb-6">
            <CheckCircle2 size={80} strokeWidth={1} />
          </motion.div>
          <h1 className="font-display text-4xl mb-4">Reservation Confirmed</h1>
          <p className="text-muted-foreground text-lg mb-2">Thank you, {formData.name}. We look forward to serving you.</p>
          <p className="text-muted-foreground mb-8">Confirmation Reference: <span className="text-primary font-mono">{data?.id}</span></p>
          <button onClick={() => window.location.href = '/'} className="text-primary hover:underline uppercase tracking-widest text-sm">Return Home</button>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="container mx-auto px-6 md:px-12 py-24 max-w-3xl">
        <div className="text-center mb-16">
          <h1 className="font-display text-5xl mb-4">Book Your Table</h1>
          <div className="flex justify-center gap-2 items-center">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center">
                <div className={`w-3 h-3 rounded-full transition-colors ${step >= i ? 'bg-primary' : 'bg-border'}`} />
                {i < 3 && <div className={`w-12 h-[1px] ${step > i ? 'bg-primary' : 'bg-border'}`} />}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border p-8 md:p-12 rounded-xl shadow-2xl relative overflow-hidden min-h-[400px]">
          <AnimatePresence mode="wait">
            {/* STEP 1 */}
            {step === 1 && (
              <motion.div key="step1" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }} className="absolute inset-0 p-8 md:p-12">
                <h3 className="font-display text-2xl mb-8">Select Date & Party Size</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm uppercase tracking-widest text-muted-foreground mb-3">Party Size</label>
                    <div className="flex items-center gap-4 border border-border p-2 rounded-lg w-fit">
                      <button onClick={() => setFormData({...formData, guests: Math.max(1, (formData.guests||2)-1)})} className="w-10 h-10 hover:bg-white/5 rounded-md">-</button>
                      <span className="w-8 text-center font-display text-xl">{formData.guests}</span>
                      <button onClick={() => setFormData({...formData, guests: Math.min(10, (formData.guests||2)+1)})} className="w-10 h-10 hover:bg-white/5 rounded-md">+</button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm uppercase tracking-widest text-muted-foreground mb-3">Date</label>
                    <input 
                      type="date" 
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.date || ''}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      className="w-full bg-background border border-border p-4 rounded-lg focus:outline-none focus:border-primary text-foreground [color-scheme:dark]"
                    />
                  </div>
                </div>

                {error && <p className="text-destructive text-sm mt-4">{error}</p>}
                
                <div className="absolute bottom-8 right-12">
                  <button onClick={handleNext} className="px-8 py-3 bg-primary text-primary-foreground font-semibold uppercase tracking-wider text-sm rounded-sm hover:bg-primary/90">Next</button>
                </div>
              </motion.div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <motion.div key="step2" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }} className="absolute inset-0 p-8 md:p-12">
                <h3 className="font-display text-2xl mb-8">Select Time</h3>
                
                <div className="grid grid-cols-3 gap-4">
                  {TIME_SLOTS.map(time => (
                    <button
                      key={time}
                      onClick={() => setFormData({...formData, time})}
                      className={`py-3 rounded-lg border transition-all ${
                        formData.time === time 
                          ? "border-primary bg-primary/20 text-primary scale-105" 
                          : "border-border text-muted-foreground hover:border-primary/50"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>

                {error && <p className="text-destructive text-sm mt-4">{error}</p>}
                
                <div className="absolute bottom-8 right-12 flex gap-4">
                  <button onClick={() => setStep(1)} className="px-8 py-3 border border-border text-foreground font-semibold uppercase tracking-wider text-sm rounded-sm hover:border-primary/50">Back</button>
                  <button onClick={handleNext} className="px-8 py-3 bg-primary text-primary-foreground font-semibold uppercase tracking-wider text-sm rounded-sm hover:bg-primary/90">Next</button>
                </div>
              </motion.div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <motion.div key="step3" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }} className="absolute inset-0 p-8 md:p-12 overflow-y-auto">
                <h3 className="font-display text-2xl mb-6">Your Details</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Full Name</label>
                    <input 
                      type="text" 
                      value={formData.name || ''}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-background border border-border p-3 rounded-lg focus:outline-none focus:border-primary text-foreground"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Email</label>
                      <input 
                        type="email" 
                        value={formData.email || ''}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-background border border-border p-3 rounded-lg focus:outline-none focus:border-primary text-foreground"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Phone</label>
                      <input 
                        type="tel" 
                        value={formData.phone || ''}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full bg-background border border-border p-3 rounded-lg focus:outline-none focus:border-primary text-foreground"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Special Requests (Optional)</label>
                    <textarea 
                      value={formData.requests || ''}
                      onChange={(e) => setFormData({...formData, requests: e.target.value})}
                      className="w-full bg-background border border-border p-3 rounded-lg focus:outline-none focus:border-primary text-foreground h-20 resize-none"
                    />
                  </div>
                </div>

                {error && <p className="text-destructive text-sm mt-4">{error}</p>}
                
                <div className="mt-8 flex justify-end gap-4">
                  <button onClick={() => setStep(2)} disabled={isPending} className="px-8 py-3 border border-border text-foreground font-semibold uppercase tracking-wider text-sm rounded-sm hover:border-primary/50 disabled:opacity-50">Back</button>
                  <button 
                    onClick={handleSubmit} 
                    disabled={isPending}
                    className="px-8 py-3 bg-primary text-primary-foreground font-semibold uppercase tracking-wider text-sm rounded-sm hover:bg-primary/90 flex items-center gap-2 disabled:opacity-50"
                  >
                    {isPending ? <Loader2 className="animate-spin" size={18} /> : null}
                    Confirm
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  );
}
