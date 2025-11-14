import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent } from "@/components/ui/card";
import { Smartphone, CreditCard, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ReferralCodeDialog } from "./ReferralCodeDialog";
import { api } from "@/lib/api";

type MobileProvider = "orange" | "mtn";

interface PaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  amount: string;        // for display only ("5,000 FRS")
  planTitle: string;     // for display only
  applicantName: string; // for display only
  registrationId: string | null;  
  planId: "registration" | "complete" | string; 
  paymentPlans?: { id: string; price: string }[]; // optional plan list
}

// Helper: convert display amount ("5,000 FRS") -> numeric cents
const toCents = (priceLabel: string) => {
  const digits = priceLabel.replace(/[^\d]/g, "");
  return Number(digits || 0);
};

export const PaymentDialog = ({
  open,
  onOpenChange,
  amount,
  planTitle,
  applicantName,
  registrationId,
  planId,
  paymentPlans = [],
}: PaymentDialogProps) => {
  const [paymentMethod, setPaymentMethod] = useState<MobileProvider>("orange");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showReferralDialog, setShowReferralDialog] = useState(false);
  const { toast } = useToast();

  const generateReferralCode = (fullName: string) => {
    const lastName = fullName.trim().split(" ").pop() || "USER";
    const randomDigits = Math.floor(10 + Math.random() * 90);
    return `${lastName.toUpperCase()}${randomDigits}`;
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!registrationId) {
      toast({ title: "Missing registration", description: "Please submit registration first.", variant: "destructive" });
      return;
    }

    if (!phoneNumber.trim()) {
      toast({ title: "Phone required", description: "Enter your Mobile Money number.", variant: "destructive" });
      return;
    }

    if (paymentMethod === "orange") {
      toast({ title: "Orange Money disabled", description: "Please select MTN Money.", variant: "destructive" });
      setPaymentMethod("mtn");
      return;
    }

    setIsProcessing(true);

    try {
      // Get plan price from paymentPlans or fallback to display amount
      const selPlan = paymentPlans.find(p => p.id === planId);
      const amount_cents = selPlan ? toCents(selPlan.price) : toCents(amount);

      const payload = {
        registration_id: registrationId,
        provider: paymentMethod,
        phone: phoneNumber.startsWith("237") ? phoneNumber : `237${phoneNumber}`, // normalize
        amount_cents,
        currency: "XAF",
        plan_id: planId,
      };

      console.log("Payment payload:", payload);

      await api.createMobilePayment(payload);

      toast({
        title: "Payment Initiated!",
        description: `Check your ${paymentMethod} phone for the prompt.`,
      });

      setPhoneNumber("");
      onOpenChange(false);
      setShowReferralDialog(true);
    } catch (err: any) {
      toast({ title: "Payment failed", description: err?.message || "Unable to start Mobile Money payment.", variant: "destructive" });
    } finally {
      setIsProcessing(false);
    }
  };
  

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] p-0">
        <ScrollArea className="max-h-[90vh]">
          <div className="p-6">
            <DialogHeader>
              <DialogTitle className="text-2xl flex items-center gap-2">
                <CreditCard className="w-6 h-6 text-primary" />
                Complete Payment
              </DialogTitle>
              <DialogDescription>
                Complete your registration by paying the {planTitle.toLowerCase()}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-4">
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="pt-6 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Applicant</span>
                    <span className="font-medium">{applicantName}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Registration ID</span>
                    <span className="font-mono text-xs">{registrationId || "—"}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Plan</span>
                    <span className="font-medium">{planTitle}</span>
                  </div>

                  <div className="border-t pt-3 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold">Total Amount</span>
                      <span className="text-2xl font-bold text-primary">{amount}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <form onSubmit={handlePayment} className="space-y-6">
                <div>
                  <Label className="text-base mb-4 block">Select Payment Method</Label>
                  <RadioGroup value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as MobileProvider)} className="grid grid-cols-2 gap-4">
                    {["orange", "mtn"].map((method) => (
                      <div key={method}>
                        <RadioGroupItem value={method} id={method} className="peer sr-only" />
                        <Label
                          htmlFor={method}
                          className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                        >
                          <div className="flex flex-col items-center gap-2">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${method === "orange" ? "bg-orange-500" : "bg-yellow-500"}`}>
                              <Smartphone className="w-6 h-6 text-white" />
                            </div>
                            <span className="font-semibold">{method === "orange" ? "Orange Money" : "MTN Money"}</span>
                          </div>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div>
                  <Label htmlFor="phoneNumber">{paymentMethod === "orange" ? "Orange Money" : "MTN Money"} Number *</Label>
                  <Input
                    id="phoneNumber"
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="237 6xx xxx xxx"
                    required
                    className="mt-2"
                  />
                  <p className="text-sm text-muted-foreground mt-2">You will receive a payment prompt on this number</p>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                  {["Secure payment processing", "Instant confirmation", "24/7 support available"].map((txt, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>{txt}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1" disabled={isProcessing}>Cancel</Button>
                  <Button type="submit" className="flex-1" disabled={isProcessing}>{isProcessing ? "Processing..." : `Pay ${amount}`}</Button>
                </div>
              </form>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>

      <ReferralCodeDialog
        open={showReferralDialog}
        onOpenChange={setShowReferralDialog}
        referralCode={generateReferralCode(applicantName)}
        applicantName={applicantName}
      />
    </Dialog>
  );
  
};
