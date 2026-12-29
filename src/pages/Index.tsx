import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PostpartumGuide from "@/components/PostpartumGuide";
import storyImage from "@/assets/story-section.jpg";

const Index = () => {
  const heroContent = (
    <section className="relative h-[calc(100vh-72px)] flex items-center justify-center overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src={`${import.meta.env.BASE_URL}hero-video.mp4`}
      />
      <div className="absolute inset-0 bg-coral-500/25" />
      <div className="relative z-10 text-center px-6">
        <p className="text-[30px] md:text-[44px] font-bold text-white tracking-tight animate-thrive-in">
          Becoming You
        </p>
        <p className="mt-3 text-base md:text-lg text-white/90 font-light">
          Gentle postpartum recovery, one breath at a time
        </p>
      </div>
    </section>
  );

  return (
    <Layout heroSlot={heroContent}>

      {/* Transform + Description Section */}
      <section className="bg-gradient-to-b from-coral-500/25 via-cream-100 to-cream-50 py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[4rem] md:text-[8rem] lg:text-[10rem] font-black text-foreground leading-[0.85] tracking-tighter uppercase mb-12">
            Becoming<br />Yourself
          </h1>
          <div className="flex flex-col items-end text-right">
            <p className="text-lg md:text-xl text-foreground/80 max-w-md leading-relaxed mb-8">
              A day-by-day recovery program for new mothers — starting with breath, then gently rebuilding your pelvic floor and deep core.
            </p>
            <Link
              to="/journey"
              className="text-sm font-medium text-foreground tracking-wide hover:underline transition-all duration-200"
            >
              START YOUR JOURNEY →
            </Link>
          </div>
        </div>
      </section>

      {/* Method Section */}
      <section className="py-20 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-8 md:gap-6 items-start">
          <div className="md:col-span-3">
            <img
              src={storyImage}
              alt="Mother practising gentle breathing"
              className="w-full aspect-[3/4] object-cover rounded-sm shadow-lg brightness-[0.85]"
              loading="lazy"
              width={600}
              height={800}
            />
          </div>
          <div className="md:col-span-9 flex flex-col items-end text-right">
            <h2 className="font-serif text-[4rem] md:text-[7rem] lg:text-[8.5rem] italic text-foreground leading-[0.85] -mt-2 md:-mt-4 mb-8">
              Breath First
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-md leading-relaxed mb-4">
              Jumping into crunches too soon can strain a healing body. We start with 360° breathing and gentle pelvic floor reconnection — safe after a vaginal birth or a C-section.
            </p>
            <Link
              to="/journey"
              className="text-sm font-medium text-foreground tracking-wide hover:underline transition-all duration-200"
            >
              FIND YOUR STARTING POINT →
            </Link>
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-cream-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl md:text-6xl italic text-foreground mb-12">
            Your recovery, in four phases
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { n: "01", t: "Rest & Breathe", d: "Days 0–14", b: "360° breathing, calming the nervous system, gentle circulation." },
              { n: "02", t: "Reconnect", d: "Weeks 3–6", b: "Waking up the deep core and pelvic floor, posture support." },
              { n: "03", t: "Rebuild", d: "Weeks 6–12", b: "Glutes, deep core integration, safe everyday movement." },
              { n: "04", t: "Strengthen", d: "Week 12+", b: "Core stability, endurance, a safe return to more intense exercise." },
            ].map((p) => (
              <div key={p.n} className="border-t border-foreground/20 pt-6">
                <p className="text-sm text-muted-foreground mb-2">{p.n} · {p.d}</p>
                <h3 className="text-2xl font-bold text-foreground mb-3">{p.t}</h3>
                <p className="text-muted-foreground leading-relaxed">{p.b}</p>
              </div>
            ))}
          </div>
          <Link
            to="/journey"
            className="inline-block mt-12 text-sm font-medium text-foreground tracking-wide hover:underline"
          >
            FIND YOUR PHASE →
          </Link>
        </div>
      </section>

      <PostpartumGuide />
    </Layout>
  );
};

export default Index;
