import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, Clock, DollarSign, Users, Heart, TrendingDown, Shield, Smartphone } from "lucide-react";
import { Link } from "wouter";

export default function TransferPage() {
  const { data: user } = useQuery<any>({
    queryKey: ["/api/user"],
  });

  const { data: transactions = [] } = useQuery<any[]>({
    queryKey: ["/api/transactions", user?.id],
    enabled: !!user?.id,
  });

  const transferServices = [
    {
      id: 'western-union',
      name: 'Western Union',
      logo: '🏪',
      color: 'bg-yellow-500',
      textColor: 'text-yellow-500',
      bgColor: 'bg-yellow-50',
      darkBgColor: 'dark:bg-yellow-950',
      time: '15-30 min',
      fee: 'Min $5',
      description: 'Rezo pi gwo nan mond lan',
      countries: '200+ peyi',
      path: '/transfer/western-union',
      popular: true
    },
    {
      id: 'moneygram',
      name: 'MoneyGram',
      logo: '🏪',
      color: 'bg-blue-600',
      textColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
      darkBgColor: 'dark:bg-blue-950',
      time: '10-20 min',
      fee: 'Min $4',
      description: 'Global ak konfyans',
      countries: '200+ peyi',
      path: '/transfer/moneygram',
      popular: true
    },
    {
      id: 'cam-transfer',
      name: 'CAM Transfer',
      logo: '💚',
      color: 'bg-green-600',
      textColor: 'text-green-600',
      bgColor: 'bg-green-50',
      darkBgColor: 'dark:bg-green-950',
      time: '5-15 min',
      fee: 'Min $3',
      description: 'Pou kominotè ayisyen an',
      countries: 'Ayiti ak Karayib',
      path: '/transfer/cam-transfer',
      popular: true
    },
    {
      id: 'ria-transfer',
      name: 'Ria Transfer',
      logo: '🏪',
      color: 'bg-red-600',
      textColor: 'text-red-600',
      bgColor: 'bg-red-50',
      darkBgColor: 'dark:bg-red-950',
      time: '10-30 min',
      fee: 'Min $4.50',
      description: 'Depi 1987, ak konfyans',
      countries: '190+ peyi',
      path: '/transfer/ria-transfer',
      popular: false
    },
    {
      id: 'zelle',
      name: 'Zelle',
      logo: '📱',
      color: 'bg-purple-600',
      textColor: 'text-purple-600',
      bgColor: 'bg-purple-50',
      darkBgColor: 'dark:bg-purple-950',
      time: '1-3 min',
      fee: 'GRATIS',
      description: 'Bank nan bank nan USA',
      countries: 'USA sèlman',
      path: '/transfer/zelle',
      popular: true
    },
    {
      id: 'paypal-transfer',
      name: 'PayPal',
      logo: '💳',
      color: 'bg-blue-500',
      textColor: 'text-blue-500',
      bgColor: 'bg-blue-50',
      darkBgColor: 'dark:bg-blue-950',
      time: 'Imedyat',
      fee: '2.9% + $0.49',
      description: 'Platfòm pi konnen nan',
      countries: '200+ peyi',
      path: '/transfer/paypal',
      popular: true
    },
    {
      id: 'wise',
      name: 'Wise',
      logo: '🌍',
      color: 'bg-green-500',
      textColor: 'text-green-500',
      bgColor: 'bg-green-50',
      darkBgColor: 'dark:bg-green-950',
      time: '1-2 jou',
      fee: 'Depi 0.6%',
      description: 'To echanj pi bon an',
      countries: '80+ peyi',
      path: '/transfer/wise',
      popular: false
    }
  ];

  const popularServices = transferServices.filter(service => service.popular);
  const recentTransfers = transactions.filter((t: any) => t.type === 'transfer').slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-foreground">🌍 Transfert Entènasyonal</h1>
        <p className="text-muted-foreground text-lg">Voye lajan nan mond antye ak sekirite ak vitès</p>
        <div className="flex justify-center space-x-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Globe className="w-4 h-4" />
            200+ Peyi
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            1M+ Itilizatè
          </span>
          <span className="flex items-center gap-1">
            <Shield className="w-4 h-4" />
            100% Solid
          </span>
        </div>
      </div>

      {/* Popular Services */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">🔥 Sèvis Pi Popilè Yo</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularServices.map((service) => (
            <Link key={service.id} href={service.path}>
              <Card className={`hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary ${service.bgColor} ${service.darkBgColor}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 ${service.color} text-white rounded-lg flex items-center justify-center text-2xl`}>
                        {service.logo}
                      </div>
                      <div>
                        <CardTitle className={`text-lg ${service.textColor}`}>{service.name}</CardTitle>
                        <CardDescription className="text-sm">{service.description}</CardDescription>
                      </div>
                    </div>
                    {service.id === 'zelle' && (
                      <div className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs font-bold">
                        GRATIS
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>{service.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-muted-foreground" />
                      <span>{service.fee}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-muted-foreground" />
                      <span>{service.countries}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span className="text-green-600 font-semibold">Disponib</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* All Services */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">📋 Tout Sèvis Yo</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {transferServices.map((service) => (
            <Link key={service.id} href={service.path}>
              <Card className="hover:shadow-md transition-all duration-200 cursor-pointer hover:border-primary">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 ${service.color} text-white rounded-lg flex items-center justify-center text-lg`}>
                        {service.logo}
                      </div>
                      <div>
                        <h3 className="font-semibold text-base">{service.name}</h3>
                        <p className="text-sm text-muted-foreground">{service.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold">{service.time}</div>
                      <div className="text-xs text-muted-foreground">{service.fee}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Transfers */}
      {recentTransfers.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">📝 Dènye Transfert Yo</h2>
          <div className="space-y-3">
            {recentTransfers.map((transfer: any) => (
              <Card key={transfer.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold">${transfer.amount} USD</p>
                      <p className="text-sm text-muted-foreground">
                        {transfer.details?.service || 'Transfer Service'} • 
                        {new Date(transfer.createdAt).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    transfer.status === 'completed' 
                      ? 'bg-green-100 text-green-600'
                      : transfer.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-600'  
                      : 'bg-red-100 text-red-600'
                  }`}>
                    {transfer.status === 'completed' ? 'Konplete' : 
                     transfer.status === 'pending' ? 'Nan Tann' : 'Echwe'}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Info Section */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-800 dark:text-blue-200">ℹ️ Enfomasyon Enpòtan</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>• Chak sèvis gen pwòp kondisyon ak pri yo</p>
          <p>• Nou aksepte USD, HTG, ak lòt monè yo</p>
          <p>• Tout transfert yo gen asiran ak sekirite maksimòm</p>
          <p>• Support 24/7 disponib pou ede w</p>
          <p>• Nou ka anile oswa remèt lajan an si gen pwoblèm</p>
        </CardContent>
      </Card>
    </div>
  );
}