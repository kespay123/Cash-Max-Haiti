import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { ArrowLeft, DollarSign, Users, Globe, Clock, TrendingDown } from "lucide-react";
import { Link } from "wouter";

export default function WisePage() {
  const [amount, setAmount] = useState("");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [receiverName, setReceiverName] = useState("");
  const [receiverEmail, setReceiverEmail] = useState("");
  const [receiverCountry, setReceiverCountry] = useState("");
  const [receiverCurrency, setReceiverCurrency] = useState("");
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
        description: `Wise transfer - $${data.amount} USD to ${data.receiverEmail} in ${data.receiverCountry}`,
        details: {
          service: "Wise",
          senderName: data.senderName,
          senderEmail: data.senderEmail,
          receiverName: data.receiverName,
          receiverEmail: data.receiverEmail,
          receiverCountry: data.receiverCountry,
          receiverCurrency: data.receiverCurrency,
          purpose: data.purpose,
          estimatedTime: "1-2 business days"
        }
      });
    },
    onSuccess: () => {
      toast({
        title: "✅ Transferans Kòmanse",
        description: "Wise transferans ou a trete ak siksè.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      // Reset form
      setAmount("");
      setSenderName("");
      setSenderEmail("");
      setReceiverName("");
      setReceiverEmail("");
      setReceiverCountry("");
      setReceiverCurrency("");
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
    const wiseFee = Math.max(1.5, transferAmount * 0.006); // Minimum $1.50 or 0.6%
    const total = transferAmount + commission + wiseFee;
    
    return { commission, wiseFee, total };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || !senderName || !senderEmail || !receiverName || !receiverEmail || !receiverCountry || !receiverCurrency) {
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

    if (parseFloat(amount) > 1000000) {
      toast({
        title: "❌ Maximum Amount",
        description: "Maximum transfer amount is $1,000,000 USD per transaction",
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
      receiverCurrency,
      purpose,
    });
  };

  const countries = [
    { name: "Haiti", currency: "HTG" },
    { name: "Dominican Republic", currency: "DOP" },
    { name: "United States", currency: "USD" },
    { name: "Canada", currency: "CAD" },
    { name: "France", currency: "EUR" },
    { name: "Germany", currency: "EUR" },
    { name: "United Kingdom", currency: "GBP" },
    { name: "Italy", currency: "EUR" },
    { name: "Spain", currency: "EUR" },
    { name: "Mexico", currency: "MXN" },
    { name: "Brazil", currency: "BRL" },
    { name: "Colombia", currency: "COP" },
    { name: "Jamaica", currency: "JMD" },
    { name: "Australia", currency: "AUD" },
    { name: "Japan", currency: "JPY" }
  ];

  const { commission, wiseFee, total } = calculateFees();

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
            <h1 className="text-3xl font-bold text-foreground">Wise</h1>
            <p className="text-muted-foreground">Transfert entènasyonal ak pri ki pi bon 💰</p>
          </div>
        </div>
        <div className="bg-green-500 text-white px-4 py-2 rounded-lg font-bold">
          🌍 Wise
        </div>
      </div>

      {/* Service Features */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <TrendingDown className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm font-medium">Low Fees</p>
                <p className="text-xs text-muted-foreground">From 0.6%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Globe className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm font-medium">80+ Countries</p>
                <p className="text-xs text-muted-foreground">40+ currencies</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm font-medium">Fast Transfer</p>
                <p className="text-xs text-muted-foreground">1-2 business days</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm font-medium">16M+ Customers</p>
                <p className="text-xs text-muted-foreground">Trusted globally</p>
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
              <CardTitle>💸 Voye Lajan ak Wise</CardTitle>
              <CardDescription>
                Voye lajan yo nan mond antye ak pri ki pi bon ak to echanj reyèl la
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
                    max="1000000"
                    step="0.01"
                    data-testid="input-amount"
                  />
                  <p className="text-xs text-muted-foreground">Limit: $1 - $1,000,000 USD per transaction</p>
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
                      <Label htmlFor="senderEmail">Email Ekspèditè *</Label>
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
                      <Label htmlFor="receiverEmail">Email Destinatè *</Label>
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="receiverCountry">Peyi Destinatè *</Label>
                      <Select value={receiverCountry} onValueChange={(value) => {
                        setReceiverCountry(value);
                        const country = countries.find(c => c.name === value);
                        if (country) setReceiverCurrency(country.currency);
                      }}>
                        <SelectTrigger data-testid="select-receiver-country">
                          <SelectValue placeholder="Chwazi peyi an" />
                        </SelectTrigger>
                        <SelectContent>
                          {countries.map(country => (
                            <SelectItem key={country.name} value={country.name}>
                              {country.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="receiverCurrency">Monè Destinatè *</Label>
                      <Input
                        id="receiverCurrency"
                        placeholder="Currency"
                        value={receiverCurrency}
                        readOnly
                        className="bg-muted"
                        data-testid="input-receiver-currency"
                      />
                    </div>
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
                  className="w-full bg-green-500 hover:bg-green-600 text-white"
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
                <span className="text-muted-foreground">Wise Fee:</span>
                <span className="font-medium">${wiseFee.toFixed(2)}</span>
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
              <p>• Destinatè a va resevwa lajan an nan 1-2 jou k ap travay</p>
              <p>• Li va jwenn li nan kont bank lan yo dirèkteman</p>
              <p>• To echanj la se to echanj reyèl la (interbank rate)</p>
              <p>• Nou pral voye konfirmasyon nan email yo</p>
              <p>• Support: 24/7 ak CashMax Haiti</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}