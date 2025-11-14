import React, { useState } from "react";
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, DollarSign, CreditCard } from "lucide-react";

import { PaymentDialog } from "@/components/PaymentDialog";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { toast } from "sonner";

const programs = [
  "Web Development","Mobile App Development","Data Science & AI","Database Engineering",
  "Software Engineering","UI/UX Design","Microsoft Office","Data Analysis"
];

const paymentPlans = [
  {
    id: "registration",
    title: "Registration Fee",
    price: "5,000 FRS",
    description: "Initial registration fee to secure your spot",
    features: [
      "Application processing",
      "Assessment test access",
      "Profile creation",
      "Priority consideration",
    ],
  },
  {
    id: "complete",
    title: "Complete Program",
    price: "50,000 FRS",
    popular: true,
    description: "Full program fee with all benefits included",
    features: [
      "8-week intensive training",
      "All course materials",
      "Expert mentorship",
      "Career support",
      "Certificate of completion",
      "Lifetime community access",
    ],
  },
];

const education_Levels = ["High School","Undergrad","Graduate","Postgraduate","Other"];

// Optional helper
async function lookupRegistrationByEmail(email: string): Promise<{ id?: string } | null> {
  try {
    const res = await fetch(
      `http://localhost:8080/api/registrations?email=${encodeURIComponent(email)}`,
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      }
    );
    if (!res.ok) return null;
    const data = await res.json().catch(() => null);
    return data ?? null;
  } catch {
    return null;
  }
}

