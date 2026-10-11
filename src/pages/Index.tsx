import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import storyImage from "@/assets/story-section.jpg";
import studioImage from "@/assets/studio-exterior.jpg";

const Index = () => {
  const heroContent = (
    <section className="relative h-[calc(100vh-72px)] flex items-center justify-center overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src="/hero-video.mp4"
      />
      <div className="absolute inset-0 bg-coral-500/25" />
      <div className="relative z-10 text-center px-6">
        <p className="text-[30px] md:text-[44px] font-bold text-white tracking-tight animate-thrive-in">
          Back to You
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
            Return<br />To Yourself
          </h1>
          <div className="flex flex-col items-end text-right">
            <p className="text-lg md:text-xl text-foreground/80 max-w-md leading-relaxed mb-8">
              A day-by-day recovery program for new mothers — starting with breath, then gently rebuilding your pelvic floor and deep core.
            </p>
            <Link
              to="/practitioners"
              className="text-sm font-medium text-foreground tracking-wide hover:underline transition-all duration-200"
            >
              START YOUR JOURNEY →
            </Link>
          </div>
        </div>
      </section>

      {/* Story Section — asymmetric editorial layout */}
      <section className="py-20 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-8 md:gap-6 items-start">
          {/* Small moody image on left */}
          <div className="md:col-span-3">
            <img
              src={storyImage}
              alt="Community of diverse people in mindful movement practice"
              className="w-full aspect-[3/4] object-cover rounded-sm shadow-lg brightness-[0.7]"
              loading="lazy"
              width={600}
              height={800}
            />
          </div>
          {/* Large script heading + text on right */}
          <div className="md:col-span-9 flex flex-col items-end text-right">
            <h2 className="font-serif text-[5rem] md:text-[8rem] lg:text-[10rem] italic text-foreground leading-[0.8] -mt-2 md:-mt-4 mb-8">
              Our Story
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-md leading-relaxed mb-4">
              We empower our community to feel strong, centered, and alive. Every day. Every practice.
            </p>
            <Link
              to="/new-members"
              className="text-sm font-medium text-foreground tracking-wide hover:underline transition-all duration-200"
            >
              READ OUR STORY →
            </Link>
          </div>
        </div>
      </section>

      {/* Studios Section — full-bleed background image */}
      <section className="relative min-h-[70vh] flex flex-col justify-end overflow-hidden">
        <img
          src={studioImage}
          alt="Modern wellness studio exterior with natural wood accents"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-foreground/30" />
        <div className="relative z-10 px-6 md:px-12 pb-10 md:pb-16 max-w-7xl w-full">
          <p className="font-serif text-4xl md:text-6xl italic text-white leading-[0.9] mb-2">
            Always
          </p>
          <p className="text-lg md:text-2xl text-white/80 font-light mb-6">
            Ready to welcome you
          </p>
          <Link
            to="/studios"
            className="text-sm font-medium text-white/90 tracking-wide hover:underline transition-all duration-200"
          >
            DISCOVER OUR STUDIOS →
          </Link>
        </div>
      </section>

    </Layout>
  );
};

export default Index;
