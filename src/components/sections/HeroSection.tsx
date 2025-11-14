import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react";
import logoImage from "@/assets/hero.png";

export const HeroSection = () => {
  const [showAboutDialog, setShowAboutDialog] = useState(false);

  const scrollToRegistration = () => {
    setShowAboutDialog(false);
    const registrationSection =
      document.querySelector('[id="registration"]') ||
      document.querySelector("section:has(form)");
    if (registrationSection) {
      registrationSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      className="
        pt-20 md:pt-24 pb-12 md:pb-16 px-4 
        text-white 
        bg-cover bg-center bg-no-repeat
        relative
      "
      style={{ backgroundImage: `url(${logoImage})` }}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-8 md:mb-12">
          <Badge
            variant="secondary"
            className="mb-6 text-primary border-white/30"
          >
            Registration Now Open
          </Badge>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 md:mb-6">
            UBa Tech Camp
            <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-7xl font-bold mt-2">
              2025
            </span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl mb-6 md:mb-8 text-white/90 mx-auto md:px-4 px-1">
            Join the most innovative technology bootcamp in Bamenda. Learn
            cutting-edge skills, build amazing projects, and launch your tech
            career.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mb-8 md:mb-12 px-4">
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90 text-base md:text-lg px-6 md:px-8 py-3 w-full sm:w-auto"
            >
              Register Now
              <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-primary text-base md:text-lg px-6 md:px-8 py-3 w-full sm:w-auto"
              onClick={() => setShowAboutDialog(true)}
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* Camp Details Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 md:p-6 text-center border border-white/20 hover:bg-white/20 transition-all">
            <Calendar className="w-6 h-6 md:w-8 md:h-8 mx-auto mb-3 md:mb-4 text-white" />
            <h3 className="text-base md:text-lg font-semibold mb-1 md:mb-2">
              Duration
            </h3>
            <p className="text-sm md:text-base text-white/90">
              10 Weeks Intensive
            </p>
            <p className="text-xs md:text-sm text-white/75">
              febuary - April 2026
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 md:p-6 text-center border border-white/20 hover:bg-white/20 transition-all">
            <MapPin className="w-6 h-6 md:w-8 md:h-8 mx-auto mb-3 md:mb-4 text-white" />
            <h3 className="text-base md:text-lg font-semibold mb-1 md:mb-2">
              Location
            </h3>
            <p className="text-sm md:text-base text-white/90">
              University of Bamenda
            </p>
            <p className="text-xs md:text-sm text-white/75">Bambili, cameroon</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 md:p-6 text-center border border-white/20 hover:bg-white/20 transition-all">
            <Users className="w-6 h-6 md:w-8 md:h-8 mx-auto mb-3 md:mb-4 text-white" />
            <h3 className="text-base md:text-lg font-semibold mb-1 md:mb-2">
              Participants
            </h3>
            <p className="text-sm md:text-base text-white/90">Limited to 100</p>
            <p className="text-xs md:text-sm text-white/75">
              Selected Applicants
            </p>
          </div>
        </div>
      </div>

      {/* About Dialog */}
      <Dialog open={showAboutDialog} onOpenChange={setShowAboutDialog}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] p-0 bg-white/10 backdrop-blur-sm border-white/20 text-white">
          <ScrollArea className="max-h-[90vh]">
            <div className="p-6">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-white">
                  About UBa Tech Camp
                </DialogTitle>
                <DialogDescription className="sr-only">
                  Learn more about UBa Tech Camp and its mission
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 mt-6 text-white/90">
                <p className="leading-relaxed">
                  UBa Tech Camp is a transformative digital skills programme
                  hosted at the University of Bamenda. It is designed to empower
                  students with practical, in-demand tech competencies that are
                  essential in today's digital economy. Founded by Jam Ransom,
                  the camp provides free hands-on training in areas such as
                  basic computer skills, data analysis, programming, and
                  essential digital tools.
                </p>

                <p className="leading-relaxed">
                  At its core, UBa Tech Camp is about empowerment, innovation,
                  and career readiness. The programme welcomes students from all
                  faculties and backgrounds, creating an inclusive environment
                  where they can gain critical tech skills, boost their
                  confidence, and apply their knowledge to real-world
                  challenges.
                </p>

                <p className="leading-relaxed">
                  UBa Tech Camp is not just a training programme, it is a
                  movement that is shaping the next generation of digital
                  leaders in Cameroon and beyond. It inspires students to think
                  big, learn fast, and lead change through technology.
                </p>

                <div className="pt-4">
                  <Button
                    size="lg"
                    className="w-full bg-white text-primary hover:bg-white/90"
                    onClick={scrollToRegistration}
                  >
                    Register Now
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </section>
  );
};
