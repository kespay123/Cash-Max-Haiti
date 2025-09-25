export const TRANSFER_METHODS = [
  {
    id: 'zelle',
    name: 'Zelle',
    logo: '💸',
    fee: 2.5,
    time: '2-5 min',
    popular: true,
    description: 'Transfert rapid ak Zelle nan USA'
  },
  {
    id: 'cashapp',
    name: 'Cash App',
    logo: '💚',
    fee: 2.8,
    time: '3-10 min',
    popular: true,
    description: 'Resevwa lajan nan Cash App ou a'
  },
  {
    id: 'cam',
    name: 'CAM Transfer',
    logo: '🏦',
    fee: 1.5,
    time: '1-5 min',
    popular: true,
    description: 'CAM ak ajans yo nan Ayiti'
  },
  {
    id: 'unitransfer',
    name: 'Uni-Transfer',
    logo: '🚀',
    fee: 2.0,
    time: '5-15 min',
    popular: true,
    description: 'Rezo Uni-Transfer mondyal'
  }
];

export const GAME_CATEGORIES = [
  {
    id: 1,
    name: 'Battle Royale',
    games: ['Free Fire', 'PUBG Mobile', 'Call of Duty Mobile'],
    icon: '🔫',
    popular: true
  },
  {
    id: 2,
    name: 'MOBA',
    games: ['Mobile Legends', 'Arena of Valor'],
    icon: '⚔️',
    popular: true
  },
  {
    id: 3,
    name: 'Casual',
    games: ['Roblox', 'Minecraft'],
    icon: '🎯',
    popular: true
  }
];

export const GAMING_PACKAGES = [
  { diamonds: 100, price: 250 },
  { diamonds: 310, price: 750 },
  { diamonds: 520, price: 1250 },
  { diamonds: 1080, price: 2500 },
  { diamonds: 2200, price: 5000 }
];

export const EXCHANGE_METHODS = [
  'Moncash',
  'Natcash',
  'USD Cash',
  'HTG Cash'
];
