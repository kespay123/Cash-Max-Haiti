import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { ArrowLeft, DollarSign, Users, Globe, Clock, Smartphone } from "lucide-react";
import { Link } from "wouter";

export default function ZellePage() {
  const [amount, setAmount] = useState("");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [receiverName, setReceiverName] = useState("");
  const [receiverEmail, setReceiverEmail] = useState("");
  const [receiverPhone, setReceiverPhone] = useState("");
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
        description: `Zelle transfer - $${data.amount} USD to ${data.receiverEmail}`,
        details: {
          service: "Zelle",
          senderName: data.senderName,
          senderEmail: data.senderEmail,
          receiverName: data.receiverName,
          receiverEmail: data.receiverEmail,
          receiverPhone: data.receiverPhone,
          purpose: data.purpose,
          estimatedTime: "1-3 minutes"
        }
      });
    },
    onSuccess: () => {
      toast({
        title: "✅ Transferans Kòmanse",
        description: "Zelle transferans ou a trete ak siksè.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      // Reset form
      setAmount("");
      setSenderName("");
      setSenderEmail("");
      setReceiverName("");
      setReceiverEmail("");
      setReceiverPhone("");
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
    const zelleFee = 0; // Zelle is typically free
    const total = transferAmount + commission + zelleFee;
    
    return { commission, zelleFee, total };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || !senderName || !senderEmail || !receiverName || !receiverEmail) {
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

    if (parseFloat(amount) > 2500) {
      toast({
        title: "❌ Maximum Amount",
        description: "Maximum transfer amount is $2,500 USD per day",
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
      receiverPhone,
      purpose,
    });
  };

  const { commission, zelleFee, total } = calculateFees();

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
            <h1 className="text-3xl font-bold text-foreground">Zelle</h1>
            <p className="text-muted-foreground">Voye lajan yo nan Etazini ak vitès 🚀</p>
          </div>
        </div>
        <div className="bg-purple-600 text-white px-4 py-2 rounded-lg font-bold">
          📱 Zelle
        </div>
      </div>

      {/* Service Features */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-sm font-medium">Ultra Fast</p>
                <p className="text-xs text-muted-foreground">1-3 minutes</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Smartphone className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-sm font-medium">Mobile First</p>
                <p className="text-xs text-muted-foreground">Bank to bank</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-sm font-medium">1,700+ Banks</p>
                <p className="text-xs text-muted-foreground">US network</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-sm font-medium">No Zelle Fees</p>
                <p className="text-xs text-muted-foreground">Free service</p>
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
              <CardTitle>💸 Voye Lajan ak Zelle</CardTitle>
              <CardDescription>
                Voye lajan yo nan Etazini ak vitès ak sekirite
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
                    max="2500"
                    step="0.01"
                    data-testid="input-amount"
                  />
                  <p className="text-xs text-muted-foreground">Limit: $1 - $2,500 USD per day</p>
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

                  <div className="space-y-2">
                    <Label htmlFor="receiverPhone">Nimewo Telefòn Destinatè (opsyonèl)</Label>
                    <Input
                      id="receiverPhone"
                      placeholder="+1 XXX XXX XXXX"
                      value={receiverPhone}
                      onChange={(e) => setReceiverPhone(e.target.value)}
                      data-testid="input-receiver-phone"
                    />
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
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white"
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
                <span className="text-muted-foreground">Zelle Fee:</span>
                <span className="font-medium text-green-600">FREE</span>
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
              <p>• Destinatè a va resevwa lajan an nan 1-3 minit</p>
              <p>• Li va jwenn li nan kont lan an dirèkteman</p>
              <p>• Destinatè a bezwen gen kont bank nan Etazini</p>
              <p>• Nou pral voye konfirmasyon nan email yo</p>
              <p>• Support: 24/7 ak CashMax Haiti</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}