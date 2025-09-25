export interface Translation {
  // Common
  home: string;
  gaming: string;
  exchange: string;
  transfer: string;
  admin: string;
  balance: string;
  amount: string;
  submit: string;
  cancel: string;
  back: string;
  next: string;
  save: string;
  delete: string;
  edit: string;
  loading: string;
  error: string;
  success: string;
  
  // Navigation & Header
  cashmax: string;
  welcomeMessage: string;
  language: string;
  
  // Gaming Page
  gamingTitle: string;
  gamingDescription: string;
  selectGame: string;
  selectAmount: string;
  selectPayment: string;
  totalCost: string;
  commission: string;
  buyNow: string;
  
  // Exchange Page
  exchangeTitle: string;
  exchangeDescription: string;
  fromCurrency: string;
  toCurrency: string;
  exchangeRate: string;
  youGet: string;
  exchangeNow: string;
  
  // Transfer Page
  transferTitle: string;
  transferDescription: string;
  selectService: string;
  westernUnion: string;
  moneyGram: string;
  camTransfer: string;
  riaTransfer: string;
  zelle: string;
  paypal: string;
  wise: string;
  
  // Transfer Forms
  senderName: string;
  receiverName: string;
  receiverEmail: string;
  receiverPhone: string;
  receiverCountry: string;
  receiverCity: string;
  receiverCurrency: string;
  purpose: string;
  estimatedTime: string;
  transferNow: string;
  
  // Admin Panel
  adminPanel: string;
  statistics: string;
  commissions: string;
  commissionSettings: string;
  paymentMethods: string;
  adminAccount: string;
  totalUsers: string;
  totalTransactions: string;
  totalRevenue: string;
  totalCommissions: string;
  withdrawalMethod: string;
  bankAccount: string;
  paypalEmail: string;
  mobilePayment: string;
  
  // Messages
  transferInitiated: string;
  transferFailed: string;
  insufficientBalance: string;
  commissionUpdated: string;
  profileUpdated: string;
  
  // Status
  completed: string;
  pending: string;
  failed: string;
  
  // Additional Home Page
  welcomeBack: string;
  currentBalance: string;
  addMoney: string;
  withdraw: string;
  quickActions: string;
  recentTransactions: string;
  viewAll: string;
  history: string;
  
  // Contact & Support
  contact: string;
  support: string;
  contactUs: string;
  reportProblem: string;
  problemDescription: string;
  sendMessage: string;
  messageReceived: string;
  
  // Profile & Registration
  profile: string;
  editProfile: string;
  personalInfo: string;
  accountSettings: string;
  updateProfile: string;
  updateFailed: string;
  saving: string;
  verified: string;
  regular: string;
  accountType: string;
  accountStatus: string;
  userNotFound: string;
  manageAccountInfo: string;
  memberSince: string;
  register: string;
  registerDescription: string;
  login: string;
  logout: string;
  username: string;
  password: string;
  confirmPassword: string;
  email: string;
  phone: string;
  fullName: string;
  createAccount: string;
  accountCreated: string;
  registrationFailed: string;
  alreadyHaveAccount: string;
  dontHaveAccount: string;
  backToHome: string;
  
  // Validation messages
  usernameRequired: string;
  usernameTooShort: string;
  usernameTooLong: string;
  emailRequired: string;
  emailInvalid: string;
  passwordRequired: string;
  passwordTooShort: string;
  confirmPasswordRequired: string;
  passwordsDoNotMatch: string;
  
  // Security & Verification
  security: string;
  verification: string;
  verifyAccount: string;
  simVerification: string;
  enterVerificationCode: string;
  verificationCode: string;
  verify: string;
  resendCode: string;
  accountVerified: string;
  verificationFailed: string;
  
  // Phone Verification
  phoneVerification: string;
  verifyPhone: string;
  enterPhoneNumber: string;
  phoneNumber: string;
  sendCode: string;
  enterCode: string;
  verifyCode: string;
  phoneVerified: string;
  phoneNotVerified: string;
  codeSent: string;
  codeExpired: string;
  invalidCode: string;
  skipVerification: string;
}

