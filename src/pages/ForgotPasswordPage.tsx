import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Loader2, MailCheck, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { buildAppUrl } from "@/contexts/AuthContext";
import { toast } from "sonner";
import loginBg from "@/assets/login-bg.jpg";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const sendResetEmail = async (targetEmail: string) => {
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(targetEmail.trim(), {
      redirectTo: buildAppUrl("/reset-password"),
    });
    setLoading(false);

    if (error) {
      toast.error(error.message);
      return false;
    }

    setSent(true);
    toast.success("Password reset link sent — check your inbox.");
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || !email.trim()) return;
    await sendResetEmail(email);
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
            {sent ? (
              <div className="space-y-6">
                <div className="mx-auto w-14 h-14 rounded-full bg-white/70 flex items-center justify-center">
                  <MailCheck className="w-7 h-7 text-terracotta-500" />
                </div>
                <div>
                  <span className="font-serif italic text-4xl md:text-5xl text-foreground">Check your email</span>
                  <h1 className="text-xl md:text-2xl font-bold uppercase tracking-wider text-foreground mt-2">
                    Reset link sent
                  </h1>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  If an account exists for <strong className="text-foreground">{email}</strong>, you will receive an email with a link to choose a new password.
                </p>
                <div className="space-y-3 pt-2">
                  <button
                    type="button"
                    onClick={() => sendResetEmail(email)}
                    disabled={loading}
                    className="w-full border border-foreground text-foreground bg-transparent py-3.5 rounded-lg font-medium uppercase tracking-widest text-sm hover:bg-foreground hover:text-background transition-all duration-300 inline-flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Resend reset email"}
                  </button>
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-widest text-foreground/70 hover:text-foreground transition-colors"
                  >
                    Back to log in <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div>
                  <span className="font-serif italic text-5xl md:text-6xl text-foreground">Reset</span>
                  <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-wider text-foreground mt-2">
                    your password
                  </h1>
                  <p className="text-sm text-muted-foreground mt-3">
                    Enter the email address you used to register and we'll send you a password reset link.
                  </p>
                </div>

                <form id="forgot-password-form" onSubmit={handleSubmit} className="space-y-4 text-left">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="EMAIL ADDRESS"
                    autoComplete="email"
                    className="w-full bg-white/50 backdrop-blur-sm border-0 rounded-lg px-5 py-4 text-sm tracking-wide placeholder:text-muted-foreground/70 placeholder:uppercase placeholder:tracking-widest focus:outline-none focus:ring-2 focus:ring-ring/30 transition-all"
                    required
                  />
                </form>
              </>
            )}
          </div>
        </div>

        {!sent && (
          <div className="px-6 pb-8 w-full max-w-md mx-auto space-y-4">
            <button
              type="submit"
              form="forgot-password-form"
              disabled={loading}
              className="w-full border border-foreground text-foreground bg-transparent py-3.5 rounded-lg font-medium uppercase tracking-widest text-sm hover:bg-foreground hover:text-background transition-all duration-300 inline-flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Send reset link <ArrowRight className="w-4 h-4" /></>}
            </button>
            <p className="text-center text-sm text-muted-foreground">
              Remembered it?{" "}
              <Link to="/login" className="uppercase font-semibold tracking-wider text-foreground hover:underline inline-flex items-center gap-1">
                Log in <ArrowRight className="w-3 h-3" />
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
