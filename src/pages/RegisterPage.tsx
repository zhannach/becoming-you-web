import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, X, Eye, EyeOff, ArrowRight, Loader2, MailCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { buildAppUrl, sanitizeRedirect, useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import loginBg from "@/assets/login-bg.jpg";

const inputClass =
  "w-full bg-white/50 backdrop-blur-sm border-0 rounded-lg px-5 py-4 text-sm tracking-wide placeholder:text-muted-foreground/70 placeholder:uppercase placeholder:tracking-widest focus:outline-none focus:ring-2 focus:ring-ring/30 transition-all";

interface RegisterLocationState {
  from?: string;
}

const RegisterPage = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    practiceType: "",
    phone: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [confirmationEmail, setConfirmationEmail] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { user, loading: authLoading } = useAuth();

  const stateFrom = (location.state as RegisterLocationState | null)?.from;
  const redirectTo = sanitizeRedirect(stateFrom ?? searchParams.get("redirect"), "/account");

  useEffect(() => {
    if (!authLoading && user) {
      navigate(redirectTo, { replace: true });
    }
  }, [authLoading, user, navigate, redirectTo]);

  const update = (key: string, val: string) => setForm((f) => ({ ...f, [key]: val }));

  const callbackUrl = buildAppUrl(`/auth/callback?next=${encodeURIComponent(redirectTo)}`);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || !agreed) return;
    setLoading(true);
    const trimmedEmail = form.email.trim();
    const { data, error } = await supabase.auth.signUp({
      email: trimmedEmail,
      password: form.password,
      options: {
        data: {
          first_name: form.firstName.trim(),
          last_name: form.lastName.trim(),
          practice_type: form.practiceType,
          phone: form.phone.trim(),
        },
        emailRedirectTo: callbackUrl,
      },
    });
    setLoading(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    // Supabase returns an empty identities array when email confirmation is enabled
    // and an account with this email already exists.
    if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      toast.error("An account with this email already exists. Try logging in or resetting your password.");
      return;
    }

    if (data.session) {
      toast.success("Account created — welcome to Becoming You!");
      navigate(redirectTo, { replace: true });
    } else {
      setConfirmationEmail(trimmedEmail);
      toast.success("Check your email to confirm your account!");
    }
  };

  const handleResend = async () => {
    if (!confirmationEmail || resending) return;
    setResending(true);
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: confirmationEmail,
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
        <img src={loginBg} alt="Hands in meditation mudra" className="w-full h-full object-cover" width={960} height={1080} />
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

        <div className="flex-1 flex flex-col items-center justify-center px-6 py-6">
          <div className="w-full max-w-md space-y-6 text-center">
            {confirmationEmail ? (
              <div className="space-y-6">
                <div className="mx-auto w-14 h-14 rounded-full bg-white/70 flex items-center justify-center">
                  <MailCheck className="w-7 h-7 text-terracotta-500" />
                </div>
                <div>
                  <span className="font-serif italic text-4xl md:text-5xl text-foreground">Check your email</span>
                  <h1 className="text-xl md:text-2xl font-bold uppercase tracking-wider text-foreground mt-2">
                    Confirm your account
                  </h1>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We sent a verification link to <strong className="text-foreground">{confirmationEmail}</strong>. Click the link in your email to activate your account and sign in.
                </p>
                <div className="space-y-3 pt-2">
                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={resending}
                    className="w-full border border-foreground text-foreground bg-transparent py-3.5 rounded-lg font-medium uppercase tracking-widest text-sm hover:bg-foreground hover:text-background transition-all duration-300 inline-flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {resending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Resend verification email"}
                  </button>
                  <Link
                    to="/login"
                    state={{ from: redirectTo }}
                    className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-widest text-foreground/70 hover:text-foreground transition-colors"
                  >
                    Go to log in <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div>
                  <span className="font-serif italic text-5xl md:text-6xl text-foreground">Awesome</span>
                  <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-wider text-foreground mt-2">
                    to have you here!
                  </h1>
                </div>

                <form id="register-form" onSubmit={handleSubmit} className="space-y-3 text-left">
                  <input type="text" value={form.firstName} onChange={(e) => update("firstName", e.target.value)} placeholder="FIRST NAME" autoComplete="given-name" className={inputClass} required />
                  <input type="text" value={form.lastName} onChange={(e) => update("lastName", e.target.value)} placeholder="LAST NAME" autoComplete="family-name" className={inputClass} required />
                  <select value={form.practiceType} onChange={(e) => update("practiceType", e.target.value)} className={`${inputClass} appearance-none`} required>
                    <option value="" disabled>PRACTICE TYPE</option>
                    <option>Yoga</option>
                    <option>Pilates</option>
                    <option>Strength</option>
                    <option>Meditation</option>
                    <option>Mixed</option>
                  </select>
                  <input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="PHONE NUMBER" autoComplete="tel" className={inputClass} />
                  <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="EMAIL ADDRESS" autoComplete="email" className={inputClass} required />
                  <div className="relative">
                    <input type={showPassword ? "text" : "password"} value={form.password} onChange={(e) => update("password", e.target.value)} placeholder="PASSWORD (MIN 8 CHARACTERS)" autoComplete="new-password" className={`${inputClass} pr-12`} required minLength={8} />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-colors" aria-label={showPassword ? "Hide password" : "Show password"}>
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  <label className="flex items-center gap-3 cursor-pointer pt-1">
                    <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="w-4 h-4 accent-foreground rounded cursor-pointer" />
                    <span className="text-sm text-muted-foreground">
                      I read and accept the{" "}
                      <Link to="/terms" className="uppercase font-semibold tracking-wider text-foreground underline">Becoming You Terms</Link>
                    </span>
                  </label>
                </form>
              </>
            )}
          </div>
        </div>

        {!confirmationEmail && (
          <div className="px-6 pb-8 w-full max-w-md mx-auto space-y-4">
            <button
              type="submit"
              form="register-form"
              disabled={!agreed || loading}
              className="w-full border border-foreground text-foreground bg-transparent py-3.5 rounded-lg font-medium uppercase tracking-widest text-sm hover:bg-foreground hover:text-background transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Make account <ArrowRight className="w-4 h-4" /></>}
            </button>
            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                to="/login"
                state={{ from: redirectTo }}
                className="uppercase font-semibold tracking-wider text-foreground hover:underline inline-flex items-center gap-1"
              >
                Log in <ArrowRight className="w-3 h-3" />
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RegisterPage;
