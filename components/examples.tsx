import { Card } from "@/components/ui/card"

const examples = [
  {
    title: "Portrait Enhancement",
    before: "/portrait-photo-before.jpg",
    after: "/enhanced-portrait-with-professional-lighting.jpg",
    prompt: "Professional studio lighting, enhanced details",
  },
  {
    title: "Scene Transformation",
    before: "/daytime-city-street.jpg",
    after: "/same-street-at-night-with-neon-lights.jpg",
    prompt: "Transform to night scene with neon lights",
  },
  {
    title: "Style Transfer",
    before: "/regular-photo-of-landscape.jpg",
    after: "/same-landscape-in-anime-art-style.jpg",
    prompt: "Convert to anime art style",
  },
  {
    title: "Object Addition",
    before: "/empty-room-interior.png",
    after: "/same-room-with-modern-furniture.jpg",
    prompt: "Add modern furniture and decorations",
  },
]

export function Examples() {
  return (
    <section id="examples" className="py-20 bg-muted/30">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Showcase Gallery</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            See the incredible transformations powered by Nano Banana's AI. From subtle enhancements to dramatic scene
            changes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {examples.map((example, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="text-primary">🍌</span>
                  {example.title}
                </h3>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">Before</p>
                    <img src={example.before || "/placeholder.svg"} alt="Before" className="w-full rounded-lg" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">After</p>
                    <img src={example.after || "/placeholder.svg"} alt="After" className="w-full rounded-lg" />
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-3">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Prompt:</span> {example.prompt}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
