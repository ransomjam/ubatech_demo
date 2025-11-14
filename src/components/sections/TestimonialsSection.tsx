import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Star, Quote } from "lucide-react";
import patriciaImage from "@/assets/alumni/patricia-nanyanzi.png";
import samuelImage from "@/assets/alumni/samuel-mugisha.png";
import rebeccaImage from "@/assets/alumni/rebecca-akello.png";
import johnImage from "@/assets/alumni/john-kasozi.png";
import graceImage from "@/assets/alumni/grace-nakato.png";
import mosesImage from "@/assets/alumni/moses-okello.png";

const testimonials = [
  {
    name: "Patricia Nanyanzi",
    role: "Software Engineer ",
    cohort: "2024",
    rating: 5,
    quote: "UBa Tech Camp transformed my career. The hands-on approach and industry mentors helped me land my dream job in just 3 months after graduation.",
    image: patriciaImage,
    achievement: "Hired at SafeBoda",
  },
  {
    name: "Samuel Mugisha",
    role: "Founder, AgriTech Startup",
    cohort: "2025",
    rating: 5,
    quote: "The entrepreneurship mentorship and technical skills I gained here helped me launch my startup. We've now raised 2 Milion Fcfa in seed funding!",
    image: samuelImage,
    achievement: "Startup Founder",
  },
  {
    name: "Rebecca Akello",
    role: "Data Scientist ",
    cohort: "2025",
    rating: 5,
    quote: "The AI/ML program was incredible. Real projects, industry datasets, and amazing instructors. I'm now working on machine learning models for telecom analytics.",
    image: rebeccaImage,
    achievement: "Data Scientist",
  },
  {
    name: "John Kasozi",
    role: "Mobile Developer ",
    cohort: "2025",
    rating: 5,
    quote: "From zero coding knowledge to building production apps in 8 weeks. The curriculum is intense but incredibly rewarding. Now I'm part of the fintech revolution!",
    image: johnImage,
    achievement: "Fintech Developer",
  },
  {
    name: "Grace Nakato",
    role: "UX Designer ",
    cohort: "2024",
    rating: 5,
    quote: "The design thinking workshops and real client projects gave me the portfolio I needed. UBa Tech Camp doesn't just teach skills, it transforms careers.",
    image: graceImage,
    achievement: "UX Designer",
  },
  {
    name: "Moses Okello",
    role: "DevOps Engineer ",
    cohort: "2025",
    rating: 5,
    quote: "The cloud computing and DevOps track prepared me for the global tech scene. I'm now working with international teams and loving every moment of it.",
    image: mosesImage,
    achievement: "Global Remote Role",
  },
];

export const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary text-primary">
            Success Stories
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Alumni Testimonials
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Hear from our graduates who are now making impact in top tech companies and startups across Africa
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
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                <Card className="floating-card h-full">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4 mb-4">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-primary/20 flex-shrink-0"
                      />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{testimonial.name}</h3>
                        <p className="text-primary font-medium text-sm">{testimonial.role}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            Cohort {testimonial.cohort}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {testimonial.achievement}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center mb-2">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <Quote className="w-6 h-6 text-primary mb-2" />
                      <p className="text-muted-foreground italic">
                        "{testimonial.quote}"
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
            <span className="md:hidden">Swipe to read more success stories →</span>
            <span className="hidden md:inline">Use arrows or swipe to read more success stories</span>
          </p>
        </div>
      </div>
    </section>
  );
};