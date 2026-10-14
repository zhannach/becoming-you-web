import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const guides = [
  {
    tag: "Core",
    title: "Understanding diastasis recti",
    read: "4 min read",
    summary: "That gap or 'doming' along your belly is common after pregnancy. Healing is about tension, not just closing the gap.",
    points: [
      "Roll onto your side to get out of bed instead of sitting straight up.",
      "Start with 360° breathing and a gentle exhale-and-hug of the lower belly.",
      "If you see doming during an exercise, make it easier.",
    ],
    help: "If the gap feels wide or deep after 8 weeks, see a pelvic health physio.",
  },
  {
    tag: "Pelvic floor",
    title: "Stopping sneeze leaks",
    read: "3 min read",
    summary: "Leaking when you cough, sneeze or laugh is common — but it isn't something you just have to accept.",
    points: [
      "Practise 'the knack': gently lift your pelvic floor just before you sneeze.",
      "Relax fully between lifts — letting go matters as much as squeezing.",
      "Breathe out during effort, like lifting your baby.",
    ],
    help: "Leaking that doesn't improve after 3 months deserves a physio check.",
  },
  {
    tag: "Digestion",
    title: "Postpartum bowel recovery",
    read: "3 min read",
    summary: "The first bowel movement after birth can feel scary, especially with stitches. A few habits make it much easier.",
    points: [
      "Put your feet on a small stool so your knees are above your hips.",
      "Breathe out softly ('blow before you go') instead of holding your breath and pushing.",
      "Drink water often and add fibre — fruit, oats, vegetables.",
    ],
    help: "Severe pain, bleeding, or no bowel movement for several days — call your doctor.",
  },
  {
    tag: "Posture",
    title: "Baby-wearing and feeding posture",
    read: "4 min read",
    summary: "Hours of holding, feeding and carrying pull your shoulders forward and strain your neck and back.",
    points: [
      "Bring your baby up to you with a pillow, rather than leaning down.",
      "Wear carriers high and snug — you should be able to kiss your baby's head.",
      "Every feed, roll your shoulders back and take three slow breaths.",
    ],
    help: "Numbness or tingling in the arms or hands should be checked by a professional.",
  },
];

const GuidesPage = () => (
  <Layout>
    <section className="bg-gradient-to-b from-coral-500/20 via-cream-100 to-cream-50 py-20 md:py-28 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <p className="text-sm uppercase tracking-widest text-terracotta-500 mb-3">Postpartum guides</p>
        <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight mb-4">
          Answers for the questions you google at 2 AM
        </h1>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl">
          Short, kind guides on the things nobody prepares you for. General information only — not medical advice.
        </p>

        <Accordion type="single" collapsible className="space-y-4">
          {guides.map((g, i) => (
            <AccordionItem key={g.title} value={`g-${i}`} className="bg-white rounded-2xl shadow-sm border-none px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <div>
                  <span className="text-xs uppercase tracking-wide text-terracotta-500">{g.tag} · {g.read}</span>
                  <p className="text-xl font-semibold text-foreground mt-1">{g.title}</p>
                  <p className="text-sm text-muted-foreground font-normal mt-1">{g.summary}</p>
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-4">
                <div>
                  <p className="font-medium text-foreground mb-2">A gentle place to start</p>
                  <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                    {g.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
                <p className="text-sm text-muted-foreground"><span className="font-medium text-foreground">When to ask for help: </span>{g.help}</p>
                <Link to="/journey" className="inline-block text-terracotta-500 font-medium hover:underline">
                  Start your tailored routine →
                </Link>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  </Layout>
);

export default GuidesPage;
