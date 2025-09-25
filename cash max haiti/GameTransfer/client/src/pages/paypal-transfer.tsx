import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { ArrowLeft, DollarSign, Users, Globe, Clock, Shield } from "lucide-react";
import { Link } from "wouter";

export default function PayPalTransferPage() {
  const [amount, setAmount] = useState("");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [receiverName, setReceiverName] = useState("");
  const [receiverEmail, setReceiverEmail] = useState("");
  const [receiverCountry, setReceiverCountry] = useState("");
  const [purpose, setPurpose] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: user } = useQuery<any>({
    queryKey: ["/api/user"],
  });

  const { data: commissionSettings } = useQuery<any[]>({
    queryKey: ["/api/commission-settings"],
  });

  const transferMutation = useMutation({
    mutationFn: async (data: any) => {
      if (!user?.id) throw new Error("User not found");
      
      return apiRequest("POST", "/api/transactions", {
        userId: user.id,
        type: "transfer",
        amount: parseFloat(data.amount),
        description: `PayPal transfer - $${data.amount} USD to ${data.receiverEmail}`,
        details: {
          service: "PayPal",
          senderName: data.senderName,
          senderEmail: data.senderEmail,
          receiverName: data.receiverName,
          receiverEmail: data.receiverEmail,
          receiverCountry: data.receiverCountry,
          purpose: data.purpose,
          estimatedTime: "Instantly"
        }
      });
    },
    onSuccess: () => {
      toast({
        title: "✅ Transferans Kòmanse",
        description: "PayPal transferans ou a trete ak siksè.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      // Reset form
      setAmount("");
      setSenderName("");
      setSenderEmail("");
      setReceiverName("");
      setReceiverEmail("");
      setReceiverCountry("");
      setPurpose("");
    },
    onError: (error: any) => {
      toast({
        title: "❌ Transferans Echwe",
        description: error.message || "Pa ka trete transferans lan",
        variant: "destructive",
      });
    },
  });

  const getCommissionRate = () => {
    const setting = commissionSettings?.find(s => s.type === "transfer");
    return setting ? parseFloat(setting.rate) : 3.5;
  };

  const calculateFees = () => {
    const transferAmount = parseFloat(amount) || 0;
    const commissionRate = getCommissionRate();
    const commission = transferAmount * (commissionRate / 100);
    const paypalFee = transferAmount * 0.029 + 0.49; // PayPal standard fee
    const total = transferAmount + commission + paypalFee;
    
    return { commission, paypalFee, total };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || !senderName || !senderEmail || !receiverName || !receiverEmail || !receiverCountry) {
      toast({
        title: "❌ Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    if (parseFloat(amount) < 1) {
      toast({
        title: "❌ Minimum Amount",
        description: "Minimum transfer amount is $1 USD",
        variant: "destructive",
      });
      return;
    }

    if (parseFloat(amount) > 10000) {
      toast({
        title: "❌ Maximum Amount",
        description: "Maximum transfer amount is $10,000 USD per transaction",
        variant: "destructive",
      });
      return;
    }

    const totalCost = calculateFees().total;
    if (user?.balance < totalCost) {
      toast({
        title: "❌ Insufficient Balance",
        description: `You need $${totalCost.toFixed(2)} USD for this transfer`,
        variant: "destructive",
      });
      return;
    }

    transferMutation.mutate({
      amount,
      senderName,
      senderEmail,
      receiverName,
      receiverEmail,
      receiverCountry,
      purpose,
    });
  };

  const countries = [
    "Haiti", "Dominican Republic", "United States", "Canada", "France", 
    "Germany", "United Kingdom", "Italy", "Spain", "Mexico", "Brazil",
    "Colombia", "Jamaica", "Bahamas", "Trinidad and Tobago", "Australia",
    "Netherlands", "Belgium", "Sweden", "Norway", "Denmark", "Switzerland"
  ];

  const { commission, paypalFee, total } = calculateFees();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/transfer">
            <Button variant="outline" size="sm" data-testid="button-back">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retounen
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">PayPal</h1>
            <p className="text-muted-foreground">Voye lajan yo nan mond antye ak PayPal 🌍</p>
          </div>
        </div>
        <div className="bg-blue-500 text-white px-4 py-2 rounded-lg font-bold">
          💳 PayPal
        </div>
      </div>

      {/* Service Features */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm font-medium">Instant</p>
                <p className="text-xs text-muted-foreground">Real-time</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Globe className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm font-medium">200+ Countries</p>
                <p className="text-xs text-muted-foreground">Global reach</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm font-medium">Buyer Protection</p>
                <p className="text-xs text-muted-foreground">Secure platform</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm font-medium">400M+ Users</p>
                <p className="text-xs text-muted-foreground">Trusted worldwide</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Transfer Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>💸 Voye Lajan ak PayPal</CardTitle>
              <CardDescription>
                Voye lajan yo nan mond antye ak sekirite ak PayPal
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Transfer Amount */}
                <div className="space-y-2">
                  <Label htmlFor="amount">Kantite pou Voye (USD) *</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    min="1"
                    max="10000"
                    step="0.01"
                    data-testid="input-amount"
                  />
                  <p className="text-xs text-muted-foreground">Limit: $1 - $10,000 USD per transaction</p>
                </div>

                {/* Sender Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">👤 Enfomasyon Ekspèditè</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="senderName">Non Konplè Ekspèditè *</Label>
                      <Input
                        id="senderName"
                        placeholder="Non ak Siyati"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        data-testid="input-sender-name"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="senderEmail">Email PayPal Ekspèditè *</Label>
                      <Input
                        id="senderEmail"
                        type="email"
                        placeholder="ekspedite@example.com"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        data-testid="input-sender-email"
                      />
                    </div>
                  </div>
                </div>

                {/* Receiver Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">🎯 Enfomasyon Destinatè</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="receiverName">Non Konplè Destinatè *</Label>
                      <Input
                        id="receiverName"
                        placeholder="Non ak Siyati"
                        value={receiverName}
                        onChange={(e) => setReceiverName(e.target.value)}
                        data-testid="input-receiver-name"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="receiverEmail">Email PayPal Destinatè *</Label>
                      <Input
                        id="receiverEmail"
                        type="email"
                        placeholder="destinatè@example.com"
                        value={receiverEmail}
                        onChange={(e) => setReceiverEmail(e.target.value)}
                        data-testid="input-receiver-email"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="receiverCountry">Peyi Destinatè *</Label>
                    <Select value={receiverCountry} onValueChange={setReceiverCountry}>
                      <SelectTrigger data-testid="select-receiver-country">
                        <SelectValue placeholder="Chwazi peyi an" />
                      </SelectTrigger>
                      <SelectContent>
                        {countries.map(country => (
                          <SelectItem key={country} value={country}>
                            {country}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Transfer Purpose */}
                <div className="space-y-2">
                  <Label htmlFor="purpose">Rezon Transferans</Label>
                  <Select value={purpose} onValueChange={setPurpose}>
                    <SelectTrigger data-testid="select-purpose">
                      <SelectValue placeholder="Chwazi rezon an (opsyonèl)" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="family_support">Sipò Fanmi</SelectItem>
                      <SelectItem value="education">Edikasyon</SelectItem>
                      <SelectItem value="medical">Medikal</SelectItem>
                      <SelectItem value="business">Biznis</SelectItem>
                      <SelectItem value="personal">Pèsonèl</SelectItem>
                      <SelectItem value="other">Lòt</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white"
                  disabled={transferMutation.isPending}
                  data-testid="button-send-transfer"
                >
                  {transferMutation.isPending ? "Ka Trete..." : "🚀 Voye Transferans la"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Transfer Summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>📋 Rezime Transferans</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Kantite:</span>
                <span className="font-medium">${parseFloat(amount || "0").toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-muted-foreground">Komisyon CashMax:</span>
                <span className="font-medium">${commission.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-muted-foreground">PayPal Fee:</span>
                <span className="font-medium">${paypalFee.toFixed(2)}</span>
              </div>
              
              <hr />
              
              <div className="flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span>${total.toFixed(2)} USD</span>
              </div>
              
              {user && (
                <div className="mt-4 p-3 bg-muted rounded-lg">
                  <div className="flex justify-between text-sm">
                    <span>Balans Yo:</span>
                    <span className={parseFloat(user.balance || "0") >= total ? "text-green-600" : "text-red-600"}>
                      ${parseFloat(user.balance || "0").toFixed(2)} USD
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Info Card */}
          <Card>
            <CardHeader>
              <CardTitle>ℹ️ Enfomasyon Enpòtan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p>• Destinatè a va resevwa lajan an imedyatman</p>
              <p>• Li va jwenn li nan kont PayPal li</p>
              <p>• Destinatè a bezwen gen kont PayPal</p>
              <p>• Nou pral voye konfirmasyon nan email yo</p>
              <p>• Support: 24/7 ak CashMax Haiti</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}