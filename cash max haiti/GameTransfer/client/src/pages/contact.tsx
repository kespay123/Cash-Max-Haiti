import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/lib/language-context";
import { apiRequest } from "@/lib/queryClient";
import { 
  MessageCircle, 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  Clock,
  AlertTriangle,
  CheckCircle
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
}

export default function ContactPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    priority: 'medium'
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactForm) => {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'support',
          ...data,
          timestamp: new Date().toISOString()
        }),
      });
      if (!response.ok) {
        throw new Error('Failed to send message');
      }
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "✅ " + t.success,
        description: t.messageReceived,
      });
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        priority: 'medium'
      });
    },
    onError: (error: any) => {
      toast({
        title: "❌ " + t.error,
        description: error.message || "Pa ka voye mesaj lan",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "❌ " + t.error,
        description: "Tanpri ranpli tout jaden ki obligatwa yo",
        variant: "destructive",
      });
      return;
    }
    contactMutation.mutate(formData);
  };

  const handleInputChange = (field: keyof ContactForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  const getPriorityIcon = (priority: string) => {
    switch(priority) {
      case 'urgent': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'high': return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case 'medium': return <MessageCircle className="h-4 w-4 text-blue-500" />;
      case 'low': return <CheckCircle className="h-4 w-4 text-green-500" />;
      default: return <MessageCircle className="h-4 w-4 text-blue-500" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-foreground">
          {t.contactUs} 📞
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Gen pwoblèm? Bezwen èd? Nou la pou ou! Kontakte nou ak n ap reponn ou nan mwens pase 24 èdtan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Contact Information */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                Enfòmasyon Kontak
              </CardTitle>
              <CardDescription>
                Jwenn nou nan plizyè fason
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                <Phone className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold">Telefòn</h4>
                  <p className="text-sm text-muted-foreground">+509 1234-5678</p>
                  <p className="text-xs text-muted-foreground">24/7 Sipò</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                <Mail className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <p className="text-sm text-muted-foreground">support@cashmaxhaiti.com</p>
                  <p className="text-xs text-muted-foreground">Reponn nan 2-4 èdtan</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                <MapPin className="h-5 w-5 text-purple-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold">Biwo</h4>
                  <p className="text-sm text-muted-foreground">Port-au-Prince, Haiti</p>
                  <p className="text-xs text-muted-foreground">Lendi - Vandredi: 8AM - 6PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                <Clock className="h-5 w-5 text-orange-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold">Èdtan Reponn</h4>
                  <p className="text-sm text-muted-foreground">Ijan: 30 minit - 2 èdtan</p>
                  <p className="text-xs text-muted-foreground">Normal: 2-24 èdtan</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-primary" />
                {t.reportProblem}
              </CardTitle>
              <CardDescription>
                Dekri pwoblèm ou an ak nou pral ede ou rezoud li
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Personal Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">{t.fullName} *</Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange('name')}
                      placeholder="Non konple ou"
                      required
                      data-testid="input-contact-name"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">{t.phone}</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange('phone')}
                      placeholder="+509 1234-5678"
                      data-testid="input-contact-phone"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">{t.email} *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange('email')}
                    placeholder="email@example.com"
                    required
                    data-testid="input-contact-email"
                  />
                </div>

                {/* Priority and Subject */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="priority">Priyorite</Label>
                    <select
                      id="priority"
                      value={formData.priority}
                      onChange={handleInputChange('priority')}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      data-testid="select-contact-priority"
                    >
                      <option value="low">Pa Ijan (24-48h)</option>
                      <option value="medium">Normal (2-24h)</option>
                      <option value="high">Wo (30min-2h)</option>
                      <option value="urgent">Ijan (15-30min)</option>
                    </select>
                  </div>
                  
                  <div className="md:col-span-2">
                    <Label htmlFor="subject">Sijè *</Label>
                    <Input
                      id="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleInputChange('subject')}
                      placeholder="Ki pwoblèm ou genyen?"
                      required
                      data-testid="input-contact-subject"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <Label htmlFor="message">{t.problemDescription} *</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={handleInputChange('message')}
                    placeholder="Dekri pwoblèm lan ak detay. Kisa ki pase? Kilè sa te rive? Ki etap yo ou te fè?"
                    rows={6}
                    required
                    data-testid="textarea-contact-message"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Tanpri bay nou detay yo pou nou ka ede ou pi vit
                  </p>
                </div>

                <Separator />

                {/* Submit Button */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    {getPriorityIcon(formData.priority)}
                    <span>Priyorite: {formData.priority}</span>
                  </div>
                  
                  <Button 
                    type="submit" 
                    disabled={contactMutation.isPending}
                    className="min-w-[120px]"
                    data-testid="button-contact-submit"
                  >
                    {contactMutation.isPending ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        K ap voye...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        {t.sendMessage}
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* FAQ Section */}
      <Card>
        <CardHeader>
          <CardTitle>Kesyon yo ki Mande Souvan 🤔</CardTitle>
          <CardDescription>
            Chèche reponn yo nan kesyon ki pi komen yo
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">Kijan pou m chanje mo de pase m?</h4>
                <p className="text-sm text-muted-foreground">Ale nan Pwofil ou a &gt; Sekirite &gt; Chanje Mo de Pase</p>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">Poukisa transfert mwen an pran tan?</h4>
                <p className="text-sm text-muted-foreground">Transfert yo ka pran 5-30 minit selon sèvis la ak peyi destinè a</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">Ki komisyon nou yo?</h4>
                <p className="text-sm text-muted-foreground">Komisyon yo varie selon tip tranzaksyon an. Ou ka wè detay yo nan chak paj.</p>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">Kijan pou m verifye kont mwen?</h4>
                <p className="text-sm text-muted-foreground">Nou pral voye ou yon kòd nan telefòn ou pou verifye kont ou a</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}