export type Language = 'ht' | 'fr' | 'en' | 'es';

export const translations: Record<Language, Translation> = {
  ht: {
    // Common - Kreyòl Ayisyen
    home: "Akèy",
    gaming: "Jwèt",
    exchange: "Echanj",
    transfer: "Transfert",
    admin: "Admin",
    balance: "Balans",
    amount: "Kantite",
    submit: "Soumèt",
    cancel: "Anile",
    back: "Tounen",
    next: "Swivan",
    save: "Sove",
    delete: "Efase",
    edit: "Modifye",
    loading: "K ap chaje...",
    error: "Erè",
    success: "Siksè",
    
    // Navigation & Header
    cashmax: "CashMax Haiti 🇭🇹",
    welcomeMessage: "Byenvini nan CashMax Haiti! 🇭🇹 Pwodwi finansye ki pi vit ak pi sekirite nan peyi a!",
    language: "Lang",
    
    // Gaming Page
    gamingTitle: "🎮 Rechaj Jwèt yo",
    gamingDescription: "Achte kredi pou jwèt yo ak komisyon ki ba anpil",
    selectGame: "Chwazi Jwèt",
    selectAmount: "Chwazi Kantite",
    selectPayment: "Chwazi Metòd Peman",
    totalCost: "Total ak Komisyon",
    commission: "Komisyon",
    buyNow: "Achte Kounye a",
    
    // Exchange Page
    exchangeTitle: "💱 Echanj Rapid",
    exchangeDescription: "Chanje lajan ou rapidman ak rate ki bon",
    fromCurrency: "Soti nan",
    toCurrency: "Rive nan",
    exchangeRate: "To Echanj",
    youGet: "Ou pral resevwa",
    exchangeNow: "Echanje Kounye a",
    
    // Transfer Page
    transferTitle: "📤 Transfert Entenasyonal",
    transferDescription: "Voye lajan nan tout kote nan mond lan ak sekirite maksimòm",
    selectService: "Chwazi Sèvis",
    westernUnion: "Western Union",
    moneyGram: "MoneyGram",
    camTransfer: "CAM Transfer",
    riaTransfer: "Ria Transfer",
    zelle: "Zelle",
    paypal: "PayPal",
    wise: "Wise",
    
    // Transfer Forms
    senderName: "Non Moun k ap Voye a",
    receiverName: "Non Moun k ap Resevwa a",
    receiverEmail: "Email Resevè a",
    receiverPhone: "Telefòn Resevè a",
    receiverCountry: "Peyi Resevè a",
    receiverCity: "Vil Resevè a",
    receiverCurrency: "Lajan Resevè a",
    purpose: "Rezon Transfert lan",
    estimatedTime: "Tan Estime",
    transferNow: "Transfere Kounye a",
    
    // Admin Panel
    adminPanel: "Panel Admin",
    statistics: "Estatistik",
    commissions: "Komisyon yo",
    commissionSettings: "Paramèt Komisyon",
    paymentMethods: "Metòd Peman",
    adminAccount: "Kont Admin",
    totalUsers: "Total Itilizatè",
    totalTransactions: "Total Tranzaksyon",
    totalRevenue: "Total Benefis",
    totalCommissions: "Total Komisyon",
    withdrawalMethod: "Metòd Retrè",
    bankAccount: "Kont Bank",
    paypalEmail: "Email PayPal",
    mobilePayment: "Peman Mobil",
    
    // Messages
    transferInitiated: "✅ Transferans Kòmanse",
    transferFailed: "❌ Transferans Echwe",
    insufficientBalance: "Pa gen ase lajan nan kont ou a",
    commissionUpdated: "Komisyon yo ajou",
    profileUpdated: "Pwofil ou ajou ak siksè!",
    
    // Status
    completed: "Konplè",
    pending: "An Kous",
    failed: "Echwe",
    
    // Additional Home Page
    welcomeBack: "Byenvini ankò",
    currentBalance: "Balans Kounye a",
    addMoney: "Ajoute Kòb",
    withdraw: "Retire Kòb",
    quickActions: "Aksyon Rapid",
    recentTransactions: "Tranzaksyon yo ki Fèk Fèt",
    viewAll: "Gade Tout",
    history: "Istwa",
    
    // Contact & Support
    contact: "Kontak",
    support: "Sipò",
    contactUs: "Kontakte Nou",
    reportProblem: "Rapòte Pwoblèm",
    problemDescription: "Dekri Pwoblèm lan",
    sendMessage: "Voye Mesaj",
    messageReceived: "Nou resevwa mesaj ou a. N ap reponn ou nan 24 èdtan",
    
    // Profile & Registration
    profile: "Pwofil",
    editProfile: "Modifye Pwofil",
    personalInfo: "Enfòmasyon Pèsonèl",
    accountSettings: "Paramèt Kont",
    updateProfile: "Apdeyt Pwofil",
    updateFailed: "Apdeyt la echwe",
    saving: "K ap sove...",
    verified: "Verifye",
    regular: "Regilye",
    accountType: "Tip Kont",
    accountStatus: "Estati Kont",
    userNotFound: "Itilizatè a pa jwenn",
    manageAccountInfo: "Jere enfòmasyon kont ou",
    memberSince: "Manm depi",
    register: "Enskri",
    registerDescription: "Kreye kont CashMax Haiti ou pou kòmanse",
    login: "Konekte",
    logout: "Dekonekte",
    username: "Non Itilizatè",
    password: "Mo de Pase",
    confirmPassword: "Konfime Mo de Pase",
    email: "Email",
    phone: "Telefòn",
    fullName: "Non Konple",
    createAccount: "Kreye Kont",
    accountCreated: "Kont ou kreye ak siksè! Ou ka konekte kounye a.",
    registrationFailed: "Enskripsyon echwe",
    alreadyHaveAccount: "Ou gen yon kont deja?",
    dontHaveAccount: "Ou pa gen kont?",
    backToHome: "Tounen nan Akèy",
    
    // Validation messages
    usernameRequired: "Non itilizatè obligatò",
    usernameTooShort: "Non itilizatè dwe gen omwen 3 karaktè",
    usernameTooLong: "Non itilizatè dwe gen mwens pase 50 karaktè",
    emailRequired: "Email obligatò",
    emailInvalid: "Tanpri antre yon email ki valid",
    passwordRequired: "Mo de pase obligatò",
    passwordTooShort: "Mo de pase dwe gen omwen 6 karaktè",
    confirmPasswordRequired: "Tanpri konfime mo de pase ou",
    passwordsDoNotMatch: "Mo de pase yo pa menm jan",
    
    // Security & Verification
    security: "Sekirite",
    verification: "Verifikasyon",
    verifyAccount: "Verifye Kont ou",
    simVerification: "Verifikasyon SIM",
    enterVerificationCode: "Antre kòd verifikasyon an",
    verificationCode: "Kòd Verifikasyon",
    verify: "Verifye",
    resendCode: "Voye Kòd Ankò",
    accountVerified: "Kont ou verifye",
    verificationFailed: "Verifikasyon echwe",
    
    // Phone Verification
    phoneVerification: "Verifikasyon Telefòn",
    verifyPhone: "Verifye Telefòn ou",
    enterPhoneNumber: "Antre Nimewo Telefòn ou",
    phoneNumber: "Nimewo Telefòn",
    sendCode: "Voye Kòd",
    enterCode: "Antre Kòd lan",
    verifyCode: "Verifye Kòd",
    phoneVerified: "Telefòn Verifye",
    phoneNotVerified: "Telefòn Pa Verifye",
    codeSent: "Kòd lan voye!",
    codeExpired: "Kòd lan ekspire",
    invalidCode: "Kòd pa bon",
    skipVerification: "Sote Verifikasyon",
  },
  
  fr: {
    // Common - Français
    home: "Accueil",
    gaming: "Gaming",
    exchange: "Change",
    transfer: "Transfert",
    admin: "Admin",
    balance: "Solde",
    amount: "Montant",
    submit: "Soumettre",
    cancel: "Annuler",
    back: "Retour",
    next: "Suivant",
    save: "Sauvegarder",
    delete: "Supprimer",
    edit: "Modifier",
    loading: "Chargement...",
    error: "Erreur",
    success: "Succès",
    
    // Navigation & Header
    cashmax: "CashMax Haïti 🇭🇹",
    welcomeMessage: "Bienvenue chez CashMax Haïti! 🇭🇹 Les services financiers les plus rapides et sécurisés du pays!",
    language: "Langue",
    
    // Gaming Page
    gamingTitle: "🎮 Recharge Gaming",
    gamingDescription: "Achetez des crédits de jeu avec de faibles commissions",
    selectGame: "Sélectionner le Jeu",
    selectAmount: "Sélectionner le Montant",
    selectPayment: "Méthode de Paiement",
    totalCost: "Total avec Commission",
    commission: "Commission",
    buyNow: "Acheter Maintenant",
    
    // Exchange Page
    exchangeTitle: "💱 Change Rapide",
    exchangeDescription: "Changez votre argent rapidement avec de bons taux",
    fromCurrency: "De",
    toCurrency: "Vers",
    exchangeRate: "Taux de Change",
    youGet: "Vous recevrez",
    exchangeNow: "Changer Maintenant",
    
    // Transfer Page
    transferTitle: "📤 Transfert International",
    transferDescription: "Envoyez de l'argent partout dans le monde en toute sécurité",
    selectService: "Choisir le Service",
    westernUnion: "Western Union",
    moneyGram: "MoneyGram",
    camTransfer: "CAM Transfer",
    riaTransfer: "Ria Transfer",
    zelle: "Zelle",
    paypal: "PayPal",
    wise: "Wise",
    
    // Transfer Forms
    senderName: "Nom de l'Expéditeur",
    receiverName: "Nom du Destinataire",
    receiverEmail: "Email du Destinataire",
    receiverPhone: "Téléphone du Destinataire",
    receiverCountry: "Pays du Destinataire",
    receiverCity: "Ville du Destinataire",
    receiverCurrency: "Devise du Destinataire",
    purpose: "Motif du Transfert",
    estimatedTime: "Temps Estimé",
    transferNow: "Transférer Maintenant",
    
    // Admin Panel
    adminPanel: "Panneau Admin",
    statistics: "Statistiques",
    commissions: "Commissions",
    commissionSettings: "Paramètres de Commission",
    paymentMethods: "Méthodes de Paiement",
    adminAccount: "Compte Admin",
    totalUsers: "Total Utilisateurs",
    totalTransactions: "Total Transactions",
    totalRevenue: "Revenus Totaux",
    totalCommissions: "Commissions Totales",
    withdrawalMethod: "Méthode de Retrait",
    bankAccount: "Compte Bancaire",
    paypalEmail: "Email PayPal",
    mobilePayment: "Paiement Mobile",
    
    // Messages
    transferInitiated: "✅ Transfert Initié",
    transferFailed: "❌ Transfert Échoué",
    insufficientBalance: "Solde insuffisant sur votre compte",
    commissionUpdated: "Commissions mises à jour",
    profileUpdated: "Profil mis à jour avec succès!",
    
    // Status
    completed: "Terminé",
    pending: "En Cours",
    failed: "Échoué",
    
    // Additional Home Page
    welcomeBack: "Bienvenue à nouveau",
    currentBalance: "Solde Actuel",
    addMoney: "Ajouter de l'Argent",
    withdraw: "Retirer",
    quickActions: "Actions Rapides",
    recentTransactions: "Transactions Récentes",
    viewAll: "Voir Tout",
    history: "Historique",
    
    // Contact & Support
    contact: "Contact",
    support: "Support",
    contactUs: "Nous Contacter",
    reportProblem: "Signaler un Problème",
    problemDescription: "Description du Problème",
    sendMessage: "Envoyer le Message",
    messageReceived: "Nous avons reçu votre message. Nous vous répondrons dans les 24h",
    
    // Profile & Registration
    profile: "Profil",
    editProfile: "Modifier le Profil",
    personalInfo: "Informations Personnelles",
    accountSettings: "Paramètres du Compte",
    updateProfile: "Mettre à jour le Profil",
    updateFailed: "Échec de la mise à jour",
    saving: "Sauvegarde...",
    verified: "Vérifié",
    regular: "Régulier",
    accountType: "Type de Compte",
    accountStatus: "Statut du Compte",
    userNotFound: "Utilisateur non trouvé",
    manageAccountInfo: "Gérer les informations de votre compte",
    memberSince: "Membre depuis",
    register: "S'inscrire",
    registerDescription: "Créez votre compte CashMax Haïti pour commencer",
    login: "Se Connecter",
    logout: "Se Déconnecter",
    username: "Nom d'utilisateur",
    password: "Mot de Passe",
    confirmPassword: "Confirmer le Mot de Passe",
    email: "Email",
    phone: "Téléphone",
    fullName: "Nom Complet",
    createAccount: "Créer un Compte",
    accountCreated: "Compte créé avec succès! Vous pouvez maintenant vous connecter.",
    registrationFailed: "Inscription échouée",
    alreadyHaveAccount: "Vous avez déjà un compte?",
    dontHaveAccount: "Vous n'avez pas de compte?",
    backToHome: "Retour à l'accueil",
    
    // Validation messages
    usernameRequired: "Nom d'utilisateur requis",
    usernameTooShort: "Le nom d'utilisateur doit avoir au moins 3 caractères",
    usernameTooLong: "Le nom d'utilisateur doit avoir moins de 50 caractères",
    emailRequired: "Email requis",
    emailInvalid: "Veuillez entrer une adresse email valide",
    passwordRequired: "Mot de passe requis",
    passwordTooShort: "Le mot de passe doit avoir au moins 6 caractères",
    confirmPasswordRequired: "Veuillez confirmer votre mot de passe",
    passwordsDoNotMatch: "Les mots de passe ne correspondent pas",
    
    // Security & Verification
    security: "Sécurité",
    verification: "Vérification",
    verifyAccount: "Vérifier votre Compte",
    simVerification: "Vérification SIM",
    enterVerificationCode: "Entrez le code de vérification",
    verificationCode: "Code de Vérification",
    verify: "Vérifier",
    resendCode: "Renvoyer le Code",
    accountVerified: "Compte vérifié",
    verificationFailed: "Vérification échouée",
    
    // Phone Verification
    phoneVerification: "Vérification Téléphone",
    verifyPhone: "Vérifiez votre Téléphone",
    enterPhoneNumber: "Entrez votre Numéro de Téléphone",
    phoneNumber: "Numéro de Téléphone",
    sendCode: "Envoyer le Code",
    enterCode: "Entrez le Code",
    verifyCode: "Vérifier le Code",
    phoneVerified: "Téléphone Vérifié",
    phoneNotVerified: "Téléphone Non Vérifié",
    codeSent: "Code envoyé!",
    codeExpired: "Code expiré",
    invalidCode: "Code invalide",
    skipVerification: "Ignorer la Vérification",
  },
  
  en: {
    // Common - English
    home: "Home",
    gaming: "Gaming",
    exchange: "Exchange",
    transfer: "Transfer",
    admin: "Admin",
    balance: "Balance",
    amount: "Amount",
    submit: "Submit",
    cancel: "Cancel",
    back: "Back",
    next: "Next",
    save: "Save",
    delete: "Delete",
    edit: "Edit",
    loading: "Loading...",
    error: "Error",
    success: "Success",
    
    // Navigation & Header
    cashmax: "CashMax Haiti 🇭🇹",
    welcomeMessage: "Welcome to CashMax Haiti! 🇭🇹 The fastest and most secure financial services in the country!",
    language: "Language",
    
    // Gaming Page
    gamingTitle: "🎮 Gaming Top-ups",
    gamingDescription: "Buy gaming credits with low commissions",
    selectGame: "Select Game",
    selectAmount: "Select Amount",
    selectPayment: "Payment Method",
    totalCost: "Total with Commission",
    commission: "Commission",
    buyNow: "Buy Now",
    
    // Exchange Page
    exchangeTitle: "💱 Quick Exchange",
    exchangeDescription: "Exchange your money quickly with good rates",
    fromCurrency: "From",
    toCurrency: "To",
    exchangeRate: "Exchange Rate",
    youGet: "You will receive",
    exchangeNow: "Exchange Now",
    
    // Transfer Page
    transferTitle: "📤 International Transfer",
    transferDescription: "Send money anywhere in the world with maximum security",
    selectService: "Choose Service",
    westernUnion: "Western Union",
    moneyGram: "MoneyGram",
    camTransfer: "CAM Transfer",
    riaTransfer: "Ria Transfer",
    zelle: "Zelle",
    paypal: "PayPal",
    wise: "Wise",
    
    // Transfer Forms
    senderName: "Sender Name",
    receiverName: "Receiver Name",
    receiverEmail: "Receiver Email",
    receiverPhone: "Receiver Phone",
    receiverCountry: "Receiver Country",
    receiverCity: "Receiver City",
    receiverCurrency: "Receiver Currency",
    purpose: "Transfer Purpose",
    estimatedTime: "Estimated Time",
    transferNow: "Transfer Now",
    
    // Admin Panel
    adminPanel: "Admin Panel",
    statistics: "Statistics",
    commissions: "Commissions",
    commissionSettings: "Commission Settings",
    paymentMethods: "Payment Methods",
    adminAccount: "Admin Account",
    totalUsers: "Total Users",
    totalTransactions: "Total Transactions",
    totalRevenue: "Total Revenue",
    totalCommissions: "Total Commissions",
    withdrawalMethod: "Withdrawal Method",
    bankAccount: "Bank Account",
    paypalEmail: "PayPal Email",
    mobilePayment: "Mobile Payment",
    
    // Messages
    transferInitiated: "✅ Transfer Initiated",
    transferFailed: "❌ Transfer Failed",
    insufficientBalance: "Insufficient balance in your account",
    commissionUpdated: "Commissions updated",
    profileUpdated: "Profile updated successfully!",
    
    // Status
    completed: "Completed",
    pending: "Pending",
    failed: "Failed",
    
    // Additional Home Page
    welcomeBack: "Welcome back",
    currentBalance: "Current Balance",
    addMoney: "Add Money",
    withdraw: "Withdraw",
    quickActions: "Quick Actions",
    recentTransactions: "Recent Transactions",
    viewAll: "View All",
    history: "History",
    
    // Contact & Support
    contact: "Contact",
    support: "Support",
    contactUs: "Contact Us",
    reportProblem: "Report Problem",
    problemDescription: "Problem Description",
    sendMessage: "Send Message",
    messageReceived: "We received your message. We'll respond within 24 hours",
    
    // Profile & Registration
    profile: "Profile",
    editProfile: "Edit Profile",
    personalInfo: "Personal Information",
    accountSettings: "Account Settings",
    updateProfile: "Update Profile",
    updateFailed: "Update failed",
    saving: "Saving...",
    verified: "Verified",
    regular: "Regular",
    accountType: "Account Type",
    accountStatus: "Account Status",
    userNotFound: "User not found",
    manageAccountInfo: "Manage your account information",
    memberSince: "Member since",
    register: "Register",
    registerDescription: "Create your CashMax Haiti account to get started",
    login: "Login",
    logout: "Logout",
    username: "Username",
    password: "Password",
    confirmPassword: "Confirm Password",
    email: "Email",
    phone: "Phone",
    fullName: "Full Name",
    createAccount: "Create Account",
    accountCreated: "Account created successfully! You can now login.",
    registrationFailed: "Registration failed",
    alreadyHaveAccount: "Already have an account?",
    dontHaveAccount: "Don't have an account?",
    backToHome: "Back to Home",
    
    // Validation messages
    usernameRequired: "Username is required",
    usernameTooShort: "Username must be at least 3 characters",
    usernameTooLong: "Username must be less than 50 characters",
    emailRequired: "Email is required",
    emailInvalid: "Please enter a valid email address",
    passwordRequired: "Password is required",
    passwordTooShort: "Password must be at least 6 characters",
    confirmPasswordRequired: "Please confirm your password",
    passwordsDoNotMatch: "Passwords do not match",
    
    // Security & Verification
    security: "Security",
    verification: "Verification",
    verifyAccount: "Verify your Account",
    simVerification: "SIM Verification",
    enterVerificationCode: "Enter verification code",
    verificationCode: "Verification Code",
    verify: "Verify",
    resendCode: "Resend Code",
    accountVerified: "Account verified",
    verificationFailed: "Verification failed",
    
    // Phone Verification
    phoneVerification: "Phone Verification",
    verifyPhone: "Verify Your Phone",
    enterPhoneNumber: "Enter Your Phone Number",
    phoneNumber: "Phone Number",
    sendCode: "Send Code",
    enterCode: "Enter Code",
    verifyCode: "Verify Code",
    phoneVerified: "Phone Verified",
    phoneNotVerified: "Phone Not Verified",
    codeSent: "Code sent!",
    codeExpired: "Code expired",
    invalidCode: "Invalid code",
    skipVerification: "Skip Verification",
  },
  
  es: {
    // Common - Español
    home: "Inicio",
    gaming: "Gaming",
    exchange: "Intercambio",
    transfer: "Transferencia",
    admin: "Admin",
    balance: "Saldo",
    amount: "Cantidad",
    submit: "Enviar",
    cancel: "Cancelar",
    back: "Volver",
    next: "Siguiente",
    save: "Guardar",
    delete: "Eliminar",
    edit: "Editar",
    loading: "Cargando...",
    error: "Error",
    success: "Éxito",
    
    // Navigation & Header
    cashmax: "CashMax Haití 🇭🇹",
    welcomeMessage: "¡Bienvenido a CashMax Haití! 🇭🇹 ¡Los servicios financieros más rápidos y seguros del país!",
    language: "Idioma",
    
    // Gaming Page
    gamingTitle: "🎮 Recargas Gaming",
    gamingDescription: "Compra créditos de juego con bajas comisiones",
    selectGame: "Seleccionar Juego",
    selectAmount: "Seleccionar Cantidad",
    selectPayment: "Método de Pago",
    totalCost: "Total con Comisión",
    commission: "Comisión",
    buyNow: "Comprar Ahora",
    
    // Exchange Page
    exchangeTitle: "💱 Intercambio Rápido",
    exchangeDescription: "Intercambia tu dinero rápidamente con buenas tasas",
    fromCurrency: "De",
    toCurrency: "A",
    exchangeRate: "Tasa de Cambio",
    youGet: "Recibirás",
    exchangeNow: "Intercambiar Ahora",
    
    // Transfer Page
    transferTitle: "📤 Transferencia Internacional",
    transferDescription: "Envía dinero a cualquier parte del mundo con máxima seguridad",
    selectService: "Elegir Servicio",
    westernUnion: "Western Union",
    moneyGram: "MoneyGram",
    camTransfer: "CAM Transfer",
    riaTransfer: "Ria Transfer",
    zelle: "Zelle",
    paypal: "PayPal",
    wise: "Wise",
    
    // Transfer Forms
    senderName: "Nombre del Remitente",
    receiverName: "Nombre del Destinatario",
    receiverEmail: "Email del Destinatario",
    receiverPhone: "Teléfono del Destinatario",
    receiverCountry: "País del Destinatario",
    receiverCity: "Ciudad del Destinatario",
    receiverCurrency: "Moneda del Destinatario",
    purpose: "Propósito de la Transferencia",
    estimatedTime: "Tiempo Estimado",
    transferNow: "Transferir Ahora",
    
    // Admin Panel
    adminPanel: "Panel de Admin",
    statistics: "Estadísticas",
    commissions: "Comisiones",
    commissionSettings: "Configuración de Comisiones",
    paymentMethods: "Métodos de Pago",
    adminAccount: "Cuenta Admin",
    totalUsers: "Total Usuarios",
    totalTransactions: "Total Transacciones",
    totalRevenue: "Ingresos Totales",
    totalCommissions: "Comisiones Totales",
    withdrawalMethod: "Método de Retiro",
    bankAccount: "Cuenta Bancaria",
    paypalEmail: "Email PayPal",
    mobilePayment: "Pago Móvil",
    
    // Messages
    transferInitiated: "✅ Transferencia Iniciada",
    transferFailed: "❌ Transferencia Fallida",
    insufficientBalance: "Saldo insuficiente en tu cuenta",
    commissionUpdated: "Comisiones actualizadas",
    profileUpdated: "¡Perfil actualizado exitosamente!",
    
    // Status
    completed: "Completado",
    pending: "Pendiente",
    failed: "Fallido",
    
    // Additional Home Page
    welcomeBack: "Bienvenido de nuevo",
    currentBalance: "Saldo Actual",
    addMoney: "Agregar Dinero",
    withdraw: "Retirar",
    quickActions: "Acciones Rápidas",
    recentTransactions: "Transacciones Recientes",
    viewAll: "Ver Todo",
    history: "Historial",
    
    // Contact & Support
    contact: "Contacto",
    support: "Soporte",
    contactUs: "Contáctanos",
    reportProblem: "Reportar Problema",
    problemDescription: "Descripción del Problema",
    sendMessage: "Enviar Mensaje",
    messageReceived: "Hemos recibido tu mensaje. Te responderemos en 24 horas",
    
    // Profile & Registration
    profile: "Perfil",
    editProfile: "Editar Perfil",
    personalInfo: "Información Personal",
    accountSettings: "Configuración de Cuenta",
    updateProfile: "Actualizar Perfil",
    updateFailed: "Actualización fallida",
    saving: "Guardando...",
    verified: "Verificado",
    regular: "Regular",
    accountType: "Tipo de Cuenta",
    accountStatus: "Estado de la Cuenta",
    userNotFound: "Usuario no encontrado",
    manageAccountInfo: "Gestionar la información de tu cuenta",
    memberSince: "Miembro desde",
    register: "Registrarse",
    registerDescription: "Crea tu cuenta de CashMax Haiti para empezar",
    login: "Iniciar Sesión",
    logout: "Cerrar Sesión",
    username: "Nombre de Usuario",
    password: "Contraseña",
    confirmPassword: "Confirmar Contraseña",
    email: "Email",
    phone: "Teléfono",
    fullName: "Nombre Completo",
    createAccount: "Crear Cuenta",
    accountCreated: "¡Cuenta creada exitosamente! Ya puedes iniciar sesión.",
    registrationFailed: "Registro fallido",
    alreadyHaveAccount: "¿Ya tienes una cuenta?",
    dontHaveAccount: "¿No tienes una cuenta?",
    backToHome: "Volver al Inicio",
    
    // Validation messages
    usernameRequired: "Nombre de usuario requerido",
    usernameTooShort: "El nombre de usuario debe tener al menos 3 caracteres",
    usernameTooLong: "El nombre de usuario debe tener menos de 50 caracteres",
    emailRequired: "Email requerido",
    emailInvalid: "Por favor ingresa una dirección de email válida",
    passwordRequired: "Contraseña requerida",
    passwordTooShort: "La contraseña debe tener al menos 6 caracteres",
    confirmPasswordRequired: "Por favor confirma tu contraseña",
    passwordsDoNotMatch: "Las contraseñas no coinciden",
    
    // Security & Verification
    security: "Seguridad",
    verification: "Verificación",
    verifyAccount: "Verificar tu Cuenta",
    simVerification: "Verificación SIM",
    enterVerificationCode: "Ingresa el código de verificación",
    verificationCode: "Código de Verificación",
    verify: "Verificar",
    resendCode: "Reenviar Código",
    accountVerified: "Cuenta verificada",
    verificationFailed: "Verificación fallida",
    
    // Phone Verification
    phoneVerification: "Verificación de Teléfono",
    verifyPhone: "Verifica tu Teléfono",
    enterPhoneNumber: "Introduce tu Número de Teléfono",
    phoneNumber: "Número de Teléfono",
    sendCode: "Enviar Código",
    enterCode: "Introducir Código",
    verifyCode: "Verificar Código",
    phoneVerified: "Teléfono Verificado",
    phoneNotVerified: "Teléfono No Verificado",
    codeSent: "¡Código enviado!",
    codeExpired: "Código expirado",
    invalidCode: "Código inválido",
    skipVerification: "Saltar Verificación",
  }
};