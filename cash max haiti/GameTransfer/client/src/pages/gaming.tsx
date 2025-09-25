import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Search, Gamepad2, X } from "lucide-react";
import { GAME_CATEGORIES, GAMING_PACKAGES } from "@/lib/constants";

export default function GamingPage() {
  const [selectedGame, setSelectedGame] = useState("");
  const [selectedPackage, setSelectedPackage] = useState<any>(null);
  const [playerId, setPlayerId] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: user } = useQuery<any>({
    queryKey: ["/api/user"],
  });

  const { data: commissionSettings } = useQuery<any[]>({
    queryKey: ["/api/commission-settings"],
  });

  const gamingMutation = useMutation({
    mutationFn: async (data: { game: string; playerId: string; package: any }) => {
      if (!user?.id) throw new Error("User not found");
      
      return apiRequest("POST", "/api/transactions", {
        userId: user.id,
        type: "gaming",
        amount: data.package.price.toString(),
        method: "gaming_topup",
        status: "completed",
        details: {
          game: data.game,
          playerId: data.playerId,
          package: data.package
        }
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      toast({
        title: "Siksè!",
        description: "Gaming top-up konplè ak siksè!",
      });
      setShowModal(false);
      setSelectedGame("");
      setPlayerId("");
      setSelectedPackage(null);
    },
    onError: (error: any) => {
      toast({
        title: "Erè",
        description: error.message || "Pa ka konplè top-up la. Eseye ankò.",
        variant: "destructive",
      });
    },
  });

  const calculateTotal = () => {
    if (!selectedPackage) return { baseAmount: 0, commission: 0, total: 0 };
    
    const baseAmount = selectedPackage.price;
    const gamingCommission = commissionSettings?.find((s: any) => s.type === 'gaming');
    const commissionRate = gamingCommission ? parseFloat(gamingCommission.rate) : 3;
    const commission = baseAmount * (commissionRate / 100);
    const total = baseAmount + commission;
    
    return { baseAmount, commission, total };
  };

  const handleGameSelect = (game: string) => {
    setSelectedGame(game);
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedGame || !playerId || !selectedPackage) {
      toast({
        title: "Erè",
        description: "Tanpri ranpli tout enfòmasyon yo.",
        variant: "destructive",
      });
      return;
    }

    const { total } = calculateTotal();
    const userBalance = parseFloat(user?.balance || "0");
    
    if (total > userBalance) {
      toast({
        title: "Erè",
        description: "Ou pa gen ase kòb nan kont ou a.",
        variant: "destructive",
      });
      return;
    }

    gamingMutation.mutate({ game: selectedGame, playerId, package: selectedPackage });
  };

  const { baseAmount, commission, total } = calculateTotal();

  const popularGames = ['Free Fire', 'PUBG Mobile', 'Mobile Legends', 'Roblox'];
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">🎮 Gaming Top-up</h2>
        <div className="flex items-center space-x-2">
          <Search className="w-5 h-5 text-muted-foreground" />
          <Input 
            type="text" 
            placeholder="Chèche jwèt..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-64"
            data-testid="input-search-games"
          />
        </div>
      </div>

      {/* Popular Games Section */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-xl">
        <h3 className="text-xl font-semibold mb-4">Jwèt Pi Popilè Yo</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {popularGames.map((game, index) => (
            <button 
              key={index} 
              className="bg-white bg-opacity-20 p-4 rounded-lg hover:bg-white hover:bg-opacity-30 transition-colors"
              onClick={() => handleGameSelect(game)}
              data-testid={`popular-game-${game.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="text-2xl mb-2">🎮</div>
              <p className="font-semibold text-sm">{game}</p>
              <p className="text-xs opacity-75">Top-up rapid</p>
            </button>
          ))}
        </div>
      </div>

      {/* Game Categories */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {GAME_CATEGORIES.map((category) => (
          <div key={category.id} className="bg-card rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-3 mb-4">
              <div className="text-3xl">{category.icon}</div>
              <div>
                <h3 className="text-lg font-semibold">{category.name}</h3>
                {category.popular && (
                  <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">Popilè</span>
                )}
              </div>
            </div>
            <div className="space-y-2">
              {category.games
                .filter(game => !searchTerm || game.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((game, index) => (
                <button 
                  key={index}
                  className="w-full text-left p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                  onClick={() => handleGameSelect(game)}
                  data-testid={`game-${game.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{game}</span>
                    <span className="text-sm text-green-600">3% komisyon</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Gaming Top-up Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="max-w-md" data-testid="modal-gaming-topup">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Gamepad2 className="w-5 h-5 text-purple-600" />
              {selectedGame} Top-up
            </DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="playerId">User ID oswa Player ID</Label>
              <Input 
                id="playerId"
                type="text" 
                value={playerId}
                onChange={(e) => setPlayerId(e.target.value)}
                placeholder="Antre Player ID ou a"
                data-testid="input-player-id"
              />
            </div>
            
            <div>
              <Label>Chwazi Pakè</Label>
              <div className="grid grid-cols-1 gap-3 mt-2">
                {GAMING_PACKAGES.map((pkg, index) => (
                  <button 
                    key={index} 
                    type="button"
                    onClick={() => setSelectedPackage(pkg)}
                    className={`p-3 border-2 rounded-lg text-left transition-colors ${
                      selectedPackage?.diamonds === pkg.diamonds
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-border hover:border-purple-300'
                    }`}
                    data-testid={`package-${pkg.diamonds}`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-semibold">{pkg.diamonds} 💎</div>
                        <div className="text-sm text-muted-foreground">Diamonds/UC/Robux</div>
                      </div>
                      <div className="text-sm font-semibold text-green-600">
                        HTG {pkg.price.toLocaleString()}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {selectedPackage && (
              <div className="bg-muted p-4 rounded-lg" data-testid="gaming-summary">
                <div className="flex justify-between text-sm">
                  <span>Kantite:</span>
                  <span>HTG {baseAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Komisyon (3%):</span>
                  <span>HTG {commission.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-semibold border-t border-border pt-2 mt-2">
                  <span>Total:</span>
                  <span>HTG {total.toLocaleString()}</span>
                </div>
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full gradient-bg"
              disabled={gamingMutation.isPending || !selectedPackage || !playerId}
              data-testid="button-confirm-topup"
            >
              {gamingMutation.isPending ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Ap Pwosese...
                </div>
              ) : (
                <>
                  <Gamepad2 className="w-4 h-4 mr-2" />
                  Konfime Top-up
                </>
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
