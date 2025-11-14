import { Target, Award, Users, Lightbulb } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const AboutSection = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To empower young minds with cutting-edge technology skills and prepare them for the digital future."
    },
    {
      icon: Lightbulb,
      title: "Our Vision",
      description: "Creating a generation of innovative problem-solvers who will lead cameroon's technological transformation."
    },
    {
      icon: Award,
      title: "Our Commitment",
      description: "Providing world-class tech education with hands-on projects, mentorship, and real-world applications."
    },
    {
      icon: Users,
      title: "Our Community",
      description: "Building a supportive network of learners, mentors, and tech enthusiasts across cameroon."
    }
  ];

  return (
    <section id="about" className="py-12 md:py-16 lg:py-20 px-4 bg-gradient-subtle">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12 md:mb-16">
          <Badge variant="outline" className="mb-4 border-primary text-primary">About Us</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-primary">
            About UBa Tech Camp
          </h2>
          <div className="w-16 md:w-20 h-1 bg-primary mx-auto mb-4 md:mb-6"></div>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto px-4">
            UBa Tech Camp is Cameroon's premier technology education program, dedicated to nurturing 
            the next generation of tech innovators and digital leaders. Since our inception, we've 
            been committed to making quality tech education accessible to all young Cameroonians.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-16">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card 
                key={index}
                className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg floating-card"
              >
                <CardContent className="pt-4 md:pt-6 px-4">
                  <div className="flex flex-col items-center text-center space-y-3 md:space-y-4">
                    <div className="p-3 md:p-4 bg-primary/10 rounded-full">
                      <Icon className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                    </div>
                    <h3 className="text-lg md:text-xl font-bold">{value.title}</h3>
                    <p className="text-sm md:text-base text-muted-foreground">{value.description}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
          <div className="space-y-4 md:space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold text-primary">Why Choose UBa Tech Camp?</h3>
            <div className="space-y-3 md:space-y-4">
              <div className="flex items-start gap-2 md:gap-3">
                <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5 md:mt-1">
                  <span className="text-primary-foreground text-xs font-bold">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1 text-sm md:text-base">Expert Instructors</h4>
                  <p className="text-sm md:text-base text-muted-foreground">Learn from experienced tech professionals with industry expertise</p>
                </div>
              </div>
              <div className="flex items-start gap-2 md:gap-3">
                <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5 md:mt-1">
                  <span className="text-primary-foreground text-xs font-bold">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1 text-sm md:text-base">Hands-On Learning</h4>
                  <p className="text-sm md:text-base text-muted-foreground">Build real projects and gain practical experience</p>
                </div>
              </div>
              <div className="flex items-start gap-2 md:gap-3">
                <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5 md:mt-1">
                  <span className="text-primary-foreground text-xs font-bold">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1 text-sm md:text-base">Career Support</h4>
                  <p className="text-sm md:text-base text-muted-foreground">Get guidance on tech careers and opportunities</p>
                </div>
              </div>
              <div className="flex items-start gap-2 md:gap-3">
                <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5 md:mt-1">
                  <span className="text-primary-foreground text-xs font-bold">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1 text-sm md:text-base">Networking Opportunities</h4>
                  <p className="text-sm md:text-base text-muted-foreground">Connect with peers and tech community leaders</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl p-6 md:p-8 border-2 border-primary/20">
            <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Our Impact</h3>
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1 md:mb-2">500+</div>
                <div className="text-xs md:text-sm text-muted-foreground">Students Trained</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1 md:mb-2">50+</div>
                <div className="text-xs md:text-sm text-muted-foreground">Projects Built</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1 md:mb-2">20+</div>
                <div className="text-xs md:text-sm text-muted-foreground">Expert Mentors</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1 md:mb-2">95%</div>
                <div className="text-xs md:text-sm text-muted-foreground">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
