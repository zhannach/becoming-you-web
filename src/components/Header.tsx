import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LogOut, Menu, User, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const navLinks = [
  { label: "GUIDES", path: "/guides" },
  { label: "TRACKER", path: "/tracker" },
  { label: "BEYOND RECOVERY", path: "/beyond-recovery" },
  { label: "PRICING", path: "/join" },
  { label: "FAQ", path: "/faq" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, loading, signOut } = useAuth();

  const firstName = (user?.user_metadata?.first_name as string | undefined)?.trim();
  const accountLabel = firstName || "Account";

  const handleSignOut = async () => {
    setMenuOpen(false);
    await signOut();
    navigate("/");
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/90 shadow-sm animate-slide-down">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <Link to="/" className="text-xl md:text-2xl font-bold text-foreground tracking-tight">
          Becoming You
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                location.pathname === link.path
                  ? "text-terracotta-500 border-b-2 border-terracotta-500"
                  : "text-foreground hover:text-terracotta-500"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {!loading && user ? (
            <>
              <Link
                to="/account"
                className="hidden md:flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-terracotta-500 transition-colors"
              >
                <User className="w-4 h-4" />
                {accountLabel}
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="hidden md:inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : !loading ? (
            <>
              <Link
                to="/login"
                className="hidden md:inline-flex text-sm font-medium text-foreground hover:text-terracotta-500 transition-colors"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="hidden md:inline-flex border border-foreground/20 text-foreground px-4 py-1.5 rounded-full text-sm font-medium hover:border-terracotta-500 hover:text-terracotta-500 transition-colors"
              >
                Sign up
              </Link>
            </>
          ) : null}

          <Link
            to="/journey"
            className="hidden md:inline-flex bg-terracotta-500 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-terracotta-600 transition-all duration-300"
          >
            Start your journey
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-full hover:bg-terracotta-100 transition-colors"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-border px-6 py-6 space-y-4 animate-fade-in">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-medium text-foreground hover:text-terracotta-500 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-border space-y-3">
            {user ? (
              <>
                <Link
                  to="/account"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 text-sm font-medium text-foreground"
                >
                  <User className="w-4 h-4" />
                  {accountLabel}
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  <LogOut className="w-4 h-4" />
                  Log out
                </button>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-foreground hover:text-terracotta-500"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-terracotta-500 hover:underline"
                >
                  Sign up
                </Link>
              </div>
            )}
            <Link
              to="/journey"
              onClick={() => setMenuOpen(false)}
              className="block w-full bg-terracotta-500 text-white px-6 py-3 rounded-full text-sm font-medium text-center hover:bg-terracotta-600 transition-all"
            >
              Start your journey
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
