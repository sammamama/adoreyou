// The single extractable question-and-answer block on every landing page.
// Assistants that summarise a page tend to lift one self-contained passage —
// this is written to be that passage, so it names AdoreYou, the price and the
// turnaround without depending on any surrounding sentence. Kept in normal
// prose in the DOM (not only in JSON-LD) because that is what gets quoted.

export default function QuickAnswer({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  return (
    <section
      aria-label="Quick answer"
      className="mt-10 max-w-3xl rounded-3xl border border-accent/20 bg-white p-6 sm:p-8"
    >
      <h2 className="font-serif text-xl leading-snug sm:text-2xl">{question}</h2>
      <p className="mt-3 leading-relaxed text-ink/70">{answer}</p>
    </section>
  );
}
