import { motion } from "framer-motion";
import { MessageSquare, Lightbulb, Box, RefreshCw, FileCheck, HardHat } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const processSteps = [
  {
    icon: MessageSquare,
    title: "Consultation",
    description: "Initial meeting to understand your vision, requirements, and project goals. We discuss budget, timeline, and expectations.",
    duration: "1-2 days",
  },
  {
    icon: Lightbulb,
    title: "Concept Development",
    description: "Creating preliminary designs and concepts based on your requirements. Multiple options are presented for your review.",
    duration: "3-5 days",
  },
  {
    icon: Box,
    title: "3D Modeling",
    description: "Detailed 3D models are created with accurate dimensions and specifications. You can visualize the project from all angles.",
    duration: "5-7 days",
  },
  {
    icon: RefreshCw,
    title: "Revisions",
    description: "Incorporating your feedback and making necessary adjustments to ensure the design meets your expectations perfectly.",
    duration: "2-4 days",
  },
  {
    icon: FileCheck,
    title: "Final Deliverables",
    description: "Complete construction drawings, 3D renders, structural calculations, and all necessary documentation for construction.",
    duration: "3-5 days",
  },
  {
    icon: HardHat,
    title: "Site Support",
    description: "Ongoing support during construction phase including site visits, clarifications, and quality assurance.",
    duration: "Ongoing",
  },
];

export default function Process() {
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
              My <span className="gradient-text">Process</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              A streamlined workflow designed to deliver exceptional results from
              concept to completion.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            {/* Desktop Timeline */}
            <div className="hidden lg:block">
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute top-1/2 left-0 right-0 h-1 gradient-primary transform -translate-y-1/2" />
                
                <div className="grid grid-cols-6 gap-4 relative">
                  {processSteps.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: index % 2 === 0 ? -50 : 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className={`${index % 2 === 0 ? 'mb-32' : 'mt-32'}`}
                    >
                      <Card className="glass hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                        <CardHeader>
                          <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4">
                            <step.icon className="w-8 h-8 text-white" />
                          </div>
                          <CardTitle className="text-center text-lg">{step.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="text-center">
                          <p className="text-sm text-muted-foreground mb-3">
                            {step.description}
                          </p>
                          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                            {step.duration}
                          </div>
                        </CardContent>
                      </Card>
                      
                      {/* Connector Dot */}
                      <div className={`absolute left-1/2 transform -translate-x-1/2 ${index % 2 === 0 ? 'bottom-0 translate-y-16' : 'top-0 -translate-y-16'}`}>
                        <div className="w-4 h-4 rounded-full bg-primary border-4 border-background" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile Timeline */}
            <div className="lg:hidden space-y-8">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative pl-12"
                >
                  {/* Timeline Line */}
                  {index < processSteps.length - 1 && (
                    <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-gradient-to-b from-primary to-secondary" />
                  )}
                  
                  {/* Step Number */}
                  <div className="absolute left-0 top-0 w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>

                  <Card className="glass hover:shadow-xl transition-shadow">
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <step.icon className="w-6 h-6 text-primary" />
                        <CardTitle className="text-xl">{step.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-3">{step.description}</p>
                      <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                        {step.duration}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl font-bold mb-6">
              Ready to Get <span className="gradient-text">Started?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's begin your project journey with a consultation to discuss your vision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact">
                <button className="px-8 py-4 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity">
                  Schedule Consultation
                </button>
              </a>
              <a href="/portfolio">
                <button className="px-8 py-4 rounded-lg glass border-2 font-semibold hover:bg-white/20 dark:hover:bg-slate-800/50 transition-colors">
                  View Past Projects
                </button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
