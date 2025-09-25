import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { 
  Gamepad2, 
  RefreshCw, 
  Globe, 
  History, 
  Shield, 
  Plus, 
  Send,
  TrendingUp
} from "lucide-react";
import AddMoneyModal from "@/components/AddMoneyModal";
import WithdrawModal from "@/components/WithdrawModal";
import { useLanguage } from "@/lib/language-context";

export default function HomePage() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const { t } = useLanguage();

  const { data: user } = useQuery<any>({
    queryKey: ["/api/user"],
  });

  const { data: transactions = [] } = useQuery<any[]>({
    queryKey: ["/api/transactions", user?.id],
    enabled: !!user?.id,
  });

  const recentTransactions = transactions.slice(0, 5);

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
      case 'gaming': return t.gamingTitle;
      case 'exchange': return t.exchangeTitle;
      case 'transfer': return t.transferTitle;
      case 'add_money': return t.addMoney;
      case 'withdraw': return t.withdraw;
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
      case 'completed': return t.completed;
      case 'pending': return t.pending;
      case 'failed': return t.failed;
      default: return 'Konnen pa';
    }
  };

  return (
    <div className="space-y-8">
      {/* Balance Card */}
      <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-6 rounded-xl shadow-lg">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-green-100 text-sm">💰 Balans Total Ou a</p>
            <h2 className="text-3xl font-bold" data-testid="text-balance-display">
              HTG {user?.balance ? parseFloat(user.balance).toLocaleString() : '0.00'}
            </h2>
            <p className="text-sm opacity-80 mt-1">Dènye ajou: Jodi a 2:30 PM</p>
          </div>
          <div className="flex items-center space-x-2">
            {user?.verified && (
              <Shield className="w-5 h-5 text-green-300" data-testid="icon-verified-badge" />
            )}
            <span className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded-full">
              {user?.verified ? 'Verifye' : 'Pa Verifye'}
            </span>
          </div>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex-1 bg-white bg-opacity-20 py-3 rounded-lg font-semibold hover:bg-white hover:bg-opacity-30 transition-colors"
            data-testid="button-add-money"
          >
            <Plus className="w-4 h-4 inline mr-2" />
            Ajoute Kòb
          </button>
          <button 
            onClick={() => setShowWithdrawModal(true)}
            className="flex-1 bg-white bg-opacity-20 py-3 rounded-lg font-semibold hover:bg-white hover:bg-opacity-30 transition-colors"
            data-testid="button-withdraw-money"
          >
            <Send className="w-4 h-4 inline mr-2" />
            Retire Kòb
          </button>
        </div>
      </div>

      {/* Live Stats */}
      <div className="bg-card rounded-xl shadow-sm p-4 border-l-4 border-primary">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-foreground">📈 Estatistik Live</h3>
          <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">
            🟢 Live
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">$2.1M</div>
            <div className="text-xs text-muted-foreground">Volim Jodi a</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">8,450</div>
            <div className="text-xs text-muted-foreground">Tranzaksyon Aktif</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">₺113.50</div>
            <div className="text-xs text-muted-foreground">USD/HTG Live</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">45,200</div>
            <div className="text-xs text-muted-foreground">Itilizatè Konekte</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { 
            id: 'gaming', 
            title: 'Gaming Top-up', 
            icon: Gamepad2, 
            color: 'from-purple-500 to-pink-500', 
            desc: '500+ jwèt',
            badge: '🔥 Popilè',
            path: '/gaming'
          },
          { 
            id: 'exchange', 
            title: 'Echanj Rapid', 
            icon: RefreshCw, 
            color: 'from-blue-500 to-cyan-500', 
            desc: '2% komisyon',
            badge: '⚡ 2 min',
            path: '/exchange'
          },
          { 
            id: 'transfer', 
            title: 'Transfert Global', 
            icon: Globe, 
            color: 'from-green-500 to-emerald-500', 
            desc: '12+ metòd',
            badge: '🌟 Nouvo',
            path: '/transfer'
          },
          { 
            id: 'history', 
            title: 'Istwa', 
            icon: History, 
            color: 'from-orange-500 to-red-500', 
            desc: 'Tout tranzaksyon',
            badge: '📊 Detaye',
            path: '/history'
          }
        ].map((action) => (
          <Link key={action.id} href={action.path}>
            <a
              className="card-hover bg-card p-6 rounded-xl shadow-sm group transform hover:scale-105 block"
              data-testid={`action-${action.id}`}
            >
              <div className="relative">
                <div className={`bg-gradient-to-r ${action.color} text-white p-3 rounded-lg inline-flex mb-3 group-hover:scale-110 transition-transform`}>
                  <action.icon className="w-8 h-8" />
                </div>
                <span className="absolute -top-1 -right-1 text-xs bg-red-500 text-white px-1.5 py-0.5 rounded-full">
                  {action.badge}
                </span>
              </div>
              <h3 className="font-semibold text-foreground mb-1">{action.title}</h3>
              <p className="text-sm text-muted-foreground">{action.desc}</p>
            </a>
          </Link>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-card rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold">⚡ Aktivite Resan</h3>
          <Link href="/history">
            <a className="text-primary hover:text-primary/80 font-medium" data-testid="link-view-all">
              Wè Tout →
            </a>
          </Link>
        </div>
        <div className="space-y-4" data-testid="recent-transactions">
          {recentTransactions.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <History className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Pa gen tranzaksyon ankò</p>
            </div>
          ) : (
            recentTransactions.map((transaction: any) => {
              const iconData = getTransactionIcon(transaction.type);
              const IconComponent = iconData.icon;
              
              return (
                <div key={transaction.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${iconData.color}`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-medium">{getTransactionTitle(transaction.type)}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(transaction.createdAt).toLocaleString('fr-FR')}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">HTG {parseFloat(transaction.amount).toLocaleString()}</p>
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

      {/* Special Offer */}
      <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white p-6 rounded-xl">
        <h3 className="text-xl font-bold mb-2">🎉 Ofrè Espesyal!</h3>
        <p className="mb-4">Premye 3 transfert yo ak 0% komisyon pou itilizatè nouvo yo</p>
        <button className="bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
          Pwofite Kounye a
        </button>
      </div>

      <AddMoneyModal 
        isOpen={showAddModal} 
        onClose={() => setShowAddModal(false)} 
      />
      
      <WithdrawModal 
        isOpen={showWithdrawModal} 
        onClose={() => setShowWithdrawModal(false)} 
      />
    </div>
  );
}
