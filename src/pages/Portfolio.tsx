import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

type ProjectCategory = "All" | "Residential" | "Commercial" | "Interior" | "3D Visuals";

interface Project {
  id: number;
  title: string;
  category: ProjectCategory;
  image: string;
  tools: string[];
  year: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Modern Villa Design",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    tools: ["SketchUp", "V-Ray", "AutoCAD"],
    year: "2024",
  },
  {
    id: 2,
    title: "Commercial Complex",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    tools: ["Revit", "Enscape", "AutoCAD"],
    year: "2023",
  },
  {
    id: 3,
    title: "Luxury Interior",
    category: "Interior",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
    tools: ["SketchUp", "V-Ray", "Lumion"],
    year: "2024",
  },
  {
    id: 4,
    title: "Residential Tower",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    tools: ["Revit", "Enscape"],
    year: "2023",
  },
  {
    id: 5,
    title: "Office Space Design",
    category: "Interior",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    tools: ["SketchUp", "V-Ray"],
    year: "2024",
  },
  {
    id: 6,
    title: "Shopping Mall",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=800&q=80",
    tools: ["Revit", "Lumion", "AutoCAD"],
    year: "2023",
  },
  {
    id: 7,
    title: "3D Architectural Render",
    category: "3D Visuals",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    tools: ["V-Ray", "SketchUp"],
    year: "2024",
  },
  {
    id: 8,
    title: "Penthouse Interior",
    category: "Interior",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80",
    tools: ["SketchUp", "Enscape"],
    year: "2024",
  },
  {
    id: 9,
    title: "Suburban Home",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    tools: ["AutoCAD", "SketchUp", "V-Ray"],
    year: "2023",
  },
];

const categories: ProjectCategory[] = ["All", "Residential", "Commercial", "Interior", "3D Visuals"];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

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
              My <span className="gradient-text">Portfolio</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Explore a collection of my recent projects showcasing structural design
              excellence and stunning 3D visualizations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 sticky top-16 z-40 glass border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                className={activeCategory === category ? "gradient-primary text-white" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Link to={`/portfolio/${project.id}`}>
                  <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 hover:border-primary/50">
                    <div className="relative overflow-hidden aspect-[4/3]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                          <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                          <div className="flex flex-wrap gap-2">
                            {project.tools.map((tool) => (
                              <Badge key={tool} variant="secondary" className="text-xs">
                                {tool}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">{project.category}</Badge>
                        <span className="text-sm text-muted-foreground">{project.year}</span>
                      </div>
                      <h3 className="text-lg font-semibold mt-3 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-muted-foreground">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
