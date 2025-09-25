import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X, Plus, CreditCard, DollarSign } from "lucide-react";
import PayPalButton from "./PayPalButton";

interface AddMoneyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const paymentMethods = [
  { id: 'creditcard', name: 'Credit Card', icon: 'fas fa-credit-card', color: 'text-blue-600' },
  { id: 'paypal', name: 'PayPal', icon: 'fab fa-paypal', color: 'text-blue-600' },
  { id: 'bank', name: 'Bank Account', icon: 'fas fa-university', color: 'text-green-600' },
  { id: 'moncash', name: 'Moncash', icon: 'fas fa-mobile-alt', color: 'text-orange-600' },
  { id: 'natcash', name: 'Natcash', icon: 'fas fa-wallet', color: 'text-purple-600' },
  { id: 'zelle', name: 'Zelle', icon: 'fas fa-exchange-alt', color: 'text-blue-600' },
];

export default function AddMoneyModal({ isOpen, onClose }: AddMoneyModalProps) {
  const [amount, setAmount] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: user } = useQuery({
    queryKey: ["/api/user"],
  });

  const { data: commissionSettings } = useQuery({
    queryKey: ["/api/commission-settings"],
  });

  const addMoneyMutation = useMutation({
    mutationFn: async (data: { amount: string; method: string }) => {
      if (!user?.id) throw new Error("User not found");
      
      return apiRequest("POST", "/api/transactions", {
        userId: user.id,
        type: "add_money",
        amount: data.amount,
        method: data.method,
        status: "completed",
        details: { paymentMethod: data.method }
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      toast({
        title: "Siksè!",
        description: "Kòb ajoute ak siksè nan kont ou a.",
      });
      onClose();
      setAmount("");
      setSelectedMethod("");
    },
    onError: () => {
      toast({
        title: "Erè",
        description: "Pa ka ajoute kòb la. Eseye ankò.",
        variant: "destructive",
      });
    },
  });

  const calculateFee = () => {
    const baseAmount = parseFloat(amount) || 0;
    const paymentCommission = commissionSettings?.find((s: any) => s.type === 'payment');
    const feeRate = paymentCommission ? parseFloat(paymentCommission.rate) : 1.5;
    const fee = baseAmount * (feeRate / 100);
    const total = baseAmount + fee;
    
    return { fee, total, baseAmount };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMethod || !amount || parseFloat(amount) <= 0) {
      toast({
        title: "Erè",
        description: "Tanpri chwazi yon metòd peman ak antre yon kantite valid.",
        variant: "destructive",
      });
      return;
    }

    addMoneyMutation.mutate({ amount, method: selectedMethod });
  };

  const { fee, total, baseAmount } = calculateFee();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md" data-testid="modal-add-money">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-green-600" />
            💰 Ajoute Kòb
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label className="text-sm font-semibold mb-4 block">Chwazi Metòd Peman</Label>
            <div className="grid grid-cols-2 gap-3">
              {paymentMethods.map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setSelectedMethod(method.id)}
                  className={`p-4 border-2 rounded-lg hover:border-primary transition-colors text-center ${
                    selectedMethod === method.id 
                      ? 'border-primary bg-primary/10' 
                      : 'border-border'
                  }`}
                  data-testid={`payment-method-${method.id}`}
                >
                  <i className={`${method.icon} text-2xl ${method.color} mb-2`}></i>
                  <p className="text-sm font-medium">{method.name}</p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="amount">Kantite (HTG)</Label>
            <Input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              min="1"
              step="0.01"
              data-testid="input-amount"
            />
          </div>

          {baseAmount > 0 && (
            <div className="bg-muted p-4 rounded-lg" data-testid="fee-summary">
              <div className="flex justify-between text-sm">
                <span>Kantite:</span>
                <span>HTG {baseAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Frè Peman:</span>
                <span>HTG {fee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-semibold border-t border-border pt-2 mt-2">
                <span>Total:</span>
                <span>HTG {total.toLocaleString()}</span>
              </div>
            </div>
          )}

          {selectedMethod === 'paypal' && baseAmount > 0 ? (
            <PayPalButton 
              amount={total.toFixed(2)}
              currency="HTG"
              intent="capture"
            />
          ) : (
            <Button 
              type="submit" 
              className="w-full gradient-bg"
              disabled={addMoneyMutation.isPending || !selectedMethod || !amount}
              data-testid="button-add-money"
            >
              {addMoneyMutation.isPending ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Ap Pwosese...
                </div>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-2" />
                  Ajoute Kòb
                </>
              )}
            </Button>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