export const RegistrationSection: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "", email: "", phone: "",
    institution: "", fieldOfStudy: "", program: "",
    experience: "", motivation: "", referralCode: "",
    age: "", educationLevel: ""
  });

  const [selectedPlan, setSelectedPlan] = useState<string>("registration");
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [registrationId, setRegistrationId] = useState<string>("");

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId);
    toast.success(`Payment Plan Selected: ${paymentPlans.find(p=>p.id===planId)?.title}`);
  };

  const handleInputChange = (field: string, value: string) =>
    setFormData(prev => ({ ...prev, [field]: value }));

  // Keep the mutation object whole (no destructuring of isLoading/isPending)
  const registrationMutation = useMutation({
    mutationFn: api.createRegistration,
    onSuccess: (reg: any) => {
      if (reg?.id) setRegistrationId(String(reg.id));
      setShowPaymentDialog(true);
      toast.success("Registration submitted! Continue to payment…");
    },
    onError: async (err: any) => {
      const status = err?.status ?? err?.response?.status;
      if (status === 409) {
        setRegistrationId("");
        setShowPaymentDialog(true);
        toast.info("Email already registered — continue to payment.");
        return;
      }
      toast.error(err?.message || "Failed to register");
    },
  });

  // Version-agnostic "submitting" flag:
   const isSubmitting = Boolean(
    (registrationMutation as any)?.isPending ||
    (registrationMutation as any)?.isLoading ||
    (registrationMutation as any)?.status === "loading" ||
    (registrationMutation as any)?.status === "pending"
  );


  const submitRegistration = registrationMutation.mutate;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!formData.fullName.trim()) return toast.error("Please enter your full name");
    if (!formData.email.trim()) return toast.error("Please enter your email");
    if (!formData.phone.trim()) return toast.error("Please enter your phone number");
    if (!formData.program) return toast.error("Please select a program");
    if (!formData.educationLevel) return toast.error("Please select your education level");
    if (!formData.motivation.trim()) return toast.error("Please add your motivation");
    if (!formData.age || isNaN(Number(formData.age))) return toast.error("Please enter your age");
    if (!selectedPlan) return toast.error("Please select a payment plan before submitting.");

    submitRegistration({
      full_name: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      institution: formData.institution || null,
      field_of_study: formData.fieldOfStudy || null,
      program: formData.program,
      experience: formData.experience || null,
      motivation: formData.motivation.trim(),
      referral_code: formData.referralCode || null,
      payment_plan: selectedPlan,
      age: Number(formData.age),
      education_level: formData.educationLevel,
    });
  };

  return (
    <section id="registration" className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary text-primary">Join Us</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Register for Tech Camp 2025
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Take the first step towards your tech career. Limited spots available for our intensive 8-week program.
          </p>
        </div>

        {/* Payment Plans */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Payment Plans Available</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose the payment option that works best for you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {paymentPlans.map(plan => (
              <Card
                key={plan.id}
                className={`floating-card cursor-pointer transition-all hover:scale-105 ${
                  selectedPlan === plan.id ? "ring-2 ring-primary" : ""
                } ${plan.popular ? "border-primary border-2" : ""}`}
                onClick={() => handlePlanSelect(plan.id)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{plan.title}</CardTitle>
                      <CardDescription>{plan.description}</CardDescription>
                    </div>
                    {plan.popular && <Badge className="bg-primary text-white">Popular</Badge>}
                  </div>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-primary">{plan.price}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start">
                        <CheckCircle className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full mt-6"
                    variant={selectedPlan === plan.id ? "default" : "outline"}
                  >
                    <CreditCard className="w-4 h-4 mr-2" />
                    {selectedPlan === plan.id ? "Selected" : "Select Plan"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="floating-card">
              <CardHeader>
                <CardTitle className="text-2xl">Application Form</CardTitle>
                <p className="text-muted-foreground">
                  Tell us about yourself and why you want to join UBa Tech Camp
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange("fullName", e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="institution">Institution/University</Label>
                      <Input
                        id="institution"
                        value={formData.institution}
                        onChange={(e) => handleInputChange("institution", e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Age + Education */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="age">Age *</Label>
                      <Input
                        id="age"
                        type="number"
                        value={formData.age}
                        onChange={(e) => handleInputChange("age", e.target.value)}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="educationLevel">Education Level *</Label>
                      <Select
                        value={formData.educationLevel}
                        onValueChange={(v) => handleInputChange("educationLevel", v)}
                      >
                        <SelectTrigger id="educationLevel">
                          <SelectValue placeholder="Select education level" />
                        </SelectTrigger>
                        <SelectContent>
                          {education_Levels.map(lvl => (
                            <SelectItem key={lvl} value={lvl}>{lvl}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="fieldOfStudy">Field of Study</Label>
                      <Input
                        id="fieldOfStudy"
                        value={formData.fieldOfStudy}
                        onChange={(e) => handleInputChange("fieldOfStudy", e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="program">Preferred Program *</Label>
                      <Select
                        value={formData.program}
                        onValueChange={(v) => handleInputChange("program", v)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a program" />
                        </SelectTrigger>
                        <SelectContent>
                          {programs.map((p) => (<SelectItem key={p} value={p}>{p}</SelectItem>))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="experience">Programming Experience</Label>
                    <Select
                      value={formData.experience}
                      onValueChange={(v) => handleInputChange("experience", v)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select your experience level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Complete Beginner</SelectItem>
                        <SelectItem value="some">Some Experience</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="motivation">Why do you want to join UBa Tech Camp? *</Label>
                    <Textarea
                      id="motivation"
                      value={formData.motivation}
                      onChange={(e) => handleInputChange("motivation", e.target.value)}
                      placeholder="Tell us about your goals and motivation..."
                      rows={4}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="referralCode">Referral Code (Optional)</Label>
                    <Input
                      id="referralCode"
                      value={formData.referralCode}
                      onChange={(e) => handleInputChange("referralCode", e.target.value)}
                    />
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Submit Application"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="floating-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-primary" />
                  Important Dates
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-medium">Application Deadline</p>
                  <p className="text-muted-foreground">March 31, 2025</p>
                </div>
                <div>
                  <p className="font-medium">Selection Results</p>
                  <p className="text-muted-foreground">April 15, 2025</p>
                </div>
                <div>
                  <p className="font-medium">Program Starts</p>
                  <p className="text-muted-foreground">June 1, 2025</p>
                </div>
              </CardContent>
            </Card>

            <Card className="floating-card bg-primary/10 border-primary">
              <CardHeader>
                <CardTitle className="flex items-center text-primary">
                  <DollarSign className="w-5 h-5 mr-2" />
                  Selected Plan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold mb-2 text-foreground">
                  {paymentPlans.find((p) => p.id === selectedPlan)?.price}
                </div>
                <p className="text-sm text-muted-foreground">
                  {paymentPlans.find((p) => p.id === selectedPlan)?.title}
                </p>
                <Badge className="mt-3 bg-green-500 text-white">Plan Selected</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Payment Dialog */}
      <PaymentDialog
        open={showPaymentDialog}
        onOpenChange={setShowPaymentDialog}
        amount={paymentPlans.find((p) => p.id === selectedPlan)?.price || "5,000 FRS"}
        planTitle={paymentPlans.find((p) => p.id === selectedPlan)?.title || "Registration Fee"}
        applicantName={formData.fullName}
        registrationId={registrationId}
        planId={selectedPlan}
        // email={formData.email} // optional if your dialog resolves by email when ID missing
      />
    </section>
  );
};
