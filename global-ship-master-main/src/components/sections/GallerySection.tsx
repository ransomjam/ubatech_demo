import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Camera, Users, Code, Presentation } from "lucide-react";
import dataanalysisImage from "@/assets/gallery/dataanalysis.jpg";
import graduationImage from "@/assets/gallery/graduation.jpg";
import teamImage from "@/assets/gallery/teamwork.jpg";
import welcomeImage from "@/assets/gallery/welcome.jpg";
import pitchImage from "@/assets/gallery/pitch.jpg";
import flutterImage from "@/assets/gallery/flutter.jpg";
import machineImage from "@/assets/gallery/machine.jpg";
import reactImage from "@/assets/gallery/react.jpg";
import excelImage from "@/assets/gallery/excel.jpg";
import mlImage from "@/assets/gallery/ml.jpg";
const galleryCategories = [
  { name: "All", value: "all" },
  { name: "Workshops", value: "workshops" },
  { name: "Projects", value: "projects" },
  { name: "Events", value: "events" },
  { name: "Graduation", value: "graduation" },
];

const galleryItems = [
  {
    id: 1,
    title: "react Workshop Session",
    category: "workshops",
    image: reactImage,
    description: "Students learning modern React development",
  },
  {
    id: 2,
    title: "Final Project Presentations",
    category: "projects",
    image: teamImage,
    description: "Teams presenting their capstone projects",
  },
  {
    id: 3,
    title: "Tech Camp Opening Ceremony",
    category: "events",
    image: welcomeImage,
    description: "Welcome ceremony for new cohort",
  },
  {
    id: 4,
    title: "Mobile App Development Lab",
    category: "workshops",
    image:flutterImage ,
    description: "Hands-on Flutter development session",
  },
  {
    id: 5,
    title: "Graduation Ceremony 2024",
    category: "graduation",
    image: graduationImage,
    description: "Celebrating our successful graduates",
  },
  {
    id: 6,
    title: "AI/ML Workshop",
    category: "workshops",
    image:mlImage ,
    description: "Machine learning fundamentals workshop",
  },
  {
    id: 7,
    title: "Startup Pitch Day",
    category: "events",
    image: pitchImage,
    description: "Students pitching their startup ideas",
  },
  {
    id: 8,
    title: "Group Project Development",
    category: "projects",
    image: machineImage,
    description: "Teams collaborating on final projects",
  },
  {
    id: 9,
    title: "Data Analysis Workshop",
    category: "workshops",
    image: dataanalysisImage,
    description: "hands-on data analysis with Python",
  },
   {
    id: 10,
    title: "microsoft excel Workshop",
    category: "workshops",
    image: dataanalysisImage,
    description: "hands-on  microsoft excel workshop",
  },
];

export const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems = activeCategory === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary text-primary">
            Gallery
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Moments & Memories
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Take a look at the amazing experiences, learning moments, and achievements from our tech camp
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {galleryCategories.map((category) => (
            <Button
              key={category.value}
              variant={activeCategory === category.value ? "default" : "outline"}
              onClick={() => setActiveCategory(category.value)}
              className="capitalize"
            >
              {category.name}
            </Button>
          ))}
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
            {filteredItems.map((item) => (
              <CarouselItem key={item.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                <Card className="floating-card h-full">
                 <CardContent
  className="p-0 group cursor-pointer rounded-xl overflow-hidden border border-border/50 
             shadow-md hover:shadow-xl transition-all duration-300 bg-card"
>

  {/* IMAGE SECTION */}
  <div className="aspect-video overflow-hidden">
    <img
      src={item.image}
      alt={item.title}
      className="w-full h-full object-cover transition-transform duration-700 
                 group-hover:scale-110"
    />
  </div>

  {/* TEXT SECTION */}
  <div className="p-6 space-y-3">

    <Badge
      variant="secondary"
      className="capitalize px-3 py-1 rounded-full 
                 bg-primary/10 text-primary border border-primary/20
                 font-medium"
    >
      {item.category}
    </Badge>

    <h3
      className="text-lg font-bold text-foreground tracking-tight
                 group-hover:text-primary transition-colors duration-300"
    >
      {item.title}
    </h3>

    <p className="text-muted-foreground text-sm leading-relaxed">
      {item.description}
    </p>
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
            <span className="md:hidden">Swipe to see more memories →</span>
            <span className="hidden md:inline">Use arrows or swipe to see more memories</span>
          </p>
        </div>
      </div>
    </section>
  );
};