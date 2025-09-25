import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RefreshCw, Clock } from "lucide-react";
import { EXCHANGE_METHODS } from "@/lib/constants";

export default function ExchangePage() {
  const [fromMethod, setFromMethod] = useState("");
  const [toMethod, setToMethod] = useState("");
  const [amount, setAmount] = useState("");
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: user } = useQuery<any>({
    queryKey: ["/api/user"],
  });

  const { data: commissionSettings } = useQuery<any[]>({
    queryKey: ["/api/commission-settings"],
  });

  const exchangeMutation = useMutation({
    mutationFn: async (data: { fromMethod: string; toMethod: string; amount: string }) => {
      if (!user?.id) throw new Error("User not found");
      
      return apiRequest("POST", "/api/transactions", {
        userId: user.id,
        type: "exchange",
        amount: data.amount,
        method: "exchange",
        status: "completed",
        details: {
          from: data.fromMethod,
          to: data.toMethod,
          exchangeRate: 113.50 // USD/HTG rate
        }
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      toast({
        title: "Siksè!",
        description: "Echanj konplè ak siksè!",
      });
      setFromMethod("");
      setToMethod("");
      setAmount("");
    },
    onError: (error: any) => {
      toast({
        title: "Erè",
        description: error.message || "Pa ka konplè echanj lan. Eseye ankò.",
        variant: "destructive",
      });
    },
  });

  const calculateExchange = () => {
    const baseAmount = parseFloat(amount) || 0;
    const exchangeCommission = commissionSettings?.find((s: any) => s.type === 'exchange');
    const commissionRate = exchangeCommission ? parseFloat(exchangeCommission.rate) : 2;
    const commission = baseAmount * (commissionRate / 100);
    const received = baseAmount - commission;
    
    return { baseAmount, commission, received: Math.max(0, received) };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!fromMethod || !toMethod || !amount) {
      toast({
        title: "Erè",
        description: "Tanpri ranpli tout enfòmasyon yo.",
        variant: "destructive",
      });
      return;
    }

    if (fromMethod === toMethod) {
      toast({
        title: "Erè",
        description: "Metòd echanj yo dwe diferan.",
        variant: "destructive",
      });
      return;
    }

    const baseAmount = parseFloat(amount);
    if (baseAmount <= 0) {
      toast({
        title: "Erè",
        description: "Kantite a dwe pi gwo pase zero.",
        variant: "destructive",
      });
      return;
    }

    exchangeMutation.mutate({ fromMethod, toMethod, amount });
  };

  const { baseAmount, commission, received } = calculateExchange();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">💱 Echanj Rapid</h2>
        <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
          <Clock className="w-4 h-4 inline mr-1" />
          2-5 minit
        </div>
      </div>

      <div className="bg-card rounded-xl shadow-sm p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="fromMethod">Depi</Label>
              <Select value={fromMethod} onValueChange={setFromMethod}>
                <SelectTrigger data-testid="select-from-method">
                  <SelectValue placeholder="Chwazi metòd..." />
                </SelectTrigger>
                <SelectContent>
                  {EXCHANGE_METHODS.map((method) => (
                    <SelectItem key={method} value={method}>
                      {method}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="toMethod">Rive</Label>
              <Select value={toMethod} onValueChange={setToMethod}>
                <SelectTrigger data-testid="select-to-method">
                  <SelectValue placeholder="Chwazi metòd..." />
                </SelectTrigger>
                <SelectContent>
                  {EXCHANGE_METHODS.map((method) => (
                    <SelectItem key={method} value={method}>
                      {method}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="amount">Kantite w Vle Echanje</Label>
            <Input 
              id="amount"
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              min="1"
              step="0.01"
              data-testid="input-exchange-amount"
            />
          </div>

          {baseAmount > 0 && (
            <div className="bg-muted p-4 rounded-lg" data-testid="exchange-summary">
              <div className="text-center mb-3">
                <span className="text-2xl">💱</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Wo echanj:</span>
                <span>1 USD = 113.50 HTG</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Kantite:</span>
                <span>HTG {baseAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Komisyon (2%):</span>
                <span>HTG {commission.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-semibold border-t border-border pt-2 mt-2">
                <span>Ou ap resevwa:</span>
                <span>HTG {received.toLocaleString()}</span>
              </div>
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full gradient-bg"
            disabled={exchangeMutation.isPending || !fromMethod || !toMethod || !amount}
            data-testid="button-start-exchange"
          >
            {exchangeMutation.isPending ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Ap Pwosese...
              </div>
            ) : (
              <>
                <RefreshCw className="w-5 h-5 mr-2" />
                Kòmanse Echanj
              </>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
