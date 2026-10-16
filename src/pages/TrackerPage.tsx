import Layout from "@/components/Layout";
import BmiTracker from "@/components/BmiTracker";

const TrackerPage = () => (
  <Layout>
    <section className="bg-gradient-to-b from-coral-500/20 via-cream-100 to-cream-50 py-20 md:py-28 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <p className="text-sm uppercase tracking-widest text-terracotta-500 mb-3">Your progress</p>
        <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight mb-4">Track your body, at your own pace</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Log your weight, see how far you have come, and get a little encouragement along the way.
        </p>
      </div>
    </section>

    <section className="px-6 md:px-12 py-16 md:py-20 bg-cream-50">
      <div className="max-w-5xl mx-auto">
        <BmiTracker />
      </div>
    </section>
  </Layout>
);

export default TrackerPage;
