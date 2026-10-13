import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const concerns = [
  {
    id: "leaking",
    question: "Leaking when you sneeze, laugh or lift?",
    explanation: "Bladder leaks are common after birth, but you don’t have to just live with them. Your pelvic floor may need help with strength, relaxation or coordination — not simply more squeezes.",
    tip: "Keep drinking normally and avoid holding your breath when lifting your baby. A pelvic health physiotherapist can help you find the right approach.",
    help: "Speak with your care team if leaking persists, bothers you, or comes with burning or pain. If you cannot pass urine, seek urgent care.",
  },
  {
    id: "constipation",
    question: "Finding it hard to go to the bathroom?",
    explanation: "Constipation can happen after birth, especially with iron supplements, some pain medicines, dehydration or fear of discomfort around stitches.",
    tip: "Try fluids, gradually adding fibre, and gentle walking when comfortable. Rest your feet on a small stool, lean forward and breathe out rather than strain. Ask your pharmacist or care team about a suitable stool softener if needed.",
    help: "Contact your care team if it isn’t improving. Severe abdominal pain, vomiting, or being unable to pass gas needs urgent assessment.",
  },
  {
    id: "diastasis",
    question: "Noticing a gap or doming in your tummy?",
    explanation: "The abdominal muscles separate during pregnancy to make room for your baby. This is called diastasis recti. Recovery is about comfort and function, not just the width of the gap.",
    tip: "Start with comfortable breathing and gradual movement. If a movement causes pain or pronounced doming, ease back and try a gentler version. A physiotherapist can assess how your abdominal wall is working.",
    help: "Get individual advice for persistent doming, pain or difficulty with everyday movement. A painful, firm abdominal bulge, especially with vomiting, needs urgent care.",
  },
  {
    id: "heaviness",
    question: "Feeling heaviness or pressure down below?",
    explanation: "A dragging sensation or vaginal bulge can be a sign that your pelvic organs need more support. It’s worth getting checked rather than pushing through it.",
    tip: "Take breaks, avoid straining on the toilet and reduce activities that increase the pressure. Breathe out during effort and choose comfortable, low-impact movement while you arrange advice.",
    help: "Book an assessment with your care team or a pelvic health physiotherapist, especially if you notice a bulge. Severe pain or difficulty passing urine needs urgent care.",
  },
];

const PostpartumGuide = () => (
  <section aria-labelledby="postpartum-guide-heading" className="bg-secondary px-6 py-16 md:px-12 md:py-24">
    <div className="mx-auto max-w-3xl">
      <p className="mb-4 text-sm font-medium text-primary">Beyond the exercises</p>
      <h2 id="postpartum-guide-heading" className="mb-5 text-3xl font-semibold leading-tight text-foreground md:text-5xl">
        What Nobody Prepares You For
      </h2>
      <p className="mb-10 max-w-xl text-base leading-relaxed text-muted-foreground">
        The things you might not talk about, but deserve support with. Small steps for the days when recovery feels complicated.
      </p>
      <Accordion type="single" collapsible className="border-t border-foreground/15">
        {concerns.map((concern) => (
          <AccordionItem key={concern.id} value={concern.id} className="border-foreground/15">
            <AccordionTrigger className="gap-5 py-6 text-left text-base font-semibold text-foreground hover:no-underline hover:text-primary md:text-lg [&>svg]:h-5 [&>svg]:w-5">
              {concern.question}
            </AccordionTrigger>
            <AccordionContent className="space-y-5 pr-5 pb-6 text-base leading-relaxed text-muted-foreground md:pr-12">
              <p>{concern.explanation}</p>
              <div>
                <h3 className="mb-1 text-sm font-semibold text-foreground">A gentle place to start</h3>
                <p>{concern.tip}</p>
              </div>
              <div>
                <h3 className="mb-1 text-sm font-semibold text-foreground">When to ask for help</h3>
                <p>{concern.help}</p>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
        General information, not a diagnosis or personalised medical advice. Your midwife, doctor or pelvic health physiotherapist can guide your recovery.
      </p>
    </div>
  </section>
);

export default PostpartumGuide;