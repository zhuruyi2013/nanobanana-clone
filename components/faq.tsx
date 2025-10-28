import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What makes Nano Banana different from other AI image editors?",
    answer:
      "Nano Banana uses advanced AI models that excel at consistent character editing and scene preservation. Unlike other tools, we maintain the original image quality while making precise edits based on natural language prompts. Our technology outperforms competitors like Flux Kontext in both speed and accuracy.",
  },
  {
    question: "How does the image upload feature work?",
    answer:
      "Simply drag and drop your image or click to browse. We support all common image formats (JPG, PNG, WebP) up to 50MB. Once uploaded, you can use natural language prompts to describe the changes you want, and our AI will generate the edited version in seconds.",
  },
  {
    question: "Can I edit multiple images at once?",
    answer:
      "Yes! Nano Banana supports batch processing, allowing you to apply consistent edits across multiple images simultaneously. This is perfect for maintaining style consistency across a photo series or processing large volumes of images efficiently.",
  },
  {
    question: "What kind of edits can I make?",
    answer:
      "You can make virtually any edit using natural language: change lighting and atmosphere, add or remove objects, transform styles, enhance details, modify colors, change backgrounds, and much more. If you can describe it, Nano Banana can create it.",
  },
  {
    question: "Is there a free trial available?",
    answer:
      "Yes! We offer a free trial with limited credits so you can experience the power of Nano Banana. No credit card required to start. You can upgrade to a paid plan anytime for unlimited access and advanced features.",
  },
  {
    question: "How fast is the image generation?",
    answer:
      "Most edits are completed in 5-15 seconds, depending on complexity. Our optimized AI pipeline ensures you get professional results quickly, making it perfect for both rapid prototyping and production workflows.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-20 bg-muted/30">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-lg">Everything you need to know about Nano Banana</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-card border rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  <span className="font-semibold">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
