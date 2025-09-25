import { useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Smartphone, Shield, ArrowLeft, Clock } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface SendCodeResponse {
  success: boolean;
  message: string;
  code?: string; // For demo mode
  expiresAt?: string;
}

interface VerifyCodeResponse {
  success: boolean;
  message: string;
  user: any;
}

export default function PhoneVerificationPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const queryClient = useQueryClient();

  const [step, setStep] = useState<'phone' | 'verify'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [codeExpiry, setCodeExpiry] = useState<Date | null>(null);

  // Send verification code mutation
  const sendCodeMutation = useMutation({
    mutationFn: async (phone: string) => {
      const response = await apiRequest('POST', '/api/phone/send-code', { phone });
      return await response.json() as SendCodeResponse;
    },
    onSuccess: (data) => {
      setIsCodeSent(true);
      setStep('verify');
      if (data.expiresAt) {
        setCodeExpiry(new Date(data.expiresAt));
      }
      toast({
        title: t.success,
        description: data.message || t.codeSent,
      });
      
      // In demo mode, show the code in toast for testing
      if (data.code) {
        toast({
          title: "Demo Code",
          description: `Your verification code is: ${data.code}`,
          variant: "default",
        });
      }
    },
    onError: (error: any) => {
      toast({
        title: t.error,
        description: error.message || t.error,
        variant: "destructive",
      });
    },
  });

  // Verify code mutation
  const verifyCodeMutation = useMutation({
    mutationFn: async (code: string) => {
      const response = await apiRequest('POST', '/api/phone/verify', { code });
      return await response.json() as VerifyCodeResponse;
    },
    onSuccess: (data) => {
      toast({
        title: t.success,
        description: data.message || t.phoneVerified,
      });
      
      // Invalidate user query to refresh data
      queryClient.invalidateQueries({ queryKey: ['/api/user'] });
      
      // Navigate to profile or home
      navigate('/profile');
    },
    onError: (error: any) => {
      toast({
        title: t.error,
        description: error.message || t.invalidCode,
        variant: "destructive",
      });
    },
  });

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber.trim()) {
      toast({
        title: t.error,
        description: "Phone number is required",
        variant: "destructive",
      });
      return;
    }
    sendCodeMutation.mutate(phoneNumber.trim());
  };

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!verificationCode.trim()) {
      toast({
        title: t.error,
        description: "Verification code required",
        variant: "destructive",
      });
      return;
    }
    if (verificationCode.length !== 6) {
      toast({
        title: t.error,
        description: t.invalidCode,
        variant: "destructive",
      });
      return;
    }
    verifyCodeMutation.mutate(verificationCode.trim());
  };

  const formatTimeRemaining = () => {
    if (!codeExpiry) return '';
    const now = new Date();
    const diff = codeExpiry.getTime() - now.getTime();
    if (diff <= 0) return t.codeExpired;
    
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <div className="bg-primary/10 p-3 rounded-full">
              <Shield className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-foreground">
            {t.phoneVerification}
          </h1>
          <p className="text-muted-foreground">
            {step === 'phone' ? t.enterPhoneNumber : t.enterCode}
          </p>
        </div>

        {step === 'phone' ? (
          // Step 1: Phone Number Entry
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="h-5 w-5" />
                {t.verifyPhone}
              </CardTitle>
              <CardDescription>
                We'll send a 6-digit verification code to your phone number
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSendCode} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="phone" data-testid="label-phone">
                    {t.phoneNumber}
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+509 1234 5678"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    disabled={sendCodeMutation.isPending}
                    data-testid="input-phone"
                    required
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full"
                  disabled={sendCodeMutation.isPending}
                  data-testid="button-send-code"
                >
                  {sendCodeMutation.isPending ? t.loading : t.sendCode}
                </Button>
              </form>
            </CardContent>
          </Card>
        ) : (
          // Step 2: Code Verification
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                {t.verifyCode}
              </CardTitle>
              <CardDescription>
                Enter the 6-digit code sent to {phoneNumber}
                {codeExpiry && (
                  <div className="flex items-center gap-1 mt-2 text-sm">
                    <Clock className="h-4 w-4" />
                    {formatTimeRemaining()}
                  </div>
                )}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleVerifyCode} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="code" data-testid="label-code">
                    {t.verificationCode}
                  </Label>
                  <Input
                    id="code"
                    type="text"
                    placeholder="123456"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    disabled={verifyCodeMutation.isPending}
                    data-testid="input-verification-code"
                    maxLength={6}
                    className="text-center text-2xl tracking-widest font-mono"
                    required
                  />
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    type="button"
                    variant="outline"
                    onClick={() => setStep('phone')}
                    disabled={verifyCodeMutation.isPending}
                    data-testid="button-back"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    {t.back}
                  </Button>
                  
                  <Button 
                    type="submit" 
                    className="flex-1"
                    disabled={verifyCodeMutation.isPending}
                    data-testid="button-verify-code"
                  >
                    {verifyCodeMutation.isPending ? t.loading : t.verify}
                  </Button>
                </div>

                <div className="text-center">
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => sendCodeMutation.mutate(phoneNumber)}
                    disabled={sendCodeMutation.isPending}
                    data-testid="button-resend-code"
                  >
                    {t.resendCode}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Skip option */}
        <div className="text-center">
          <Link to="/profile">
            <Button variant="ghost" data-testid="button-skip">
              {t.skipVerification}
            </Button>
          </Link>
        </div>

        {/* Home link */}
        <div className="text-center">
          <Link to="/">
            <Button variant="link" data-testid="link-home">
              {t.backToHome}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}