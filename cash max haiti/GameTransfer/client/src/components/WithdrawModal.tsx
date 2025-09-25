import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Send, DollarSign } from "lucide-react";

interface WithdrawModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const withdrawMethods = [
  { id: 'bank', name: 'Bank Account', icon: 'fas fa-university', color: 'text-green-600' },
  { id: 'moncash', name: 'Moncash', icon: 'fas fa-mobile-alt', color: 'text-orange-600' },
  { id: 'natcash', name: 'Natcash', icon: 'fas fa-wallet', color: 'text-purple-600' },
  { id: 'zelle', name: 'Zelle', icon: 'fas fa-exchange-alt', color: 'text-blue-600' },
];

export default function WithdrawModal({ isOpen, onClose }: WithdrawModalProps) {
  const [amount, setAmount] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("");
  const [accountInfo, setAccountInfo] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: user } = useQuery<any>({
    queryKey: ["/api/user"],
  });

  const { data: commissionSettings } = useQuery<any[]>({
    queryKey: ["/api/commission-settings"],
  });

  const withdrawMutation = useMutation({
    mutationFn: async (data: { amount: string; method: string; accountInfo: string }) => {
      if (!user?.id) throw new Error("User not found");
      
      return apiRequest("POST", "/api/transactions", {
        userId: user.id,
        type: "withdraw",
        amount: data.amount,
        method: data.method,
        status: "pending",
        details: { 
          withdrawMethod: data.method,
          accountInfo: data.accountInfo 
        }
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      toast({
        title: "Siksè!",
        description: "Demann retire kòb la voye. W ap resevwa yon konfimasyon nan kèk minit.",
      });
      onClose();
      setAmount("");
      setSelectedMethod("");
      setAccountInfo("");
    },
    onError: (error: any) => {
      toast({
        title: "Erè",
        description: error.message || "Pa ka retire kòb la. Eseye ankò.",
        variant: "destructive",
      });
    },
  });

  const calculateFee = () => {
    const baseAmount = parseFloat(amount) || 0;
    const paymentCommission = commissionSettings?.find((s: any) => s.type === 'payment');
    const feeRate = paymentCommission ? parseFloat(paymentCommission.rate) : 1.5;
    const fee = baseAmount * (feeRate / 100);
    const total = baseAmount - fee;
    
    return { fee, total: Math.max(0, total), baseAmount };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedMethod || !amount || !accountInfo) {
      toast({
        title: "Erè",
        description: "Tanpri ranpli tout enfòmasyon yo.",
        variant: "destructive",
      });
      return;
    }

    const baseAmount = parseFloat(amount);
    const userBalance = parseFloat(user?.balance || "0");
    
    if (baseAmount <= 0) {
      toast({
        title: "Erè",
        description: "Kantite a dwe pi gwo pase zero.",
        variant: "destructive",
      });
      return;
    }

    if (baseAmount > userBalance) {
      toast({
        title: "Erè",
        description: "Ou pa gen ase kòb nan kont ou a.",
        variant: "destructive",
      });
      return;
    }

    withdrawMutation.mutate({ amount, method: selectedMethod, accountInfo });
  };

  const { fee, total, baseAmount } = calculateFee();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md" data-testid="modal-withdraw">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Send className="w-5 h-5 text-blue-600" />
            💸 Retire Kòb
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label className="text-sm font-semibold mb-4 block">Chwazi Metòd Retire</Label>
            <div className="grid grid-cols-2 gap-3">
              {withdrawMethods.map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setSelectedMethod(method.id)}
                  className={`p-4 border-2 rounded-lg hover:border-primary transition-colors text-center ${
                    selectedMethod === method.id 
                      ? 'border-primary bg-primary/10' 
                      : 'border-border'
                  }`}
                  data-testid={`withdraw-method-${method.id}`}
                >
                  <i className={`${method.icon} text-2xl ${method.color} mb-2`}></i>
                  <p className="text-sm font-medium">{method.name}</p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="withdrawAmount">Kantite (HTG)</Label>
            <Input
              id="withdrawAmount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              min="1"
              step="0.01"
              data-testid="input-withdraw-amount"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Balans disponib: HTG {user?.balance ? parseFloat(user.balance).toLocaleString() : '0.00'}
            </p>
          </div>

          <div>
            <Label htmlFor="accountInfo">
              {selectedMethod === 'bank' ? 'Nimewo Kont Bank' : 
               selectedMethod === 'zelle' ? 'Email oswa Telefòn Zelle' :
               'Nimewo Kont'}
            </Label>
            <Input
              id="accountInfo"
              value={accountInfo}
              onChange={(e) => setAccountInfo(e.target.value)}
              placeholder={
                selectedMethod === 'bank' ? 'Antre nimewo kont bank ou a' :
                selectedMethod === 'zelle' ? 'Email oswa telefòn Zelle' :
                selectedMethod ? 'Antre enfòmasyon kont ou a' : 'Chwazi yon metòd anvan'
              }
              disabled={!selectedMethod}
              data-testid="input-account-info"
            />
          </div>

          {baseAmount > 0 && (
            <div className="bg-muted p-4 rounded-lg" data-testid="withdraw-summary">
              <div className="flex justify-between text-sm">
                <span>Kantite:</span>
                <span>HTG {baseAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Frè Retire:</span>
                <span>HTG {fee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-semibold border-t border-border pt-2 mt-2">
                <span>Ou ap resevwa:</span>
                <span>HTG {total.toLocaleString()}</span>
              </div>
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full gradient-bg"
            disabled={withdrawMutation.isPending || !selectedMethod || !amount || !accountInfo}
            data-testid="button-withdraw"
          >
            {withdrawMutation.isPending ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Ap Pwosese...
              </div>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Retire Kòb
              </>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
