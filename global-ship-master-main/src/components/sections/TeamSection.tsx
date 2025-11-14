import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Linkedin, Twitter, Github, Facebook, Mail } from "lucide-react";

// Images
import profImage from "@/assets/teams/prof.jpg";
import ransomImage from "@/assets/teams/jam.jpg";
import mariusImage from "@/assets/teams/markus.jpg";
import musuhImage from "@/assets/teams/musu1.jpg";
import milesImage from "@/assets/teams/males.jpg";
import yembiImage from "@/assets/teams/desmond.jpg";
import BlaiseImage from "@/assets/teams/Blaise.jpg";
import yveImage from "@/assets/teams/Yve.jpg";
import princewill from "@/assets/teams/princewill.png";
// Define team members
const leadership = [
  { name: "Prof Anong Damian", role: "Program Director", description: "The Director of student affairs, The University of Bamenda", image: profImage, social: { linkedin: "#", twitter: "#", github: "#" } },
  { name: "Jam Ransom", role: "Startup Founder| Instructor", description: "mining Engineer | Data Analyst | Innovator", image: ransomImage, social: { linkedin: "#", github: "#" } },
  { name: "Kenne Lontsi Marius", role: "AI/ML Instructor|Co-Founder", description: "Computer Engineer | Data Analyst | Innovator", image: mariusImage, social: { linkedin: "#", twitter: "#" } },
  { name: "Extra Abongni Musuh", role: "Co-Founder|Instructor", description: "Strategic partner in building comprehensive tech education programs", image: musuhImage, social: { linkedin: "#", github: "#" } },
];

const trainers = [
  { name: "Angu Princewill Fon", role: "Data Analysis Trainer", description: "Specialist in statistical analysis and data visualization techniques", image: princewill, social: { linkedin: "#", github: "#" } },
  { name: "Miles Lambe Prosperous", role: "Instructor", description: "Electrical Engineer|Computer networking trainer", image: milesImage, social: { linkedin: "#", twitter: "#" } },
  { name: "Desmond Yembi", role: "Instructor", description: "Experienced data science trainer", image: yembiImage, social: { linkedin: "#", github: "#" } }
];

const studentLeaders = [
  { name: "Nanguat Blaise", role: "Student Leader", description: "SA President NAHPISA, 2023/2024", image: BlaiseImage, social: { linkedin: "#", facebook: "#", email: "#" } },
  { name: "Kadjo Yve", role: "Student Leader", description: "SA President FEMSSA, 2023/2024", image: yveImage, social: { linkedin: "#", facebook: "#", email: "#" } }
];

const teamCategories = [
  { id: "leadership", name: "Leadership", members: leadership, cardsPerPage: 4 },
  { id: "trainers", name: "Training Team", members: trainers, cardsPerPage: 3 },
  { id: "students", name: "Student Leaders", members: studentLeaders, cardsPerPage: 2 }
];

export  function TeamSection() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentCategory = teamCategories[activeCategory];
  const { members, cardsPerPage } = currentCategory;
  const totalPages = Math.ceil(members.length / cardsPerPage);

  const getCurrentMembers = () => {
    const start = currentIndex * cardsPerPage;
    return members.slice(start, start + cardsPerPage);
  };

  const nextSlide = () => {
    if (currentIndex < totalPages - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      nextCategory();
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      prevCategory();
    }
  };

  const nextCategory = () => {
    setActiveCategory((activeCategory + 1) % teamCategories.length);
    setCurrentIndex(0);
  };

  const prevCategory = () => {
    setActiveCategory((activeCategory - 1 + teamCategories.length) % teamCategories.length);
    setCurrentIndex(0);
  };

  const switchCategory = (index: number) => {
    setActiveCategory(index);
    setCurrentIndex(0);
  };

  return (
    <section id="team" className="bg-secondary/30 py-12 md:py-16 lg:py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <Badge variant="outline" className="mb-4 border-primary text-primary">Our Team</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">Meet Our Team</h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn from experienced professionals and industry experts
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-6 md:mb-8">
          {teamCategories.map((cat, index) => (
            <Button
              key={cat.id}
              onClick={() => switchCategory(index)}
              variant={activeCategory === index ? "default" : "ghost"}
              size="sm"
              className="text-sm md:text-base"
            >
              {cat.name}
            </Button>
          ))}
        </div>

        {/* Team Members with swipe */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${currentIndex}`}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto"
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(e, info) => {
                if (info.offset.x < -50) nextSlide();
                if (info.offset.x > 50) prevSlide();
              }}
            >
              {getCurrentMembers().map((member, idx) => (
                <Card key={`${member.name}-${idx}`} className="p-4 md:p-6 text-center hover:shadow-lg transition-all duration-300 floating-card">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-3 md:mb-4 rounded-full object-cover border-4 border-primary/10"
                  />
                  <h4 className="text-lg md:text-xl font-semibold mb-1 text-foreground">{member.name}</h4>
                  <p className="font-medium mb-2 text-primary text-sm md:text-base">{member.role}</p>
                  <p className="text-muted-foreground text-xs md:text-sm mb-3 line-clamp-2">{member.description}</p>

                  {member.social && (
                    <div className="flex justify-center space-x-3 mt-4">
                      {member.social.linkedin && (
                        <Button variant="ghost" size="sm" className="p-2" asChild>
                          <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer">
                            <Linkedin className="w-4 h-4" />
                          </a>
                        </Button>
                      )}
                      {member.social.twitter && (
                        <Button variant="ghost" size="sm" className="p-2" asChild>
                          <a href={member.social.twitter} target="_blank" rel="noopener noreferrer">
                            <Twitter className="w-4 h-4" />
                          </a>
                        </Button>
                      )}
                      {member.social.github && (
                        <Button variant="ghost" size="sm" className="p-2" asChild>
                          <a href={member.social.github} target="_blank" rel="noopener noreferrer">
                            <Github className="w-4 h-4" />
                          </a>
                        </Button>
                      )}
                      {member.social.facebook && (
                        <Button variant="ghost" size="sm" className="p-2" asChild>
                          <a href={member.social.facebook} target="_blank" rel="noopener noreferrer">
                            <Facebook className="w-4 h-4" />
                          </a>
                        </Button>
                      )}
                      {member.social.email && (
                        <Button variant="ghost" size="sm" className="p-2" asChild>
                          <a href={`mailto:${member.social.email}`}>
                            <Mail className="w-4 h-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                  )}
                </Card>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-3 md:gap-4 mt-6 md:mt-8">
            <Button onClick={prevSlide} size="lg" className="bg-primary hover:bg-primary-hover">
              <ChevronLeft className="w-4 h-4 mr-1 md:mr-2" /> 
              <span className="hidden sm:inline">Prev</span>
            </Button>
            <Button onClick={nextSlide} size="lg" className="bg-primary hover:bg-primary-hover">
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="w-4 h-4 ml-1 md:ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
