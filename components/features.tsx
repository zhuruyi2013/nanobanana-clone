import { Card } from "@/components/ui/card"

const features = [
  {
    icon: "⚡",
    title: "Lightning Fast",
    description: "Generate edited images in seconds with our optimized AI pipeline",
  },
  {
    icon: "🎯",
    title: "Precise Control",
    description: "Fine-tune every aspect with natural language commands",
  },
  {
    icon: "🔄",
    title: "Batch Processing",
    description: "Edit multiple images simultaneously with consistent results",
  },
  {
    icon: "🎨",
    title: "Style Preservation",
    description: "Maintain original image quality and artistic style",
  },
]

export function Features() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
