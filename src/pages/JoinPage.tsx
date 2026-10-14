import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import Layout from "@/components/Layout";

const plans = [
  {
    name: "Free start",
    price: "€0",
    period: "forever",
    features: ["2-minute body questionnaire", "Your postpartum day and recovery phase", "Today's first practice with video", "Postpartum guides"],
    cta: "Start for free",
    highlight: false,
  },
  {
    name: "Full program",
    price: "€9.99",
    period: "per month",
    features: ["Full day-by-day video program", "Adapted for natural birth or C-section", "Beyond Recovery library by muscle group", "Movement tracker", "Cancel anytime"],
    cta: "Start your journey",
    highlight: true,
  },
];

const JoinPage = () => (
  <Layout>
    <section className="bg-gradient-to-b from-coral-500/20 via-cream-100 to-cream-50 py-20 md:py-28 px-6 md:px-12">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-sm uppercase tracking-widest text-terracotta-500 mb-3">Join Becoming You</p>
        <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight mb-4">Simple, honest pricing</h1>
        <p className="text-lg text-muted-foreground mb-12">Start free. Upgrade when you're ready for the full journey.</p>
        <div className="grid md:grid-cols-2 gap-6 text-left">
          {plans.map((p) => (
            <div key={p.name} className={`rounded-2xl p-8 shadow-sm ${p.highlight ? "bg-terracotta-500 text-white" : "bg-white"}`}>
              <h2 className="text-xl font-semibold mb-2">{p.name}</h2>
              <p className="text-4xl font-bold">{p.price} <span className="text-base font-normal opacity-80">{p.period}</span></p>
              <ul className="space-y-2 my-6">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2"><Check className="w-5 h-5 shrink-0" />{f}</li>
                ))}
              </ul>
              <Link
                to="/journey"
                className={`block text-center rounded-full py-3 font-medium ${p.highlight ? "bg-white text-terracotta-500" : "bg-terracotta-500 text-white"}`}
              >
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default JoinPage;
