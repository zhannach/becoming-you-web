import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Loader2, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import loginBg from "@/assets/login-bg.jpg";

const ResetPasswordPage = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [ready, setReady] = useState(false);
  const [invalidLink, setInvalidLink] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    const verifyRecoverySession = async () => {
      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");
      const errorDesc = params.get("error_description");

      if (errorDesc) {
        if (active) setInvalidLink(true);
        return;
      }

      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (!active) return;
        if (error) {
          setInvalidLink(true);
          return;
        }
        setReady(true);
        return;
      }

      const { data } = await supabase.auth.getSession();
      if (!active) return;
      if (data.session) {
        setReady(true);
      } else {
        setInvalidLink(true);
      }
    };

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      if (event === "PASSWORD_RECOVERY" || (event === "SIGNED_IN" && session)) {
        setReady(true);
        setInvalidLink(false);
      }
    });

    verifyRecoverySession();

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Your password has been updated.");
    navigate("/account", { replace: true });
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:block">
        <img src={loginBg} alt="Hands in meditation pose" className="w-full h-full object-cover" width={960} height={1080} />
      </div>

      <div className="flex flex-col bg-gradient-to-b from-coral-400/30 via-terracotta-100/40 to-cream-100">
        <div className="flex justify-between items-center px-6 py-4">
          <Link to="/login" className="p-2 rounded-full hover:bg-white/30 transition-colors" aria-label="Back to login">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </Link>
          <Link to="/" className="text-xl font-bold tracking-wide text-foreground">Becoming You</Link>
          <Link to="/" className="p-2 rounded-full hover:bg-white/30 transition-colors" aria-label="Close">
            <X className="w-5 h-5 text-foreground" />
          </Link>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <div className="w-full max-w-md space-y-8 text-center">
            {invalidLink ? (
              <div className="space-y-5">
                <div>
                  <span className="font-serif italic text-4xl md:text-5xl text-foreground">Link expired</span>
                  <h1 className="text-xl md:text-2xl font-bold uppercase tracking-wider text-foreground mt-2">
                    Request a new reset link
                  </h1>
                </div>
                <p className="text-sm text-muted-foreground">
                  This password reset link is invalid or has expired. Request a fresh link to set a new password.
                </p>
                <Link
                  to="/forgot-password"
                  className="w-full border border-foreground text-foreground bg-transparent py-3.5 rounded-lg font-medium uppercase tracking-widest text-sm hover:bg-foreground hover:text-background transition-all duration-300 inline-flex items-center justify-center gap-2"
                >
                  Request new link <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : !ready ? (
              <div className="flex flex-col items-center gap-3 text-muted-foreground">
                <Loader2 className="w-6 h-6 animate-spin" />
                <p className="text-sm">Verifying your reset link…</p>
              </div>
            ) : (
              <>
                <div>
                  <span className="font-serif italic text-5xl md:text-6xl text-foreground">Choose a</span>
                  <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-wider text-foreground mt-2">
                    new password
                  </h1>
                </div>

                <form id="reset-password-form" onSubmit={handleSubmit} className="space-y-4 text-left">
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="NEW PASSWORD (MIN 8 CHARACTERS)"
                      autoComplete="new-password"
                      className="w-full bg-white/50 backdrop-blur-sm border-0 rounded-lg px-5 py-4 pr-12 text-sm tracking-wide placeholder:text-muted-foreground/70 placeholder:uppercase placeholder:tracking-widest focus:outline-none focus:ring-2 focus:ring-ring/30 transition-all"
                      required
                      minLength={8}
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

                  <input
                    type={showPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="CONFIRM NEW PASSWORD"
                    autoComplete="new-password"
                    className="w-full bg-white/50 backdrop-blur-sm border-0 rounded-lg px-5 py-4 text-sm tracking-wide placeholder:text-muted-foreground/70 placeholder:uppercase placeholder:tracking-widest focus:outline-none focus:ring-2 focus:ring-ring/30 transition-all"
                    required
                    minLength={8}
                  />
                </form>
              </>
            )}
          </div>
        </div>

        {ready && !invalidLink && (
          <div className="px-6 pb-8 w-full max-w-md mx-auto">
            <button
              type="submit"
              form="reset-password-form"
              disabled={loading}
              className="w-full border border-foreground text-foreground bg-transparent py-3.5 rounded-lg font-medium uppercase tracking-widest text-sm hover:bg-foreground hover:text-background transition-all duration-300 inline-flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Update password <ArrowRight className="w-4 h-4" /></>}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResetPasswordPage;
