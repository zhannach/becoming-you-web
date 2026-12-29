import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, X, Eye, EyeOff, ArrowRight, Loader2, MailWarning } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { buildAppUrl, sanitizeRedirect, useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import loginBg from "@/assets/login-bg.jpg";

interface LoginLocationState {
  from?: string;
}

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const [resending, setResending] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { user, loading: authLoading } = useAuth();

  const stateFrom = (location.state as LoginLocationState | null)?.from;
  const redirectTo = sanitizeRedirect(stateFrom ?? searchParams.get("redirect"), "/account");

  useEffect(() => {
    if (!authLoading && user) {
      navigate(redirectTo, { replace: true });
    }
  }, [authLoading, user, navigate, redirectTo]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setNeedsConfirmation(false);
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);

    if (error) {
      if (/email not confirmed/i.test(error.message)) {
        setNeedsConfirmation(true);
      }
      toast.error(error.message);
    } else {
      toast.success("Welcome back!");
      navigate(redirectTo, { replace: true });
    }
  };

  const handleResendVerification = async () => {
    if (resending || !email.trim()) return;
    setResending(true);
    const callbackUrl = buildAppUrl(`/auth/callback?next=${encodeURIComponent(redirectTo)}`);
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: email.trim(),
      options: { emailRedirectTo: callbackUrl },
    });
    setResending(false);

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Verification email resent — check your inbox.");
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:block">
        <img src={loginBg} alt="Hands in meditation pose" className="w-full h-full object-cover" width={960} height={1080} />
      </div>

      <div className="flex flex-col bg-gradient-to-b from-coral-400/30 via-terracotta-100/40 to-cream-100">
        <div className="flex justify-between items-center px-6 py-4">
          <Link to="/" className="p-2 rounded-full hover:bg-white/30 transition-colors" aria-label="Back to home">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </Link>
          <Link to="/" className="text-xl font-bold tracking-wide text-foreground">Becoming You</Link>
          <Link to="/" className="p-2 rounded-full hover:bg-white/30 transition-colors" aria-label="Close">
            <X className="w-5 h-5 text-foreground" />
          </Link>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <div className="w-full max-w-md space-y-8 text-center">
            <div>
              <span className="font-serif italic text-5xl md:text-6xl text-foreground">Welcome</span>
              <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-wider text-foreground mt-2">
                to have you back!
              </h1>
            </div>

            <form id="login-form" onSubmit={handleSubmit} className="space-y-4 text-left">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setNeedsConfirmation(false);
                }}
                placeholder="EMAIL"
                autoComplete="email"
                className="w-full bg-white/50 backdrop-blur-sm border-0 rounded-lg px-5 py-4 text-sm tracking-wide placeholder:text-muted-foreground/70 placeholder:uppercase placeholder:tracking-widest focus:outline-none focus:ring-2 focus:ring-ring/30 transition-all"
                required
              />
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="PASSWORD"
                  autoComplete="current-password"
                  className="w-full bg-white/50 backdrop-blur-sm border-0 rounded-lg px-5 py-4 pr-12 text-sm tracking-wide placeholder:text-muted-foreground/70 placeholder:uppercase placeholder:tracking-widest focus:outline-none focus:ring-2 focus:ring-ring/30 transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <Link
                to="/forgot-password"
                className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-widest text-foreground/70 hover:text-foreground transition-colors"
              >
                Forgot password <ArrowRight className="w-3 h-3" />
              </Link>
            </form>

            {needsConfirmation && (
              <div className="rounded-xl bg-white/80 border border-terracotta-200 p-4 text-left space-y-3">
                <div className="flex items-start gap-2.5 text-sm text-foreground">
                  <MailWarning className="w-4 h-4 text-terracotta-500 mt-0.5 shrink-0" />
                  <p>
                    Your email isn't verified yet. Please click the confirmation link we sent to{" "}
                    <strong>{email}</strong>, or request a fresh one below.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResendVerification}
                  disabled={resending}
                  className="text-xs font-semibold uppercase tracking-widest text-terracotta-600 hover:underline inline-flex items-center gap-1.5 disabled:opacity-50"
                >
                  {resending && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Resend verification email
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="px-6 pb-8 w-full max-w-md mx-auto space-y-4">
          <button
            type="submit"
            form="login-form"
            disabled={loading}
            className="w-full border border-foreground text-foreground bg-transparent py-3.5 rounded-lg font-medium uppercase tracking-widest text-sm hover:bg-foreground hover:text-background transition-all duration-300 inline-flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Log in <ArrowRight className="w-4 h-4" /></>}
          </button>
          <p className="text-center text-sm text-muted-foreground">
            No account <em>yet?</em>{" "}
            <Link
              to="/register"
              state={{ from: redirectTo }}
              className="uppercase font-semibold tracking-wider text-foreground hover:underline inline-flex items-center gap-1"
            >
              Sign up <ArrowRight className="w-3 h-3" />
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
