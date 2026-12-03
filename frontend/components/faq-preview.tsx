import Link from "next/link";
import { faq } from "@/lib/content";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export function FaqPreview() {
  return (
    <section id="faq" className="faq-section section-pad" data-reveal>
      <div>
        <p className="eyebrow">Good to know</p>
        <h2>
          How Mizu
          <br />
          handles your data.
        </h2>
        <Button
          variant="link"
          nativeButton={false}
          render={<Link href="/monitor" />}
        >
          Try the live monitor <span aria-hidden="true">↗︎</span>
        </Button>
      </div>
      <Accordion className="faq-list" multiple>
        {faq.map((f) => (
          <AccordionItem key={f.id} value={f.id}>
            <AccordionTrigger>{f.q}</AccordionTrigger>
            <AccordionContent>
              <p>{f.a}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
