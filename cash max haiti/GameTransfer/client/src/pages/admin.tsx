import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Settings, 
  DollarSign, 
  TrendingUp, 
  Users, 
  Server, 
  Save,
  Edit,
  Gamepad2,
  RefreshCw,
  Globe,
  Plus
} from "lucide-react";

export default function AdminPage() {
  const [editingCommissions, setEditingCommissions] = useState(false);
  const [commissionRates, setCommissionRates] = useState<Record<string, string>>({});
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: adminStats } = useQuery<any>({
    queryKey: ["/api/admin/stats"],
  });

  const { data: adminCommissions } = useQuery<any>({
    queryKey: ["/api/admin/commissions"],
  });

  const { data: commissionSettings = [] } = useQuery<any[]>({
    queryKey: ["/api/commission-settings"],
  });

  const { data: paymentMethods = [] } = useQuery<any[]>({
    queryKey: ["/api/payment-methods"],
  });

  const updateCommissionMutation = useMutation({
    mutationFn: async (data: { type: string; rate: string }) => {
      return apiRequest("PUT", "/api/commission-settings", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/commission-settings"] });
      toast({
        title: "Siksè!",
        description: "Konfigirasyon komisyon yo sove ak siksè.",
      });
      setEditingCommissions(false);
    },
    onError: () => {
      toast({
        title: "Erè",
        description: "Pa ka sove konfigirasyon yo. Eseye ankò.",
        variant: "destructive",
      });
    },
  });

  const handleCommissionEdit = () => {
    if (editingCommissions) {
      // Save changes
      Object.entries(commissionRates).forEach(([type, rate]) => {
        updateCommissionMutation.mutate({ type, rate });
      });
    } else {
      // Start editing - populate current values
      const rates: Record<string, string> = {};
      commissionSettings.forEach((setting: any) => {
        rates[setting.type] = setting.rate;
      });
      setCommissionRates(rates);
      setEditingCommissions(true);
    }
  };

  const handleRateChange = (type: string, rate: string) => {
    setCommissionRates(prev => ({
      ...prev,
      [type]: rate
    }));
  };

  const getCommissionRate = (type: string) => {
    if (editingCommissions) {
      return commissionRates[type] || "0";
    }
    const setting = commissionSettings.find((s: any) => s.type === type);
    return setting ? setting.rate : "0";
  };

  const serviceIcons: Record<string, any> = {
    gaming: Gamepad2,
    exchange: RefreshCw,
    transfer: Globe,
    payment: DollarSign
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">⚙️ Admin Panel</h2>
        <span className="text-sm bg-green-100 text-green-600 px-3 py-1 rounded-full">
          <Server className="w-4 h-4 inline mr-1" />
          Sistèm Operasyonèl
        </span>
      </div>

      {/* Admin Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Total Komisyon</p>
                <p className="text-2xl font-bold" data-testid="stat-total-commission">
                  HTG {adminCommissions?.total ? parseFloat(adminCommissions.total).toLocaleString() : '0.00'}
                </p>
              </div>
              <DollarSign className="w-8 h-8 opacity-80" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Tranzaksyon Jodi a</p>
                <p className="text-2xl font-bold" data-testid="stat-transactions-today">
                  {adminStats?.transactionsToday || 0}
                </p>
              </div>
              <TrendingUp className="w-8 h-8 opacity-80" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Itilizatè Aktif</p>
                <p className="text-2xl font-bold" data-testid="stat-active-users">
                  {adminStats?.activeUsers || 0}
                </p>
              </div>
              <Users className="w-8 h-8 opacity-80" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Sistèm Status</p>
                <p className="text-lg font-bold" data-testid="stat-system-status">
                  {adminStats?.systemStatus || 'Operasyonèl'}
                </p>
              </div>
              <Server className="w-8 h-8 opacity-80" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="commissions" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="commissions" data-testid="tab-commissions">Komisyon</TabsTrigger>
          <TabsTrigger value="account" data-testid="tab-account">Kont Admin</TabsTrigger>
          <TabsTrigger value="services" data-testid="tab-services">Sèvis</TabsTrigger>
          <TabsTrigger value="analytics" data-testid="tab-analytics">Analiz</TabsTrigger>
        </TabsList>

        <TabsContent value="commissions" className="space-y-6">
          {/* Commission Settings */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Konfigire Komisyon</CardTitle>
                  <CardDescription>Jesyon to komisyon pou chak sèvis</CardDescription>
                </div>
                <Button 
                  onClick={handleCommissionEdit}
                  variant={editingCommissions ? "default" : "outline"}
                  disabled={updateCommissionMutation.isPending}
                  data-testid="button-edit-commissions"
                >
                  {updateCommissionMutation.isPending ? (
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2"></div>
                  ) : editingCommissions ? (
                    <Save className="w-4 h-4 mr-2" />
                  ) : (
                    <Edit className="w-4 h-4 mr-2" />
                  )}
                  {editingCommissions ? 'Sove Chanjman' : 'Modifye'}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { type: 'gaming', label: 'Gaming Komisyon', icon: Gamepad2, color: 'text-purple-600' },
                  { type: 'exchange', label: 'Echanj Komisyon', icon: RefreshCw, color: 'text-blue-600' },
                  { type: 'transfer', label: 'Transfert Komisyon', icon: Globe, color: 'text-green-600' },
                  { type: 'payment', label: 'Peman Komisyon', icon: DollarSign, color: 'text-orange-600' }
                ].map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={item.type}>
                      <Label className="flex items-center gap-2 mb-2">
                        <IconComponent className={`w-4 h-4 ${item.color}`} />
                        {item.label} (%)
                      </Label>
                      <Input
                        type="number"
                        value={getCommissionRate(item.type)}
                        onChange={(e) => handleRateChange(item.type, e.target.value)}
                        step="0.1"
                        min="0"
                        max="100"
                        disabled={!editingCommissions}
                        data-testid={`input-commission-${item.type}`}
                      />
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Commission History */}
          <Card>
            <CardHeader>
              <CardTitle>Istwa Komisyon</CardTitle>
              <CardDescription>Dènye komisyon yo ki resevwa</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3" data-testid="commission-history">
                {adminCommissions?.commissions?.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <DollarSign className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>Pa gen komisyon ankò</p>
                  </div>
                ) : (
                  adminCommissions?.commissions?.slice(0, 10).map((commission: any) => (
                    <div key={commission.id} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                      <div>
                        <p className="font-medium">Komisyon Tranzaksyon</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(commission.createdAt).toLocaleString('fr-FR')}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-green-600">
                          +HTG {parseFloat(commission.amount).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="account" className="space-y-6">
          {/* Admin Account Balance */}
          <Card>
            <CardHeader>
              <CardTitle>💰 Kont Admin & Balans</CardTitle>
              <CardDescription>Jesyon kont ak revenu admin an</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Admin Balance */}
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-6 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90">Balans Admin</p>
                      <p className="text-3xl font-bold" data-testid="admin-balance">
                        ${adminCommissions?.adminBalance || '0.00'} USD
                      </p>
                    </div>
                    <DollarSign className="w-10 h-10 opacity-80" />
                  </div>
                </div>

                {/* Monthly Earnings */}
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-6 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90">Revenu Mwa Sa a</p>
                      <p className="text-3xl font-bold" data-testid="monthly-earnings">
                        ${adminCommissions?.monthlyEarnings || '0.00'}
                      </p>
                    </div>
                    <TrendingUp className="w-10 h-10 opacity-80" />
                  </div>
                </div>

                {/* Pending Withdrawals */}
                <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90">Retire nan Tann</p>
                      <p className="text-3xl font-bold" data-testid="pending-withdrawals">
                        ${adminCommissions?.pendingWithdrawals || '0.00'}
                      </p>
                    </div>
                    <Settings className="w-10 h-10 opacity-80" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Withdrawal Configuration */}
          <Card>
            <CardHeader>
              <CardTitle>🏦 Konfigirasyon Retire Lajan</CardTitle>
              <CardDescription>Paramèt pou retire lajan admin yo</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Bank Account Info */}
                <div className="space-y-4">
                  <h4 className="font-semibold flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    Enfomasyon Kont Bank
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="bankName">Non Bank</Label>
                      <Input
                        id="bankName"
                        placeholder="Sogebank, BUH, Unibank..."
                        defaultValue="Sogebank"
                        data-testid="input-bank-name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="accountNumber">Nimewo Kont</Label>
                      <Input
                        id="accountNumber"
                        placeholder="XXXX-XXXX-XXXX"
                        defaultValue="****-****-1234"
                        data-testid="input-account-number"
                      />
                    </div>
                    <div>
                      <Label htmlFor="accountName">Non Titilè Kont</Label>
                      <Input
                        id="accountName"
                        placeholder="Non ak siyati"
                        defaultValue="CashMax Haiti"
                        data-testid="input-account-name"
                      />
                    </div>
                  </div>
                </div>

                {/* Digital Wallet Info */}
                <div className="space-y-4">
                  <h4 className="font-semibold flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    Wallet Dijital
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="moncashNumber">Moncash</Label>
                      <Input
                        id="moncashNumber"
                        placeholder="+509 XXXX XXXX"
                        defaultValue="+509 ****-****"
                        data-testid="input-moncash-number"
                      />
                    </div>
                    <div>
                      <Label htmlFor="paypalEmail">PayPal Email</Label>
                      <Input
                        id="paypalEmail"
                        type="email"
                        placeholder="admin@cashmax.ht"
                        defaultValue="admin@cashmax.ht"
                        data-testid="input-paypal-email"
                      />
                    </div>
                    <div>
                      <Label htmlFor="zelleEmail">Zelle Email</Label>
                      <Input
                        id="zelleEmail"
                        type="email"
                        placeholder="admin@cashmax.ht"
                        defaultValue="admin@cashmax.ht"
                        data-testid="input-zelle-email"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button className="bg-green-600 hover:bg-green-700" data-testid="button-save-withdrawal-config">
                  <Save className="w-4 h-4 mr-2" />
                  Sove Konfigirasyon
                </Button>
                <Button variant="outline" data-testid="button-test-withdrawal">
                  <Settings className="w-4 h-4 mr-2" />
                  Teste Retire
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Withdrawal History */}
          <Card>
            <CardHeader>
              <CardTitle>📋 Istwa Retire Lajan</CardTitle>
              <CardDescription>Dènye retire lajan admin yo</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3" data-testid="withdrawal-history">
                {[
                  {
                    id: 1,
                    amount: 250.00,
                    method: "Moncash",
                    status: "Konplete",
                    date: "2024-12-10T10:30:00",
                    reference: "WD-2024-001"
                  },
                  {
                    id: 2,
                    amount: 500.00,
                    method: "Bank Transfer",
                    status: "Nan Pwosesis",
                    date: "2024-12-09T15:45:00",
                    reference: "WD-2024-002"
                  },
                  {
                    id: 3,
                    amount: 150.00,
                    method: "PayPal",
                    status: "Konplete",
                    date: "2024-12-08T09:20:00",
                    reference: "WD-2024-003"
                  }
                ].map((withdrawal) => (
                  <div key={withdrawal.id} className="flex justify-between items-center p-4 bg-muted rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <DollarSign className="w-8 h-8 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">Retire ${withdrawal.amount.toFixed(2)}</p>
                        <p className="text-sm text-muted-foreground">
                          {withdrawal.method} • {withdrawal.reference}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(withdrawal.date).toLocaleString('fr-FR')}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        withdrawal.status === 'Konplete' 
                          ? 'bg-green-100 text-green-600' 
                          : 'bg-yellow-100 text-yellow-600'
                      }`}>
                        {withdrawal.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button className="mt-4 w-full bg-blue-600 hover:bg-blue-700" data-testid="button-new-withdrawal">
                <Plus className="w-4 h-4 mr-2" />
                Nouvo Retire Lajan
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="services" className="space-y-6">
          {/* Service Management */}
          <Card>
            <CardHeader>
              <CardTitle>Jesyon Sèvis</CardTitle>
              <CardDescription>Aktive oswa deaktive sèvis yo</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { 
                    id: 'gaming', 
                    name: 'Gaming Top-up', 
                    description: 'Free Fire, PUBG, Mobile Legends', 
                    icon: Gamepad2,
                    enabled: true 
                  },
                  { 
                    id: 'exchange', 
                    name: 'Echanj Rapid', 
                    description: 'Moncash, Natcash, USD, HTG', 
                    icon: RefreshCw,
                    enabled: true 
                  },
                  { 
                    id: 'transfer', 
                    name: 'Transfert Global', 
                    description: 'Zelle, Cash App, CAM, Uni-Transfer', 
                    icon: Globe,
                    enabled: true 
                  }
                ].map((service) => {
                  const IconComponent = service.icon;
                  return (
                    <div key={service.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                      <div className="flex items-center space-x-3">
                        <IconComponent className="w-6 h-6 text-primary" />
                        <div>
                          <h4 className="font-medium">{service.name}</h4>
                          <p className="text-sm text-muted-foreground">{service.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className={`text-sm px-2 py-1 rounded-full ${
                          service.enabled ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                        }`}>
                          {service.enabled ? 'Aktif' : 'Deaktive'}
                        </span>
                        <Switch 
                          checked={service.enabled}
                          data-testid={`switch-service-${service.id}`}
                        />
                        <Button variant="ghost" size="sm" data-testid={`button-edit-service-${service.id}`}>
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <Button className="mt-4 gradient-bg" data-testid="button-add-service">
                <Plus className="w-4 h-4 mr-2" />
                Ajoute Nouvo Sèvis
              </Button>
            </CardContent>
          </Card>

          {/* Payment Methods */}
          <Card>
            <CardHeader>
              <CardTitle>Metòd Peman</CardTitle>
              <CardDescription>Jesyon metòd peman ak retire yo</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {paymentMethods.map((method: any) => (
                  <div key={method.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <i className={`${method.icon} text-xl`}></i>
                      <div>
                        <h4 className="font-medium">{method.name}</h4>
                        <p className="text-sm text-muted-foreground capitalize">{method.type}</p>
                      </div>
                    </div>
                    <Switch 
                      checked={method.enabled}
                      data-testid={`switch-payment-${method.id}`}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Analytics Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Analiz Pèfòmans</CardTitle>
              <CardDescription>Estatistik ak analiz biznis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Revenus pa Sèvis</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="flex items-center gap-2">
                        <Gamepad2 className="w-4 h-4 text-purple-600" />
                        Gaming
                      </span>
                      <span className="font-semibold">45%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-green-600" />
                        Transfert
                      </span>
                      <span className="font-semibold">35%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="flex items-center gap-2">
                        <RefreshCw className="w-4 h-4 text-blue-600" />
                        Echanj
                      </span>
                      <span className="font-semibold">20%</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Metrik Pèfòmans</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>To Success:</span>
                      <span className="font-semibold text-green-600">98.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tan Reponn Mwayèn:</span>
                      <span className="font-semibold">2.3s</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Itilizatè Aktif:</span>
                      <span className="font-semibold">{adminStats?.activeUsers || 0}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
