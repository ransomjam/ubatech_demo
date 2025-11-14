import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Mail, CheckCircle, Bell, Newspaper } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { toast } from "sonner";

export const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  // ✅ React Query mutation to handle newsletter subscription
  const { mutate: subscribe, isPending } = useMutation({
    mutationFn: api.subscribeNewsletter,
    onSuccess: (data: any) => {
      if (data?.alreadySubscribed) {
        toast.info("You're already subscribed!");
      } else {
        toast.success("Subscribed!");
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
      marketing_consent: false
    });
  };

  const benefits = [
    "Weekly tech industry insights",
    "Early access to new programs",
    "Exclusive alumni success stories",
    "Career opportunities & job alerts",
    "Free resources & learning materials",
    "Community events & workshops",
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <Card className="floating-card bg-gradient-to-br from-primary to-primary-hover text-white border-0">
          <CardHeader className="text-center pb-8">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <Badge
              variant="secondary"
              className="mb-4 bg-white/20 text-white border-white/30"
            >
              Stay Connected
            </Badge>
            <CardTitle className="text-3xl md:text-4xl font-bold mb-4">
              Get the Latest Updates
            </CardTitle>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Join our newsletter and stay informed about new programs, tech
              trends, and success stories from the UBa Tech Camp community.
            </p>
          </CardHeader>

          <CardContent className="space-y-8">
            {/* Newsletter Form */}
            {!isSubscribed ? (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
              >
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-white/10 border-white/30 text-white placeholder:text-white/70"
                />
                <Button
                  type="submit"
                  disabled={isPending}
                  className="bg-white text-primary hover:bg-white/90 font-medium"
                >
                  {isPending ? "Subscribing..." : "Subscribe"}
                </Button>
              </form>
            ) : (
              <div className="text-center">
                <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-300" />
                <h3 className="text-xl font-bold mb-2">You're all set!</h3>
                <p className="text-white/90">
                  Thank you for subscribing. You’ll now receive our latest news
                  and tech updates.
                </p>
              </div>
            )}

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
              <div className="space-y-4">
                <h4 className="text-lg font-semibold flex items-center">
                  <Newspaper className="w-5 h-5 mr-2" />
                  What You'll Get
                </h4>
                <div className="space-y-2">
                  {benefits.slice(0, 3).map((benefit, index) => (
                    <div
                      key={index}
                      className="flex items-center text-white/90"
                    >
                      <CheckCircle className="w-4 h-4 mr-2 text-green-300" />
                      <span className="text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-semibold flex items-center">
                  <Bell className="w-5 h-5 mr-2" />
                  Exclusive Access
                </h4>
                <div className="space-y-2">
                  {benefits.slice(3).map((benefit, index) => (
                    <div
                      key={index}
                      className="flex items-center text-white/90"
                    >
                      <CheckCircle className="w-4 h-4 mr-2 text-green-300" />
                      <span className="text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer note */}
            <div className="text-center pt-8 border-t border-white/20">
              <p className="text-sm text-white/70">
                We respect your privacy. Unsubscribe at any time. <br />
                Join 5,000+ subscribers who trust us with their inbox.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
