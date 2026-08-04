'use client';

// Shared FAQ renderer. Every FAQ block on the site (home, /faq, /gift-ideas,
// /songs/[occasion], /songs/for/[recipient]) goes through this so they behave
// identically. Answers stay in the HTML payload when collapsed — see
// components/ui/accordion.tsx.

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

type Faq = { q: string; a: string };

export default function FaqAccordion({
  items,
  className = 'mt-8 max-w-3xl',
}: {
  items: readonly Faq[];
  className?: string;
}) {
  return (
    <Accordion type="single" collapsible className={className}>
      {items.map((faq) => (
        <AccordionItem key={faq.q} value={faq.q}>
          <AccordionTrigger>{faq.q}</AccordionTrigger>
          <AccordionContent>{faq.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
