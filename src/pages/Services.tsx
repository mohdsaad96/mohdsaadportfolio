import { motion } from "framer-motion";
import { Building2, Box, Sparkles, FileText, HardHat, Ruler, Check } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ToolsShowcase from "@/components/ToolsShowcase";

const services = [
  {
    icon: Building2,
    title: "Structural Design",
    description: "Complete structural analysis and design for residential and commercial buildings with RCC detailing.",
    features: [
      "Load calculations and analysis",
      "Foundation design",
      "Beam and column design",
      "Slab design and detailing",
      "Seismic analysis",
    ],
  },
  {
    icon: Box,
    title: "3D Modeling",
    description: "Detailed 3D architectural models using SketchUp and Revit for visualization and planning.",
    features: [
      "Architectural 3D models",
      "Interior design modeling",
      "Landscape modeling",
      "BIM coordination",
      "As-built documentation",
    ],
  },
  {
    icon: Sparkles,
    title: "3D Rendering",
    description: "Photorealistic renders with V-Ray and Enscape to bring your designs to life.",
    features: [
      "Exterior renderings",
      "Interior visualizations",
      "360° panoramic views",
      "Animation walkthroughs",
      "Day/night lighting studies",
    ],
  },
  {
    icon: FileText,
    title: "Construction Drawings",
    description: "Precise AutoCAD drawings including plans, elevations, sections, and structural details.",
    features: [
      "Architectural drawings",
      "Structural drawings",
      "Working drawings",
      "Shop drawings",
      "As-built drawings",
    ],
  },
  {
    icon: HardHat,
    title: "Site Supervision",
    description: "On-site quality control and construction management ensuring design compliance.",
    features: [
      "Quality assurance",
      "Progress monitoring",
      "Material inspection",
      "Safety compliance",
      "Issue resolution",
    ],
  },
  {
    icon: Ruler,
    title: "Quantity Estimation",
    description: "Accurate material takeoffs and cost estimation for project budgeting.",
    features: [
      "Material quantification",
      "Cost estimation",
      "BOQ preparation",
      "Value engineering",
      "Budget optimization",
    ],
  },
];

export default function Services() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-violet-50 via-teal-50 to-coral-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              My <span className="gradient-text">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Comprehensive engineering and visualization solutions tailored to bring
              your construction projects from concept to completion.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="glass h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group border-2 hover:border-primary/50">
                  <CardHeader>
                    <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <ToolsShowcase />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-violet-50 via-teal-50 to-coral-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-6">
              Ready to Start Your <span className="gradient-text">Project?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's discuss how I can help bring your vision to life with professional
              engineering and visualization services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="gradient-primary text-white hover:opacity-90">
                  Get a Quote
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button size="lg" variant="outline" className="glass">
                  View Portfolio
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
