import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Digital Artist",
    avatar: "SC",
    content:
      "Nano Banana has completely transformed my workflow. The precision and speed are unmatched. I can iterate on ideas in minutes instead of hours.",
  },
  {
    name: "Marcus Rodriguez",
    role: "Content Creator",
    avatar: "MR",
    content:
      "The natural language interface is incredible. I just describe what I want and it delivers. No complex tools or steep learning curve.",
  },
  {
    name: "Emily Watson",
    role: "Marketing Director",
    avatar: "EW",
    content:
      "We use Nano Banana for all our campaign visuals. The consistency across batch edits saves us countless hours and the results are always professional.",
  },
  {
    name: "David Kim",
    role: "Photographer",
    avatar: "DK",
    content:
      "As a professional photographer, I was skeptical at first. But the quality and control Nano Banana offers is genuinely impressive. It's become an essential tool.",
  },
]

export function Testimonials() {
  return (
    <section className="py-20">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Loved by Creators</h2>
          <p className="text-muted-foreground text-lg">
            Join thousands of artists, designers, and creators who trust Nano Banana for their image editing needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <Avatar className="w-12 h-12 bg-primary/10">
                  <AvatarFallback className="text-primary font-semibold">{testimonial.avatar}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="mb-3">
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">"{testimonial.content}"</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
