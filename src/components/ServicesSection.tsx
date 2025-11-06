import { motion } from "framer-motion";
import {
  Building2,
  Box,
  Sparkles,
  FileText,
  HardHat,
  Ruler,
} from "lucide-react";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const services = [
  {
    icon: Building2,
    title: "Structural Design",
    description:
      "Complete structural analysis and design for residential and commercial buildings with RCC detailing.",
  },
  {
    icon: Box,
    title: "3D Modeling",
    description:
      "Detailed 3D architectural models using SketchUp and Revit for visualization and planning.",
  },
  {
    icon: Sparkles,
    title: "3D Rendering",
    description:
      "Photorealistic renders with V-Ray and Enscape to bring your designs to life.",
  },
  {
    icon: FileText,
    title: "Construction Drawings",
    description:
      "Precise AutoCAD drawings including plans, elevations, sections, and structural details.",
  },
  {
    icon: HardHat,
    title: "Site Supervision",
    description:
      "On-site quality control and construction management ensuring design compliance.",
  },
  {
    icon: Ruler,
    title: "Quantity Estimation",
    description:
      "Accurate material takeoffs and cost estimation for project budgeting.",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            My <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive engineering and visualization solutions for your
            construction projects
          </p>
        </motion.div>
        <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
          Header 1
        </h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="glass h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group cursor-pointer border-2 hover:border-primary/50">
                <CardHeader>
                  <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
