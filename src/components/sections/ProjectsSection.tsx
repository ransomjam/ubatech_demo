import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ExternalLink, Github, Star, Users } from "lucide-react";

const projects = [
  {
    title: "AgriConnect Mobile App",
    description: "Connecting farmers with buyers through a mobile marketplace platform",
    category: "Mobile Development",
    technologies: ["Flutter", "Firebase", "Google Maps API"],
    team: "Team Alpha",
    github: "#",
    demo: "#",
    featured: true,
    stars: 45,
    image: "/api/placeholder/400/250",
  },
  {
    title: "EduTrack Learning Platform",
    description: "AI-powered learning management system for Cameroon schools",
    category: "Web Development",
    technologies: ["React", "Node.js", "PostgreSQL", "AI/ML"],
    team: "Team Beta",
    github: "#",
    demo: "#",
    featured: true,
    stars: 38,
    image: "/api/placeholder/400/250",
  },
  {
    title: "HealthBot Assistant",
    description: "WhatsApp chatbot providing basic health information and appointment booking",
    category: "AI/Chatbot",
    technologies: ["Python", "NLP", "WhatsApp API", "FastAPI"],
    team: "Team Gamma",
    github: "#",
    demo: "#",
    featured: false,
    stars: 29,
    image: "/api/placeholder/400/250",
  },
  {
    title: "Smart Transport Tracker",
    description: "Real-time public transport tracking system for Bamenda",
    category: "IoT & Web",
    technologies: ["flutter", "Python", "IoT", "Google Maps"],
    team: "Team Delta",
    github: "#",
    demo: "#",
    featured: false,
    stars: 52,
    image: "/api/placeholder/400/250",
  },
  {
    title: "FinTech Savings App",
    description: "Micro-savings platform with gamification for young professionals",
    category: "Mobile Development",
    technologies: ["React Native", "Node.js", "MongoDB", "Stripe"],
    team: "Team Epsilon",
    github: "#",
    demo: "#",
    featured: true,
    stars: 41,
    image: "/api/placeholder/400/250",
  },
  {
    title: "E-Voting System",
    description: "Secure blockchain-based voting platform for student elections",
    category: "Blockchain",
    technologies: ["React", "Solidity", "Web3", "Ethereum"],
    team: "Team Zeta",
    github: "#",
    demo: "#",
    featured: false,
    stars: 33,
    image: "/api/placeholder/400/250",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary text-primary">
            Student Projects
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Innovation in Action
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the amazing projects built by our students solving real-world problems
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
            {projects.map((project, index) => (
              <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                <Card className="floating-card h-full">
                  <CardHeader className="pb-4">
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg flex items-center justify-center mb-4">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-2">
                          <span className="text-white font-bold text-lg">
                            {project.title.split(' ').map(w => w[0]).join('').slice(0, 2)}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2">{project.title}</CardTitle>
                        <Badge variant="secondary" className="mb-2">{project.category}</Badge>
                      </div>
                      {project.featured && (
                        <Badge variant="default" className="bg-yellow-500 text-white">
                          <Star className="w-3 h-3 mr-1" />
                          Featured
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <p className="text-muted-foreground text-sm mb-4">
                      {project.description}
                    </p>
                    
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-medium text-foreground mb-2">Technologies</p>
                        <div className="flex flex-wrap gap-1">
                          {project.technologies.map((tech, techIndex) => (
                            <Badge key={techIndex} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center text-muted-foreground">
                          <Users className="w-4 h-4 mr-1" />
                          {project.team}
                        </div>
                        <div className="flex items-center text-muted-foreground">
                          <Star className="w-4 h-4 mr-1" />
                          {project.stars}
                        </div>
                      </div>
                      
                      <div className="flex gap-2 pt-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </Button>
                        <Button size="sm" className="flex-1">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Demo
                        </Button>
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
            <span className="md:hidden">Swipe to explore more projects →</span>
            <span className="hidden md:inline">Use arrows or swipe to explore more projects</span>
          </p>
        </div>
      </div>
    </section>
  );
};