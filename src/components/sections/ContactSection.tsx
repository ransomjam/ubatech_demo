import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Linkedin, Send } from "lucide-react";
import { ChatDialog } from "@/components/ChatDialog";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { toast } from "sonner";

const contactFormSchema = z.object({
  name: z.string().trim().min(2, { message: "Name must be at least 2 characters" }).max(100, { message: "Name must be less than 100 characters" }),
  email: z.string().trim().email({ message: "Invalid email address" }).max(255, { message: "Email must be less than 255 characters" }),
  subject: z.string().trim().min(1, { message: "Subject is required" }).max(200, { message: "Subject must be less than 200 characters" }),
  message: z.string().trim().min(10, { message: "Message must be at least 10 characters" }).max(1000, { message: "Message must be less than 1000 characters" }),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export const ContactSection = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { mutate: sendContact } = useMutation({
  mutationFn: api.sendContact,
  onSuccess: () => {
    toast.success("Message sent!");
    reset(); // clears the form after successful submission
  },
  onError: (e: any) => toast.error(e.message || "Failed to send message"),
});

 

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = (data: ContactFormData) => {
  sendContact({
    name: data.name,
    email: data.email,
    subject: data.subject,
    message: data.message,
  });
};


  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["The University of Bamenda", "Bambili, Cameroon"],
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["+237 670628544", "+237 676051976", "Mon-Fri: 8AM-6PM"],
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["info@ubatechcamp.com", "admissions@ubatechcamp.com", "Kennemarius.10@gmail.com"],
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: ["Monday - Friday: 8AM - 6PM", "Saturday: 9AM - 2PM", "Sunday: Closed"],
    },
  ];

  const socialLinks = [
    { icon: Facebook, name: "Facebook", url: "#" },
    { icon: Twitter, name: "Twitter", url: "#" },
    { icon: Instagram, name: "Instagram", url: "#" },
    { icon: Linkedin, name: "LinkedIn", url: "#" },
  ];
  

  return (
    <section id="contact" className="py-12 md:py-16 lg:py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12 md:mb-16">
          <Badge variant="outline" className="mb-4 border-primary text-primary">
            Get In Touch
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Contact UBa Tech Camp
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Have questions about our programs? Need help with your application? 
            We're here to help you start your tech journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {contactInfo.map((item, index) => (
              <Card key={index} className="floating-card">
                <CardHeader className="pb-3 md:pb-4">
                  <div className="flex items-center space-x-2 md:space-x-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
                    </div>
                    <CardTitle className="text-base md:text-lg">{item.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1 md:space-y-2">
                    {item.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-sm md:text-base text-muted-foreground">
                        {detail}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Actions & Social */}
          <div className="space-y-6">
            <Card className="floating-card">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <p className="text-muted-foreground">
                  Ready to take the next step?
                </p>
              </CardHeader>
              <CardContent className="space-y-3 md:space-y-4">
                <Button className="w-full" size="lg">
                  Register Now
                </Button>
                <Button variant="outline" className="w-full" size="lg">
                  Download Brochure
                </Button>
                <Button variant="outline" className="w-full" size="lg">
                  Schedule a Visit
                </Button>
              </CardContent>
            </Card>

            <Card className="floating-card">
              <CardHeader>
                <CardTitle>Follow Us</CardTitle>
                <p className="text-muted-foreground">
                  Stay connected on social media
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {socialLinks.map((social, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="flex items-center justify-center space-x-2"
                    >
                      <social.icon className="w-4 h-4" />
                      <span>{social.name}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="floating-card">
              <CardContent className="p-0">
                <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl p-6">
                  <div className="text-center">
                    <h3 className="text-xl font-bold mb-2">Need Help?</h3>
                    <p className="text-muted-foreground mb-4">
                      Our admissions team is ready to answer all your questions about 
                      programs, scholarships, and career opportunities.
                    </p>
                    <Button 
                      className="w-full"
                      onClick={() => setChatOpen(true)}
                    >
                      Chat with Us
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Contact Form */}
        <div className="mt-16">
          <Card className="floating-card max-w-4xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Send Us a Message</CardTitle>
              <p className="text-muted-foreground">
                Fill out the form below and we'll get back to you within 24 hours
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      {...register("name")}
                      className={errors.name ? "border-destructive" : ""}
                    />
                    {errors.name && (
                      <p className="text-sm text-destructive">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      {...register("email")}
                      className={errors.email ? "border-destructive" : ""}
                    />
                    {errors.email && (
                      <p className="text-sm text-destructive">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject *</Label>
                  <Input
                    id="subject"
                    placeholder="What is this regarding?"
                    {...register("subject")}
                    className={errors.subject ? "border-destructive" : ""}
                  />
                  {errors.subject && (
                    <p className="text-sm text-destructive">{errors.subject.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us more about your inquiry..."
                    rows={6}
                    {...register("message")}
                    className={errors.message ? "border-destructive" : ""}
                  />
                  {errors.message && (
                    <p className="text-sm text-destructive">{errors.message.message}</p>
                  )}
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full md:w-auto"
                  disabled={isSubmitting}
                >
                  <Send className="w-4 h-4 mr-2" />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <ChatDialog open={chatOpen} onOpenChange={setChatOpen} />

        {/* Map Placeholder */}
        <div className="mt-16">
          <Card className="floating-card">
            <CardContent className="p-0">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Find Us on Campus</h3>
                  <p className="text-muted-foreground">
                    Interactive map will be available soon
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};