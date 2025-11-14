import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Code, Database, Smartphone, Globe, Brain, Palette, FileText, BarChart } from "lucide-react";

const programs = [
  {
    title: "Web Development",
    description: "Learn modern web technologies including React, Node.js, and cloud deployment.",
    icon: Globe,
    duration: "8 weeks",
    level: "Beginner to Advanced",
    technologies: ["React", "Node.js", "TypeScript", "AWS"],
  },
  {
    title: "Mobile App Development",
    description: "Build native and cross-platform mobile applications for iOS and Android.",
    icon: Smartphone,
    duration: "8 weeks",
    level: "Intermediate",
    technologies: ["Flutter", "React Native", "Firebase", "APIs"],
  },
  {
    title: "Data Science & AI",
    description: "Master data analysis, machine learning, and artificial intelligence.",
    icon: Brain,
    duration: "10 weeks",
    level: "Intermediate to Advanced",
    technologies: ["Python", "TensorFlow", "Pandas", "Jupyter"],
  },
  {
    title: "Database Engineering",
    description: "Design and manage robust database systems for scalable applications.",
    icon: Database,
    duration: "6 weeks",
    level: "Intermediate",
    technologies: ["PostgreSQL", "MongoDB", "Redis", "SQL"],
  },
  {
    title: "Software Engineering",
    description: "Learn software architecture, design patterns, and development best practices.",
    icon: Code,
    duration: "12 weeks",
    level: "Advanced",
    technologies: ["Java", "Python", "Git", "Docker"],
  },
  {
    title: "UI/UX Design",
    description: "Create beautiful and intuitive user interfaces and experiences.",
    icon: Palette,
    duration: "6 weeks",
    level: "Beginner to Intermediate",
    technologies: ["Figma", "Adobe XD", "Prototyping", "Research"],
  },
  {
    title: "Microsoft Office",
    description: "Master essential office productivity tools for professional workplace success.",
    icon: FileText,
    duration: "4 weeks",
    level: "Beginner to Intermediate",
    technologies: ["Word", "Excel", "PowerPoint", "Outlook"],
  },
  {
    title: "Data Analysis",
    description: "Learn to analyze, visualize, and derive insights from complex datasets.",
    icon: BarChart,
    duration: "8 weeks",
    level: "Intermediate",
    technologies: ["Excel", "Power BI", "SQL", "Statistics"],
  },
];

export const ProgramsSection = () => {
  return (
    <section id="programs" className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary text-primary">
            Our Programs
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Choose Your Tech Path
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive programs designed to take you from beginner to industry-ready professional
          </p>
        </div>

        {/* Responsive Carousel with Touch Swipe */}
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {programs.map((program, index) => (
              <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                <Card className="floating-card h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                        <program.icon className="w-6 h-6 text-white" />
                      </div>
                      <Badge variant="secondary">{program.duration}</Badge>
                    </div>
                    <CardTitle className="text-xl font-bold">{program.title}</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {program.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm font-medium text-foreground mb-2">Skill Level</p>
                        <Badge variant="outline">{program.level}</Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground mb-2">Technologies</p>
                        <div className="flex flex-wrap gap-2">
                          {program.technologies.map((tech, techIndex) => (
                            <Badge key={techIndex} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            <span className="md:hidden">Swipe to explore all programs →</span>
            <span className="hidden md:inline">Use arrows or swipe to explore all programs</span>
          </p>
        </div>
      </div>
    </section>
  );
};