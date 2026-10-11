import { Link } from "react-router-dom";
import { Instagram, Youtube, Linkedin, Facebook } from "lucide-react";
import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-cream-200 text-foreground border-t border-border/30">
      {/* Statement Section */}
      <div className="py-20 md:py-32 px-6 md:px-12 text-center">
        <div className="max-w-5xl mx-auto">
          <p className="text-xl md:text-2xl text-muted-foreground font-light tracking-wide mb-1">Move</p>
          <h2 className="text-7xl md:text-9xl lg:text-[11rem] font-black text-foreground leading-[0.8] tracking-tighter uppercase">
            SWEAT
          </h2>
          <p className="text-2xl md:text-3xl text-muted-foreground font-light italic -mt-1 md:-mt-2">& Stretch</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Links */}
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <Link to="/contact" className="text-xs text-muted-foreground hover:text-foreground transition-colors">CONTACT</Link>
            <Link to="/terms" className="text-xs text-muted-foreground hover:text-foreground transition-colors">TERMS & CONDITIONS</Link>
            <Link to="/privacy" className="text-xs text-muted-foreground hover:text-foreground transition-colors">PRIVACY POLICY</Link>
            <Link to="/diversity" className="text-xs text-muted-foreground hover:text-foreground transition-colors">DIVERSITY & INCLUSION COMMITTEE</Link>
            <Link to="/corporate-wellness" className="text-xs text-muted-foreground hover:text-foreground transition-colors">CORPORATE</Link>
          </nav>

          {/* Newsletter */}
          <form onSubmit={handleSubscribe} className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {subscribed ? "Subscribed!" : "SIGN UP FOR NEWSLETTER"}
            </span>
            {!subscribed && (
              <>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-32 px-2 py-1 bg-transparent border-b border-muted-foreground/40 text-xs text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground transition-colors"
                />
                <button type="submit" className="text-xs text-foreground hover:underline">→</button>
              </>
            )}
          </form>

          {/* Social + Language */}
          <div className="flex items-center gap-4">
            <div className="flex gap-3">
              <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-foreground transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" aria-label="YouTube" className="text-muted-foreground hover:text-foreground transition-colors"><Youtube className="w-4 h-4" /></a>
              <a href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-foreground transition-colors"><Linkedin className="w-4 h-4" /></a>
              <a href="#" aria-label="Facebook" className="text-muted-foreground hover:text-foreground transition-colors"><Facebook className="w-4 h-4" /></a>
            </div>
            <div className="flex gap-1 ml-2">
              <button className="px-2 py-0.5 rounded text-xs font-medium border border-foreground text-foreground">EN</button>
              <button className="px-2 py-0.5 rounded text-xs font-medium border border-transparent text-muted-foreground hover:border-muted-foreground/40 transition-colors">ES</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
