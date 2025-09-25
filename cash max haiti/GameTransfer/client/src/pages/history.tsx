import { useQuery } from "@tanstack/react-query";
import { Download, Gamepad2, RefreshCw, Globe, TrendingUp, Plus, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function HistoryPage() {
  const { data: user } = useQuery<any>({
    queryKey: ["/api/user"],
  });

  const { data: transactions = [] } = useQuery<any[]>({
    queryKey: ["/api/transactions", user?.id],
    enabled: !!user?.id,
  });

  const getTransactionIcon = (type: string) => {
    switch(type) {
      case 'gaming': return { icon: Gamepad2, color: 'bg-purple-100 text-purple-600' };
      case 'exchange': return { icon: RefreshCw, color: 'bg-blue-100 text-blue-600' };
      case 'transfer': return { icon: Globe, color: 'bg-green-100 text-green-600' };
      case 'add_money': return { icon: Plus, color: 'bg-green-100 text-green-600' };
      case 'withdraw': return { icon: Send, color: 'bg-red-100 text-red-600' };
      default: return { icon: TrendingUp, color: 'bg-gray-100 text-gray-600' };
    }
  };

  const getTransactionTitle = (type: string) => {
    switch(type) {
      case 'gaming': return 'Gaming Top-up';
      case 'exchange': return 'Echanj Rapid';
      case 'transfer': return 'Transfert Global';
      case 'add_money': return 'Ajoute Kòb';
      case 'withdraw': return 'Retire Kòb';
      default: return 'Tranzaksyon';
    }
  };

  const getStatusClass = (status: string) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-600';
      case 'pending': return 'bg-yellow-100 text-yellow-600';
      case 'failed': return 'bg-red-100 text-red-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getStatusText = (status: string) => {
    switch(status) {
      case 'completed': return 'Konplè';
      case 'pending': return 'An Kous';
      case 'failed': return 'Echwe';
      default: return 'Konnen pa';
    }
  };

  // Calculate stats
  const thisMonthTransactions = transactions.filter((t: any) => {
    const transactionDate = new Date(t.createdAt);
    const now = new Date();
    return transactionDate.getMonth() === now.getMonth() && 
           transactionDate.getFullYear() === now.getFullYear();
  });

  const gamingTotal = thisMonthTransactions
    .filter((t: any) => t.type === 'gaming')
    .reduce((sum: number, t: any) => sum + parseFloat(t.amount), 0);

  const exchangeTotal = thisMonthTransactions
    .filter((t: any) => t.type === 'exchange')
    .reduce((sum: number, t: any) => sum + parseFloat(t.amount), 0);

  const transferTotal = thisMonthTransactions
    .filter((t: any) => t.type === 'transfer')
    .reduce((sum: number, t: any) => sum + parseFloat(t.amount), 0);

  const totalAmount = gamingTotal + exchangeTotal + transferTotal;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">📊 Istwa Tranzaksyon</h2>
        <div className="flex space-x-2">
          <Select defaultValue="all">
            <SelectTrigger className="w-[150px]" data-testid="filter-type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tout Tip</SelectItem>
              <SelectItem value="gaming">Gaming</SelectItem>
              <SelectItem value="exchange">Echanj</SelectItem>
              <SelectItem value="transfer">Transfert</SelectItem>
              <SelectItem value="add_money">Ajoute Kòb</SelectItem>
              <SelectItem value="withdraw">Retire Kòb</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="7days">
            <SelectTrigger className="w-[150px]" data-testid="filter-period">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">7 jou pase yo</SelectItem>
              <SelectItem value="30days">30 jou pase yo</SelectItem>
              <SelectItem value="3months">3 mwa pase yo</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" data-testid="button-export">
            <Download className="w-4 h-4 mr-2" />
            Ekspoute
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card p-4 rounded-lg shadow-sm" data-testid="stat-gaming">
          <div className="flex items-center space-x-2 mb-2">
            <Gamepad2 className="w-5 h-5 text-purple-600" />
            <span className="text-sm font-medium">Gaming</span>
          </div>
          <div className="text-2xl font-bold">HTG {gamingTotal.toLocaleString()}</div>
          <div className="text-sm text-muted-foreground">Mwa sa a</div>
        </div>
        
        <div className="bg-card p-4 rounded-lg shadow-sm" data-testid="stat-exchange">
          <div className="flex items-center space-x-2 mb-2">
            <RefreshCw className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-medium">Echanj</span>
          </div>
          <div className="text-2xl font-bold">HTG {exchangeTotal.toLocaleString()}</div>
          <div className="text-sm text-muted-foreground">Mwa sa a</div>
        </div>
        
        <div className="bg-card p-4 rounded-lg shadow-sm" data-testid="stat-transfer">
          <div className="flex items-center space-x-2 mb-2">
            <Globe className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium">Transfert</span>
          </div>
          <div className="text-2xl font-bold">HTG {transferTotal.toLocaleString()}</div>
          <div className="text-sm text-muted-foreground">Mwa sa a</div>
        </div>
        
        <div className="bg-card p-4 rounded-lg shadow-sm" data-testid="stat-total">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="w-5 h-5 text-orange-600" />
            <span className="text-sm font-medium">Total</span>
          </div>
          <div className="text-2xl font-bold">HTG {totalAmount.toLocaleString()}</div>
          <div className="text-sm text-green-600">+15% vs mwa pase</div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="bg-card rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-4">Tout Tranzaksyon Yo</h3>
        <div className="space-y-3" data-testid="transaction-list">
          {transactions.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <TrendingUp className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <h3 className="text-xl font-semibold mb-2">Pa gen tranzaksyon ankò</h3>
              <p>Kominse itilize sèvis yo pou wè istwa ou a</p>
            </div>
          ) : (
            transactions.map((transaction: any) => {
              const iconData = getTransactionIcon(transaction.type);
              const IconComponent = iconData.icon;
              
              return (
                <div key={transaction.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-lg ${iconData.color}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">{getTransactionTitle(transaction.type)}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(transaction.createdAt).toLocaleString('fr-FR')}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        ID: {transaction.id.slice(0, 8)}...
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-lg">
                      HTG {parseFloat(transaction.amount).toLocaleString()}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Frè: HTG {parseFloat(transaction.commission || 0).toLocaleString()}
                    </p>
                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusClass(transaction.status)}`}>
                      {getStatusText(transaction.status)}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
