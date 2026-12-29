import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { sanitizeRedirect } from "@/contexts/AuthContext";
import { toast } from "sonner";

const AuthCallbackPage = () => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    const completeAuth = async () => {
      const searchParams = new URLSearchParams(window.location.search);
      const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
      const errorDesc = searchParams.get("error_description") ?? hashParams.get("error_description");
      const code = searchParams.get("code");
      const next = sanitizeRedirect(searchParams.get("next"), "/account");

      if (errorDesc) {
        if (active) setErrorMessage(errorDesc);
        return;
      }

      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (!active) return;
        if (error) {
          // If detectSessionInUrl already consumed the PKCE code, a session may already exist.
          const { data: existing } = await supabase.auth.getSession();
          if (!active) return;
          if (!existing.session) {
            setErrorMessage(error.message);
            return;
          }
        }
      } else {
        const { data } = await supabase.auth.getSession();
        if (!active) return;
        if (!data.session) {
          setErrorMessage("Your confirmation link is invalid or has expired.");
          return;
        }
      }

      toast.success("Email confirmed — welcome to Becoming You!");
      navigate(next, { replace: true });
    };

    completeAuth();
    return () => {
      active = false;
    };
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-coral-400/20 via-terracotta-100/30 to-cream-100 px-6">
      <div className="w-full max-w-md bg-white rounded-2xl p-8 shadow-sm text-center space-y-5">
        {errorMessage ? (
          <>
            <h1 className="text-xl font-bold uppercase tracking-wider text-foreground">Confirmation failed</h1>
            <p className="text-sm text-muted-foreground">{errorMessage}</p>
            <div className="pt-2 flex flex-col gap-3">
              <Link
                to="/login"
                className="w-full border border-foreground text-foreground py-3 rounded-lg font-medium uppercase tracking-widest text-xs hover:bg-foreground hover:text-background transition-all inline-flex items-center justify-center gap-2"
              >
                Go to log in <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link to="/register" className="text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground">
                Create a new account
              </Link>
            </div>
          </>
        ) : (
          <div className="py-6 flex flex-col items-center gap-3 text-muted-foreground">
            <Loader2 className="w-6 h-6 animate-spin text-terracotta-500" />
            <p className="text-sm">Confirming your email and signing you in…</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthCallbackPage;
