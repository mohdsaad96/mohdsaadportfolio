import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Tag, Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

export default function ProjectDetail() {
  const { id } = useParams();

  // Mock project data - in real app, fetch based on id
  const project = {
    id: id,
    title: "Modern Villa Design",
    category: "Residential",
    year: "2024",
    client: "Private Client",
    location: "Los Angeles, CA",
    description: "A stunning modern villa featuring clean lines, open spaces, and sustainable design principles. The project includes complete structural design, 3D modeling, and photorealistic renderings.",
    tools: ["SketchUp", "V-Ray", "AutoCAD", "Revit"],
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80",
    ],
    features: [
      "4,500 sq ft living space",
      "Sustainable design with solar panels",
      "Open floor plan with 20ft ceilings",
      "Infinity pool and outdoor entertainment area",
      "Smart home integration",
      "Energy-efficient HVAC system",
    ],
    testimonial: {
      text: "Working with Saad was an absolute pleasure. His attention to detail and ability to bring our vision to life exceeded all expectations. The 3D visualizations helped us make informed decisions throughout the design process.",
      author: "John Smith",
      role: "Homeowner",
    },
  };

  return (
    <div className="bg-background min-h-screen">
      {/* Back Button */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/portfolio">
          <Button variant="ghost" className="group">
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to Portfolio
          </Button>
        </Link>
      </div>

      {/* Hero Image */}
      <section className="relative h-[60vh] overflow-hidden">
        <img
          src={project.images[0]}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-white"
          >
            <Badge className="mb-4">{project.category}</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
              {project.title}
            </h1>
            <p className="text-xl text-white/90">{project.location}</p>
          </motion.div>
        </div>
      </section>

      {/* Project Info */}
      <section className="py-12 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="glass">
              <CardContent className="p-6">
                <Calendar className="w-8 h-8 text-primary mb-2" />
                <p className="text-sm text-muted-foreground mb-1">Year</p>
                <p className="text-lg font-semibold">{project.year}</p>
              </CardContent>
            </Card>
            <Card className="glass">
              <CardContent className="p-6">
                <Tag className="w-8 h-8 text-primary mb-2" />
                <p className="text-sm text-muted-foreground mb-1">Category</p>
                <p className="text-lg font-semibold">{project.category}</p>
              </CardContent>
            </Card>
            <Card className="glass">
              <CardContent className="p-6">
                <ExternalLink className="w-8 h-8 text-primary mb-2" />
                <p className="text-sm text-muted-foreground mb-1">Client</p>
                <p className="text-lg font-semibold">{project.client}</p>
              </CardContent>
            </Card>
            <Card className="glass">
              <CardContent className="p-6 flex flex-col justify-between h-full">
                <div>
                  <Download className="w-8 h-8 text-primary mb-2" />
                  <p className="text-sm text-muted-foreground mb-3">Drawings</p>
                </div>
                <Button size="sm" className="gradient-primary text-white w-full">
                  Download
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Description & Details */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-4">Project Overview</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">Key Features</h3>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {project.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Image Gallery */}
              <div>
                <h3 className="text-2xl font-bold mb-6">Project Gallery</h3>
                <Carousel className="w-full">
                  <CarouselContent>
                    {project.images.map((image, index) => (
                      <CarouselItem key={index}>
                        <div className="aspect-video rounded-xl overflow-hidden">
                          <img
                            src={image}
                            alt={`${project.title} - Image ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              </div>
            </div>

            <div className="space-y-8">
              <Card className="glass">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Tools Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <Badge key={tool} variant="secondary" className="text-sm">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="glass border-primary/20">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Client Testimonial</h3>
                  <blockquote className="space-y-4">
                    <p className="text-muted-foreground italic leading-relaxed">
                      "{project.testimonial.text}"
                    </p>
                    <footer>
                      <p className="font-semibold">{project.testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{project.testimonial.role}</p>
                    </footer>
                  </blockquote>
                </CardContent>
              </Card>

              <Card className="glass gradient-primary text-white">
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-3">Interested in Similar Work?</h3>
                  <p className="mb-4 text-white/90">
                    Let's discuss your project requirements
                  </p>
                  <Link to="/contact">
                    <Button variant="secondary" className="w-full">
                      Get in Touch
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
