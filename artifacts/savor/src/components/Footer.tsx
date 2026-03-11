import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-card/50 border-t border-border mt-24">
      <div className="container mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <span className="font-display text-3xl tracking-[0.2em] text-primary block mb-6">SAVOR</span>
            <p className="text-muted-foreground max-w-sm leading-relaxed">
              An uncompromising journey into culinary excellence. Experience the intersection of classical technique and modern gastronomy in an atmosphere of refined luxury.
            </p>
          </div>
          
          <div>
            <h4 className="font-display text-xl mb-6 text-foreground">Explore</h4>
            <ul className="space-y-4 flex flex-col">
              <Link href="/menu" className="text-muted-foreground hover:text-primary transition-colors w-fit">The Menu</Link>
              <Link href="/wines" className="text-muted-foreground hover:text-primary transition-colors w-fit">Wine Cellar</Link>
              <Link href="/team" className="text-muted-foreground hover:text-primary transition-colors w-fit">Our Team</Link>
              <Link href="/events" className="text-muted-foreground hover:text-primary transition-colors w-fit">Private Events</Link>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display text-xl mb-6 text-foreground">Visit Us</h4>
            <address className="not-italic text-muted-foreground space-y-2">
              <p>1284 Prestige Avenue</p>
              <p>Metropolis, NY 10001</p>
              <p className="pt-4">T: +1 (212) 555-0199</p>
              <p>E: reservations@savor.com</p>
            </address>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground/60">
          <p>&copy; {new Date().getFullYear()} Savor Fine Dining. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Instagram</a>
            <a href="#" className="hover:text-primary transition-colors">Facebook</a>
            <a href="#" className="hover:text-primary transition-colors">Michelin Guide</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
