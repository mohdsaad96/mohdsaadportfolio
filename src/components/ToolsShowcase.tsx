import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";

const tools = [
  { name: "AutoCAD", level: 95, color: "from-red-500 to-red-600" },
  { name: "SketchUp", level: 90, color: "from-blue-500 to-blue-600" },
  { name: "V-Ray", level: 85, color: "from-green-500 to-green-600" },
  { name: "Enscape", level: 88, color: "from-purple-500 to-purple-600" },
  { name: "Revit", level: 80, color: "from-orange-500 to-orange-600" },
  { name: "Lumion", level: 82, color: "from-teal-500 to-teal-600" },
];

export default function ToolsShowcase() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Tools & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Proficient in industry-leading software for design and visualization
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="space-y-3"
            >
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold">{tool.name}</span>
                <span className="text-sm text-muted-foreground">{tool.level}%</span>
              </div>
              <div className="relative h-3 bg-muted rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${tool.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.3, ease: "easeOut" }}
                  className={`h-full bg-gradient-to-r ${tool.color} rounded-full`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tool Icons Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 grid grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center opacity-60"
        >
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="text-center hover:opacity-100 transition-opacity cursor-pointer"
            >
              <div className="w-16 h-16 rounded-xl glass flex items-center justify-center mb-2 hover:scale-110 transition-transform">
                <span className="text-2xl font-bold gradient-text">
                  {tool.name.charAt(0)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{tool.name}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
