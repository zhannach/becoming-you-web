import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

const experts = [
  { initials: "PF", role: "Women's health physiotherapist", focus: "Pelvic floor, diastasis recti, return to exercise", note: "Reviews every exercise for safe progression after both birth types." },
  { initials: "PT", role: "Pelvic floor therapist", focus: "Leaking, heaviness, pelvic pain", note: "Checks that breathing and pelvic floor cues include relaxation, not just squeezing." },
  { initials: "DL", role: "Postpartum doula", focus: "The fourth trimester, rest, feeding comfort", note: "Makes sure routines fit real life with a newborn — short, flexible, kind." },
];

const ExpertsPage = () => (
  <Layout>
    <section className="bg-gradient-to-b from-coral-500/20 via-cream-100 to-cream-50 py-20 md:py-28 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <p className="text-sm uppercase tracking-widest text-terracotta-500 mb-3">Our experts</p>
        <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight mb-4">Guided by women's health specialists</h1>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl">
          Your body has done something extraordinary. The people behind Becoming You help keep every movement safe and gentle.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {experts.map((e) => (
            <div key={e.role} className="bg-white rounded-2xl shadow-sm p-6">
              <div className="w-16 h-16 rounded-full bg-terracotta-100 text-terracotta-500 flex items-center justify-center text-xl font-bold mb-4">{e.initials}</div>
              <h2 className="text-xl font-semibold text-foreground mb-1">{e.role}</h2>
              <p className="text-sm text-terracotta-500 mb-3">{e.focus}</p>
              <p className="text-muted-foreground">{e.note}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground mt-10">
          Are you a postpartum specialist? <Link to="/contact" className="text-terracotta-500 hover:underline">Get in touch</Link>.
        </p>
      </div>
    </section>
  </Layout>
);

export default ExpertsPage;
