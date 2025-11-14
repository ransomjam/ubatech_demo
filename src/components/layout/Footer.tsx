import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Code,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  CheckCircle,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { toast } from "sonner";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  // ✅ Newsletter state & logic
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const { mutate: subscribe, isPending } = useMutation({
    mutationFn: api.subscribeNewsletter,
    onSuccess: (data: any) => {
      if (data?.alreadySubscribed) {
        toast.info("You're already subscribed!");
      } else {
        toast.success("Subscribed successfully!");
      }
      setIsSubscribed(true);
      setEmail("");
    },
    onError: (e: any) => {
      toast.error(e.message || "Subscription failed");
    },
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }

    subscribe({
      email,
      marketing_consent: true,
    });
  };

  const footerLinks = {
    programs: [
      { name: "Web Development", href: "#programs" },
      { name: "Mobile App Development", href: "#programs" },
      { name: "Data Science & AI", href: "#programs" },
      { name: "Database Engineering", href: "#programs" },
      { name: "Software Engineering", href: "#programs" },
      { name: "UI/UX Design", href: "#programs" },
      { name: "Microsoft Office", href: "#programs" },
      { name: "Data Analysis", href: "#programs" },
    ],
    company: [
      { name: "About Us", href: "#about" },
      { name: "Our Team", href: "#team" },
      { name: "Careers", href: "#careers" },
      { name: "Alumni Network", href: "#alumni" },
    ],
    resources: [
      { name: "Blog", href: "/blog" },
      { name: "Gallery", href: "#gallery" },
      { name: "Success Stories", href: "#testimonials" },
      { name: "Downloads", href: "#downloads" },
    ],
    support: [
      { name: "Contact Us", href: "#contact" },
      { name: "FAQ", href: "#faq" },
      { name: "Application Help", href: "#help" },
      { name: "Student Portal", href: "#portal" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, name: "Facebook", url: "#" },
    { icon: Twitter, name: "Twitter", url: "#" },
    { icon: Instagram, name: "Instagram", url: "#" },
    { icon: Linkedin, name: "LinkedIn", url: "#" },
  ];

  // ✅ Helper to render internal vs section links
  const renderLink = (link: { name: string; href: string }) => {
    if (link.href.startsWith("#")) {
      return (
        <a
          href={link.href}
          className="text-muted-foreground hover:text-primary transition-colors text-sm"
        >
          {link.name}
        </a>
      );
    }
    return (
      <Link
        to={link.href}
        className="text-muted-foreground hover:text-primary transition-colors text-sm"
      >
        {link.name}
      </Link>
    );
  };

  return (
    <footer className="bg-card border-t border-border scroll-smooth">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Code className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary">UBa Tech Camp</h3>
                <p className="text-sm text-muted-foreground">2025</p>
              </div>
            </div>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Transforming lives through technology education. Join Cameroon's
              premier tech bootcamp and launch your career in the digital
              economy.
            </p>

            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>University of Bamenda, Bambili</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>+256 700 123 456</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span>info@ubatechcamp.ug</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-semibold text-foreground mb-4 capitalize">
                {section}
              </h4>
              <ul className="space-y-2">
                {links.map((link, index) => (
                  <li key={index}>{renderLink(link)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        {/* ✅ Newsletter Section (React Query integrated) */}
        <div className="text-center mb-8">
          <h4 className="font-semibold text-foreground mb-2">
            Stay Updated with UBa Tech Camp
          </h4>
          <p className="text-muted-foreground text-sm mb-4">
            Subscribe to get the latest tech insights, program launches, and event updates.
          </p>

          {!isSubscribed ? (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
            >
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 border border-border rounded-md text-sm"
              />
              <Button
                type="submit"
                disabled={isPending}
                className="sm:px-6"
              >
                {isPending ? "Subscribing..." : "Subscribe"}
              </Button>
            </form>
          ) : (
            <div className="flex flex-col items-center space-y-2 text-green-600">
              <CheckCircle className="w-6 h-6" />
              <p className="text-sm font-medium">
                You're subscribed! Check your inbox for updates.
              </p>
            </div>
          )}
        </div>

        <Separator className="my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-muted-foreground">
            © {currentYear} UBa Tech Camp. All rights reserved.
          </div>

          <div className="flex space-x-4">
            {socialLinks.map((social, index) => (
              <Button
                key={index}
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0"
                asChild
              >
                <a href={social.url} aria-label={social.name}>
                  <social.icon className="w-4 h-4" />
                </a>
              </Button>
            ))}
          </div>

          <div className="flex space-x-6 text-sm">
            <a
              href="#privacy"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
