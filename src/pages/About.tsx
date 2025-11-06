import { motion } from "framer-motion";
import { Award, Briefcase, GraduationCap, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function About() {
  const experience = [
    {
      year: "2020 - Present",
      title: "Senior Structural Engineer",
      company: "BuildTech Solutions",
      description: "Leading structural design projects for commercial and residential buildings.",
    },
    {
      year: "2018 - 2020",
      title: "3D Visualization Specialist",
      company: "ArchViz Studio",
      description: "Created photorealistic renders and 3D models for architectural firms.",
    },
    {
      year: "2016 - 2018",
      title: "Junior Civil Engineer",
      company: "Construction Corp",
      description: "Assisted in structural analysis and site supervision for various projects.",
    },
  ];

  const certifications = [
    "Professional Engineer (PE) License",
    "AutoCAD Certified Professional",
    "Revit Structure Certification",
    "V-Ray Certified Professional",
  ];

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
              About <span className="gradient-text">Me</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              A passionate civil engineer with a creative eye for 3D visualization,
              dedicated to bringing architectural dreams to life through innovative
              structural solutions and stunning visual representations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="/saadprofilepic.png"
                alt="Saad"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-4xl font-bold">My Journey</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With over 5 years of experience in civil engineering and 3D visualization,
                I've had the privilege of working on diverse projects ranging from
                residential homes to large commercial complexes.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My passion lies in bridging the gap between structural engineering and
                visual design, ensuring that every project is not only structurally sound
                but also aesthetically compelling.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <Card className="glass">
                  <CardHeader className="pb-3">
                    <Target className="w-8 h-8 text-primary mb-2" />
                    <CardTitle className="text-lg">Mission</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Deliver excellence in structural design and visualization
                    </p>
                  </CardContent>
                </Card>

                <Card className="glass">
                  <CardHeader className="pb-3">
                    <Award className="w-8 h-8 text-primary mb-2" />
                    <CardTitle className="text-lg">Vision</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Transform the construction industry through innovation
                    </p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Briefcase className="w-12 h-12 mx-auto mb-4 text-primary" />
            <h2 className="text-4xl font-bold mb-4">
              Work <span className="gradient-text">Experience</span>
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="glass hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                      <CardTitle className="text-xl">{exp.title}</CardTitle>
                      <Badge variant="secondary">{exp.year}</Badge>
                    </div>
                    <p className="text-primary font-semibold">{exp.company}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{exp.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <GraduationCap className="w-12 h-12 mx-auto mb-4 text-primary" />
            <h2 className="text-4xl font-bold mb-4">
              Certifications & <span className="gradient-text">Credentials</span>
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto grid sm:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="glass hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardContent className="p-6 flex items-center space-x-3">
                    <Award className="w-6 h-6 text-primary flex-shrink-0" />
                    <p className="font-medium">{cert}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
