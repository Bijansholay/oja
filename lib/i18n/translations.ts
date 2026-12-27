export type Language = "en" | "yo" | "ha" | "pcm";

export interface GuideStep {
  title: string;
  body: string;
}

export interface Translations {
  // Brand & Common
  appName: string;
  farmProduceSubtitle: string;
  tagline: string;
  changeLocation: string;
  toggleLanguage: string;
  viewBasket: string;
  signIn: string;
  myAccount: string;
  close: string;
  cancel: string;
  saveChanges: string;
  saving: string;
  back: string;
  next: string;
  finish: string;
  clear: string;
  view: string;
  manage: string;
  activate: string;
  soldOut: string;
  of: string;
  per: string;
  left: string;
  each: string;
  active: string;
  withinKm: string;
  localFarm: string;
  directFromGrower: string;
  orderLabel: string;
  ordersLabel: string;
  itemLabel: string;
  itemsLabel: string;
  notSet: string;
  produceMember: string;
  // Hero Banner
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDelivery: string;
  heroPayment: string;
  heroVerified: string;
  heroImageAlt: string;
  // Discovery Feed & Categories
  nearbyTab: string;
  allTab: string;
  searchPlaceholder: string;
  allCategories: string;
  tubersRoots: string;
  vegetablesGreens: string;
  peppersSpices: string;
  fruits: string;
  grainsStaples: string;
  oilsFats: string;
  poultryEggs: string;
  livestockFish: string;
  addToBasket: string;
  addedToBasket: string;
  addedShort: string;
  addShort: string;
  basket: string;
  checkout: string;
  total: string;
  payNow: string;
  payOnDelivery: string;
  farmer: string;
  farmerDirect: string;
  sellProduce: string;
  myOrders: string;
  sellerDashboard: string;
  locationPermissionDenied: string;
  emptyNearbyTitle: string;
  emptyAllTitle: string;
  emptyNearby: string;
  emptyAll: string;
  widenRadius: string;
  browseAllProduce: string;
  freshFarm: string;
  // Units
  unitKg: string;
  unitBag: string;
  unitCrate: string;
  unitPiece: string;
  unitBunch: string;
  // Order Statuses
  statusPending: string;
  statusAccepted: string;
  statusOutForDelivery: string;
  statusCompleted: string;
  statusDeclined: string;
  statusCancelled: string;
  chatOnWhatsApp: string;
  produceQuantity: string;
  deliverDirectly: string;
  // Listing Detail
  backToFeed: string;
  askFarmer: string;
  availableOnFarm: string;
  aboutHarvest: string;
  freshnessTitle: string;
  freshnessDesc: string;
  directDelivery: string;
  sameDayDelivery: string;
  selectQuantity: string;
  subtotal: string;
  verifiedHarvests: string;
  growerDirect: string;
  produceNotFound: string;
  produceNotFoundDesc: string;
  returnToMarketplace: string;
  // Cart Drawer
  emptyBasketTitle: string;
  emptyBasketDesc: string;
  browseFreshHarvests: string;
  cartSplitNote: string;
  farmerOrder: string;
  farmerOrders: string;
  decreaseQty: string;
  increaseQty: string;
  removeItem: string;
  // Checkout
  continueShopping: string;
  checkoutTitle: string;
  checkoutSubtitle: string;
  emptyCartCheckoutTitle: string;
  emptyCartCheckoutDesc: string;
  signInCheckoutTitle: string;
  signInCheckoutDesc: string;
  deliveryLocation: string;
  streetAddress: string;
  streetAddressPlaceholder: string;
  fullName: string;
  fullNamePlaceholder: string;
  phoneForFarmer: string;
  deliveryNote: string;
  deliveryNotePlaceholder: string;
  paymentPreference: string;
  payOnDeliveryTitle: string;
  payOnDeliveryDesc: string;
  mostPopular: string;
  payNowTitle: string;
  payNowDesc: string;
  onlinePaystackNote: string;
  cartSummary: string;
  totalDue: string;
  farmerDelivery: string;
  farmerDeliveries: string;
  podLimitTitle: string;
  podLimitDesc: string;
  placeOrder: string;
  dispatchingOrders: string;
  checkoutTerms: string;
  // Orders
  trackOrdersTitle: string;
  trackOrdersDesc: string;
  signInViewOrders: string;
  marketplace: string;
  myHarvestOrders: string;
  myHarvestOrdersDesc: string;
  noOrdersYet: string;
  noOrdersYetDesc: string;
  trackLiveStatus: string;
  freshFarmProduce: string;
  paidOnline: string;
  paidOnlinePaystack: string;
  payOnDeliveryCash: string;
  orderNotFound: string;
  returnToOrders: string;
  allMyOrders: string;
  harvestDeliveryStatus: string;
  liveProgress: string;
  stepPendingLabel: string;
  stepPendingDesc: string;
  stepAcceptedLabel: string;
  stepAcceptedDesc: string;
  stepOutLabel: string;
  stepOutDesc: string;
  stepCompletedLabel: string;
  stepCompletedDesc: string;
  yourFarmer: string;
  call: string;
  deliveryDestination: string;
  noteLabel: string;
  itemsInDelivery: string;
  orderSubtotal: string;
  rateHarvest: string;
  reviewThanks: string;
  ratingLabel: string;
  reviewPlaceholder: string;
  submitReview: string;
  // Seller Dashboard
  farmerDashboardTitle: string;
  farmerDashboardDesc: string;
  signInFarmDashboard: string;
  growerOperations: string;
  postNewHarvest: string;
  ordersVolume: string;
  ordersVolumeSub: string;
  awaitingAcceptance: string;
  awaitingAcceptanceSub: string;
  activeHarvests: string;
  activeHarvestsSub: string;
  produceTypes: string;
  customerOrders: string;
  myFarmInventory: string;
  noOrdersReceivedTitle: string;
  noOrdersReceivedDesc: string;
  buyerLabel: string;
  verifiedCustomer: string;
  totalOrderValue: string;
  deliveryAddressLabel: string;
  customerNoteLabel: string;
  orderedProduceLabel: string;
  callBuyer: string;
  acceptOrder: string;
  decline: string;
  markOutForDelivery: string;
  confirmDeliveryComplete: string;
  deliveredClosed: string;
  availableStock: string;
  manageProduce: string;
  manageProduceDesc: string;
  produceNameLabel: string;
  descriptionLabel: string;
  priceNairaLabel: string;
  unitLabel: string;
  stockQtyLabel: string;
  seasonalPricingLegend: string;
  seasonalPricingHelp: string;
  fixedSeasonalPrice: string;
  seasonalAdjustmentPct: string;
  startsLabel: string;
  endsLabel: string;
  listingStatusActive: string;
  listingStatusSoldOut: string;
  listingStatusHidden: string;
  // Create Listing Form
  backToDashboard: string;
  postFreshProduceTitle: string;
  postFreshProduceDesc: string;
  producePhotoLabel: string;
  changePhoto: string;
  snapOrSelectPhoto: string;
  photoHint: string;
  produceTitleLabel: string;
  produceTitlePlaceholder: string;
  categoryLabel: string;
  priceFullLabel: string;
  sellingUnitLabel: string;
  qtyAvailableLabel: string;
  perCrate: string;
  perBag: string;
  perBunch: string;
  perKg: string;
  perPiece: string;
  priceUpdateMethod: string;
  pricingMethodLabel: string;
  pricingManual: string;
  pricingFixed: string;
  pricingPercentage: string;
  pricingMarketDisabled: string;
  pricingHelp: string;
  seasonalPriceLabel: string;
  priceAdjustmentLabel: string;
  farmLocationLabel: string;
  detectingGps: string;
  farmLocationPlaceholder: string;
  quickPick: string;
  descriptionNotesLabel: string;
  descriptionNotesPlaceholder: string;
  publishingProduce: string;
  publishProduce: string;
  catVegetablesLabel: string;
  catPeppersLabel: string;
  catTubersLabel: string;
  catGrainsLabel: string;
  catFruitsLabel: string;
  catPoultryLabel: string;
  catOilsLabel: string;
  catLivestockLabel: string;
  // Area Picker Modal
  discoveryLocation: string;
  discoveryLocationDesc: string;
  useMyGps: string;
  detectingGpsShort: string;
  searchRadius: string;
  searchAreaPlaceholder: string;
  gpsFailed: string;
  myGpsLocation: string;
  // Auth Modal
  hyperlocalNetwork: string;
  welcomeToOja: string;
  authEmailDesc: string;
  authPhoneDesc: string;
  emailCodeTab: string;
  phoneNumberTab: string;
  emailAddressLabel: string;
  emailOtpHint: string;
  phoneNumberLabel: string;
  phoneOtpHint: string;
  sendEmailCode: string;
  continueSmsCode: string;
  sendingCode: string;
  enterSixDigitCode: string;
  sentTo: string;
  verifySignIn: string;
  verifying: string;
  changePhone: string;
  changeEmail: string;
  signOut: string;
  roleLabel: string;
  registeredAreaLabel: string;
  // Walkthrough Guide
  guideButton: string;
  quickGuideLabel: string;
  skipGuide: string;
  closeGuide: string;
  guideSteps: GuideStep[];
}

export const translations: Record<Language, Translations> = {
  en: {
    appName: "Ọjà",
    farmProduceSubtitle: "Farm Produce",
    tagline: "Farm produce directly from growers nearby",
    changeLocation: "Change discovery location",
    toggleLanguage: "Toggle language",
    viewBasket: "View basket",
    signIn: "Sign In",
    myAccount: "My Account",
    close: "Close",
    cancel: "Cancel",
    saveChanges: "Save changes",
    saving: "Saving…",
    back: "Back",
    next: "Next",
    finish: "Finish",
    clear: "Clear",
    view: "View",
    manage: "Manage",
    activate: "Activate",
    soldOut: "Sold Out",
    of: "of",
    per: "per",
    left: "left",
    each: "each",
    active: "Active",
    withinKm: "within {r} km",
    localFarm: "Local Farm",
    directFromGrower: "Direct from Grower",
    orderLabel: "Order",
    ordersLabel: "Orders",
    itemLabel: "item",
    itemsLabel: "items",
    notSet: "Not set",
    produceMember: "Produce Member",

    heroBadge: "Hyperlocal Farm Fresh Produce",
    heroTitle: "Straight from the soil to your kitchen.",
    heroSubtitle:
      "Fresh tomatoes from Epe, new yams from Benue, crisp ugu from Sangotedo. Delivered directly by the farmers who harvest them.",
    heroDelivery: "Farmer Direct Delivery",
    heroPayment: "Pay on Delivery or Card",
    heroVerified: "Verified Grower Direct",
    heroImageAlt: "Local farmer inspecting fresh harvest in greenhouse",

    nearbyTab: "Nearby Produce",
    allTab: "All Harvests",
    searchPlaceholder: "Search fresh tomatoes, yams, rodo, garri...",
    allCategories: "All Produce",
    tubersRoots: "Tubers & Roots",
    vegetablesGreens: "Fresh Vegetables",
    peppersSpices: "Peppers & Spices",
    fruits: "Fresh Fruits",
    grainsStaples: "Grains & Staples",
    oilsFats: "Pure Oils & Fats",
    poultryEggs: "Farm Eggs & Poultry",
    livestockFish: "Fish & Livestock",
    addToBasket: "Add to Basket",
    addedToBasket: "In Basket",
    addedShort: "Added",
    addShort: "Add",
    basket: "Basket",
    checkout: "Proceed to Checkout",
    total: "Total",
    payNow: "Pay Now (Card / Transfer)",
    payOnDelivery: "Pay on Delivery",
    farmer: "Farmer",
    farmerDirect: "Harvested & delivered direct by grower",
    sellProduce: "Post Produce",
    myOrders: "My Orders",
    sellerDashboard: "Farmer Dashboard",
    locationPermissionDenied: "Location unavailable. Showing all harvests with manual area picker.",
    emptyNearbyTitle: "Nothing nearby yet",
    emptyAllTitle: "No harvests found",
    emptyNearby: "No farms found within this radius yet. Try widening your search.",
    emptyAll: "No produce found matching your search. Check back soon for fresh harvests.",
    widenRadius: "Widen to {r} km Radius",
    browseAllProduce: "Browse All Produce",
    freshFarm: "Fresh Farm",

    unitKg: "kg",
    unitBag: "bag",
    unitCrate: "crate",
    unitPiece: "piece",
    unitBunch: "bunch",

    statusPending: "Pending Confirmation",
    statusAccepted: "Accepted by Farmer",
    statusOutForDelivery: "On the Way to You",
    statusCompleted: "Delivered",
    statusDeclined: "Declined",
    statusCancelled: "Cancelled",
    chatOnWhatsApp: "Chat on WhatsApp",
    produceQuantity: "Available quantity",
    deliverDirectly: "Farmer delivers straight to your doorstep",

    backToFeed: "Back to produce feed",
    askFarmer: "Ask Farmer",
    availableOnFarm: "Available on farm",
    aboutHarvest: "About this harvest",
    freshnessTitle: "Harvest Freshness Guarantee",
    freshnessDesc: "Picked direct from local soils. Inspected for ripeness and firm texture before packing.",
    directDelivery: "Direct farmer delivery",
    sameDayDelivery: "Same-day or next-dawn",
    selectQuantity: "Select Quantity:",
    subtotal: "Subtotal",
    verifiedHarvests: "Verified local harvests",
    growerDirect: "100% grower direct",
    produceNotFound: "Produce Not Found",
    produceNotFoundDesc: "This produce listing may have been sold out or archived by the grower.",
    returnToMarketplace: "Return to Marketplace",

    emptyBasketTitle: "Your basket is empty",
    emptyBasketDesc: "Fresh harvests from local growers are waiting. Browse nearby produce and support local agriculture.",
    browseFreshHarvests: "Browse Fresh Harvests",
    cartSplitNote: "Each farmer packs and delivers their own harvest directly to your location. Your order is split per farmer at checkout.",
    farmerOrder: "Farmer Order",
    farmerOrders: "Farmer Orders",
    decreaseQty: "Decrease quantity",
    increaseQty: "Increase quantity",
    removeItem: "Remove item",

    continueShopping: "Continue Shopping",
    checkoutTitle: "Order Checkout",
    checkoutSubtitle: "Produce is freshly harvested and delivered directly by each grower to your address.",
    emptyCartCheckoutTitle: "Your basket is empty",
    emptyCartCheckoutDesc: "Add fresh harvests to your basket before proceeding to checkout.",
    signInCheckoutTitle: "Sign in for 1-Click Checkout",
    signInCheckoutDesc: "Auto-fill your delivery details and receive live order updates from the grower.",
    deliveryLocation: "Delivery Location",
    streetAddress: "Street Address / Landmark",
    streetAddressPlaceholder: "e.g. 14 Adeola Odeku St, near Zenith Bank, Victoria Island",
    fullName: "Your Full Name",
    fullNamePlaceholder: "e.g. Tunde Bakare",
    phoneForFarmer: "Phone Number (for Farmer SMS / WhatsApp)",
    deliveryNote: "Farmer Delivery Note (Optional)",
    deliveryNotePlaceholder: "e.g. Call my gate security on arrival, handle eggs with care",
    paymentPreference: "Payment Preference",
    payOnDeliveryTitle: "Pay on Delivery (Cash or Bank Transfer to Farmer)",
    payOnDeliveryDesc: "Inspect produce freshness on delivery, then hand cash or do an instant transfer directly to the farmer.",
    mostPopular: "Most Popular",
    payNowTitle: "Pay Now (Paystack Debit Card, Bank Transfer, USSD)",
    payNowDesc: "Secured by Paystack webhook verification. Held until farmer confirms order.",
    onlinePaystackNote: "Online card payment will activate when Paystack keys are set in environment. Pay on Delivery is currently available.",
    cartSummary: "Cart Summary",
    totalDue: "Total Due",
    farmerDelivery: "Farmer Delivery",
    farmerDeliveries: "Farmer Deliveries",
    podLimitTitle: "Pay on Delivery Limit",
    podLimitDesc:
      "First-time Pay on Delivery orders are capped at {limit} to prevent fake or failed deliveries. Your current cart total is {total}. Please reduce basket items or choose online payment.",
    placeOrder: "Place Order",
    dispatchingOrders: "Splitting & Dispatching Orders...",
    checkoutTerms: "By placing this order, each farmer is notified immediately to harvest and pack your produce.",

    trackOrdersTitle: "Track Your Harvest Orders",
    trackOrdersDesc: "Sign in with your phone or email to view past orders, track farm deliveries in realtime, and communicate with your farmers.",
    signInViewOrders: "Sign In to View Orders",
    marketplace: "Marketplace",
    myHarvestOrders: "My Harvest Orders",
    myHarvestOrdersDesc: "Track live preparation and doorstep delivery by your local farmers.",
    noOrdersYet: "No orders placed yet",
    noOrdersYetDesc: "You haven't ordered fresh produce yet. Discover produce harvested today by farmers near your neighbourhood.",
    trackLiveStatus: "Track Live Status",
    freshFarmProduce: "Fresh Farm Produce",
    paidOnline: "Paid Online",
    paidOnlinePaystack: "Paid Online (Paystack)",
    payOnDeliveryCash: "Pay on Delivery (Cash/Transfer)",
    orderNotFound: "Order Not Found",
    returnToOrders: "Return to My Orders",
    allMyOrders: "All My Orders",
    harvestDeliveryStatus: "Harvest Delivery Status",
    liveProgress: "Live Progress",
    stepPendingLabel: "Order Placed",
    stepPendingDesc: "Awaiting confirmation from the grower",
    stepAcceptedLabel: "Accepted & Harvesting",
    stepAcceptedDesc: "Produce is being packed fresh at the farm",
    stepOutLabel: "Out for Delivery",
    stepOutDesc: "The farmer is in transit to your doorstep",
    stepCompletedLabel: "Delivered",
    stepCompletedDesc: "Safely delivered directly to your hands",
    yourFarmer: "Your Farmer / Dispatcher",
    call: "Call",
    deliveryDestination: "Delivery Destination",
    noteLabel: "Note",
    itemsInDelivery: "Items in this Delivery",
    orderSubtotal: "Order Subtotal",
    rateHarvest: "Rate this Farmer's Harvest",
    reviewThanks: "Thank you! Your verified review helps local growers build community trust.",
    ratingLabel: "Rating",
    reviewPlaceholder: "How was the produce freshness and delivery promptness?",
    submitReview: "Submit Farmer Review",

    farmerDashboardTitle: "Farmer Operations Dashboard",
    farmerDashboardDesc:
      "Sign in to manage your farm produce listings, accept customer orders, and track direct doorstep deliveries across your local market area.",
    signInFarmDashboard: "Sign In to Farm Dashboard",
    growerOperations: "Grower Operations",
    postNewHarvest: "Post New Harvest",
    ordersVolume: "Orders Volume (Sales)",
    ordersVolumeSub: "Across all confirmed customer orders",
    awaitingAcceptance: "Awaiting Acceptance",
    awaitingAcceptanceSub: "Ready for packing and delivery",
    activeHarvests: "Active Harvests Listed",
    activeHarvestsSub: "Discoverable by nearby buyers",
    produceTypes: "Produce Types",
    customerOrders: "Customer Orders",
    myFarmInventory: "My Farm Inventory",
    noOrdersReceivedTitle: "No orders received yet",
    noOrdersReceivedDesc:
      "When nearby buyers add your produce to their cart and checkout, their orders will appear here in realtime.",
    buyerLabel: "Buyer",
    verifiedCustomer: "Verified Customer",
    totalOrderValue: "Total Order Value",
    deliveryAddressLabel: "Delivery Address",
    customerNoteLabel: "Customer Note",
    orderedProduceLabel: "Ordered Produce",
    callBuyer: "Call Buyer",
    acceptOrder: "Accept Order",
    decline: "Decline",
    markOutForDelivery: "Mark Out for Delivery",
    confirmDeliveryComplete: "Confirm Delivery Complete",
    deliveredClosed: "Delivered & Closed",
    availableStock: "Available Stock",
    manageProduce: "Manage produce",
    manageProduceDesc: "Changes update this listing in your marketplace.",
    produceNameLabel: "Produce name",
    descriptionLabel: "Description",
    priceNairaLabel: "Price (₦)",
    unitLabel: "Unit",
    stockQtyLabel: "Stock quantity",
    seasonalPricingLegend: "Seasonal pricing (optional)",
    seasonalPricingHelp: "Use one seasonal price method with a start and end date, or leave the fields blank.",
    fixedSeasonalPrice: "Fixed seasonal price (₦)",
    seasonalAdjustmentPct: "Seasonal adjustment (%)",
    startsLabel: "Starts",
    endsLabel: "Ends",
    listingStatusActive: "active",
    listingStatusSoldOut: "sold out",
    listingStatusHidden: "hidden",

    backToDashboard: "Back to Dashboard",
    postFreshProduceTitle: "Post Fresh Produce",
    postFreshProduceDesc: "Take a photo, set your price, and start selling directly to nearby buyers.",
    producePhotoLabel: "Produce Photo",
    changePhoto: "Change Photo",
    snapOrSelectPhoto: "Snap or select a photo of your harvest",
    photoHint: "JPG, PNG, or WebP. Auto-compressed for fast loading.",
    produceTitleLabel: "Produce Title",
    produceTitlePlaceholder: "e.g. Sweet Roma Tomatoes (Firm & Ripe)",
    categoryLabel: "Category",
    priceFullLabel: "Price (₦ Naira)",
    sellingUnitLabel: "Selling Unit",
    qtyAvailableLabel: "Quantity Available",
    perCrate: "Per Crate",
    perBag: "Per Bag",
    perBunch: "Per Bunch",
    perKg: "Per Kilogram (kg)",
    perPiece: "Per Piece / Tuber",
    priceUpdateMethod: "Price update method",
    pricingMethodLabel: "Pricing method",
    pricingManual: "Manual price (no seasonal changes)",
    pricingFixed: "Seller-set seasonal price",
    pricingPercentage: "Automatic seasonal percentage",
    pricingMarketDisabled: "Imported market price (feed not configured)",
    pricingHelp: "Seasonal changes apply within your selected date range. The regular price applies outside it.",
    seasonalPriceLabel: "Seasonal price (₦)",
    priceAdjustmentLabel: "Price adjustment (%)",
    farmLocationLabel: "Farm Location (for nearby radius calculation)",
    detectingGps: "Detecting GPS coordinates...",
    farmLocationPlaceholder: "e.g. Epe Farm Settlement, Lagos",
    quickPick: "Quick pick",
    descriptionNotesLabel: "Description / Harvest Notes",
    descriptionNotesPlaceholder: "Tell buyers about freshness, harvest date, sweet flavour or farm origin...",
    publishingProduce: "Publishing Produce to Marketplace...",
    publishProduce: "Publish Produce (Under 30s)",
    catVegetablesLabel: "Vegetables & Greens",
    catPeppersLabel: "Peppers & Spices",
    catTubersLabel: "Tubers & Roots",
    catGrainsLabel: "Grains & Staples",
    catFruitsLabel: "Fresh Fruits",
    catPoultryLabel: "Poultry & Eggs",
    catOilsLabel: "Pure Oils & Fats",
    catLivestockLabel: "Fish & Livestock",

    discoveryLocation: "Discovery Location",
    discoveryLocationDesc: "Select your neighbourhood or farm district",
    useMyGps: "Use My Exact Device GPS",
    detectingGpsShort: "Detecting GPS...",
    searchRadius: "Search Radius",
    searchAreaPlaceholder: "Search neighbourhood or market...",
    gpsFailed: "Could not access GPS location. Please choose an area below.",
    myGpsLocation: "My GPS Location",

    hyperlocalNetwork: "Hyperlocal Farmers Network",
    welcomeToOja: "Welcome to Ọjà",
    authEmailDesc: "Enter your email address to receive an instant 6-digit code. No password needed.",
    authPhoneDesc: "Enter your mobile phone number to receive a 6-digit verification code.",
    emailCodeTab: "Email Code",
    phoneNumberTab: "Phone Number",
    emailAddressLabel: "Email Address",
    emailOtpHint: "A 6-digit one-time code will be sent to your inbox.",
    phoneNumberLabel: "Phone Number",
    phoneOtpHint: "Local mobile (080...) or international format (+234...)",
    sendEmailCode: "Send Email Code",
    continueSmsCode: "Continue with SMS Code",
    sendingCode: "Sending code...",
    enterSixDigitCode: "Enter 6-digit Code",
    sentTo: "Sent to",
    verifySignIn: "Verify & Sign In",
    verifying: "Verifying...",
    changePhone: "Change phone number",
    changeEmail: "Change email",
    signOut: "Sign Out",
    roleLabel: "Role",
    registeredAreaLabel: "Registered area",

    guideButton: "Guide",
    quickGuideLabel: "Ọjà quick guide",
    skipGuide: "Skip guide",
    closeGuide: "Close guide",
    guideSteps: [
      { title: "Welcome to Ọjà", body: "Ọjà connects nearby buyers with farmers selling fresh produce. This quick guide shows what each part of the app does." },
      { title: "Find produce nearby", body: "Browse harvests on the home page. Search by name, choose a category, or change your area and radius to find produce closer to you." },
      { title: "Check a listing", body: "Open a produce card to see its description, price, available quantity, farm area, and seller details. Add the quantity you want to your basket." },
      { title: "Basket and checkout", body: "Your basket holds items from different farmers. At checkout, Ọjà creates a separate order for each farmer. Choose a delivery address and payment method to place the orders." },
      { title: "Track your orders", body: "Open My Orders to follow each farmer’s order from pending through delivery to completion. You can contact the farmer from the order details." },
      { title: "Farmer dashboard", body: "Farmers use the dashboard to review orders and manage every produce listing: edit its name, description, price, unit, stock, and seasonal pricing, or change whether it is active." },
      { title: "Post a harvest", body: "Choose Post New Harvest from the farmer dashboard to add a photo, details, price, quantity, and farm location. Your listing can then appear in the marketplace." },
    ],
  },

  yo: {
    appName: "Ọjà",
    farmProduceSubtitle: "Eso Oko",
    tagline: "Eso oko taara lati ọwọ awọn agbẹ to sunmọ ọ",
    changeLocation: "Yi ipo iwadi pada",
    toggleLanguage: "Yi ede pada",
    viewBasket: "Wo agbọn",
    signIn: "Wọle",
    myAccount: "Akọọlẹ Mi",
    close: "Pa",
    cancel: "Fagilee",
    saveChanges: "Fipamọ awọn ayipada",
    saving: "Nfipamọ…",
    back: "Pada",
    next: "Tẹsiwaju",
    finish: "Pari",
    clear: "Nu",
    view: "Wo",
    manage: "Ṣakoso",
    activate: "Mu ṣiṣẹ",
    soldOut: "Ti Tan",
    of: "ninu",
    per: "fun",
    left: "to ku",
    each: "ọkọọkan",
    active: "Ṣiṣẹ",
    withinKm: "laarin {r} km",
    localFarm: "Oko Agbegbe",
    directFromGrower: "Taara lati ọdọ Agbẹ",
    orderLabel: "Aṣẹ",
    ordersLabel: "Awọn Aṣẹ",
    itemLabel: "ohun",
    itemsLabel: "awọn ohun",
    notSet: "Ko tii ṣeto",
    produceMember: "Ọmọ ẹgbẹ Ọjà",

    heroBadge: "Eso Oko Tuntun Agbegbe",
    heroTitle: "Taara lati ilẹ oko si ibi idana rẹ.",
    heroSubtitle:
      "Tomati tuntun lati Epe, isu tuntun lati Benue, ẹfọ ugu tutu lati Sangotedo. Awọn agbẹ to kọ ọ ni wọn ngbe e wa taara.",
    heroDelivery: "Ifijiṣẹ Taara Lati Agbẹ",
    heroPayment: "Sanwo Nigba Ti O Ba De tabi Kaadi",
    heroVerified: "Agbẹ Ti A Ti Fọwọsi",
    heroImageAlt: "Agbẹ agbegbe to nṣe ayẹwo ikore tuntun",

    nearbyTab: "Eso Oko To Sunmọ",
    allTab: "Gbogbo Eso Oko",
    searchPlaceholder: "Wa tomati, isu, ata rodo, garri...",
    allCategories: "Gbogbo Ohun Oko",
    tubersRoots: "Isu ati Gbongbo",
    vegetablesGreens: "Ẹfọ Tuntun",
    peppersSpices: "Ata ati Eroja",
    fruits: "Eso Didun",
    grainsStaples: "Okele ati Eso Ogbin",
    oilsFats: "Epo Pupa ati Epo Didun",
    poultryEggs: "Ẹyin ati Adiyẹ Oko",
    livestockFish: "Ẹja ati Ẹran",
    addToBasket: "Fi si Agbọn",
    addedToBasket: "Ninu Agbọn",
    addedShort: "Ti fi si",
    addShort: "Fi si",
    basket: "Agbọn",
    checkout: "Tẹsiwaju si Isanwo",
    total: "Lapapọ",
    payNow: "Sanwo Lẹsẹkẹsẹ (Kaadi / Gbigbe)",
    payOnDelivery: "Sanwo Nigba Ti O Ba De",
    farmer: "Agbẹ",
    farmerDirect: "Taara lati oko agbẹ",
    sellProduce: "Ta Eso Oko",
    myOrders: "Awọn Aṣẹ Mi",
    sellerDashboard: "Ojú Agbẹ",
    locationPermissionDenied: "A ko ri ipo rẹ. Yan agbegbe rẹ pẹlu ọwọ.",
    emptyNearbyTitle: "Ko si eso oko nitosi sibẹ",
    emptyAllTitle: "Ko si ikore ti a ri",
    emptyNearby: "Ko si oko ti a ri laarin agbegbe yii sibẹ. Gbiyanju lati faagun iwadi rẹ.",
    emptyAll: "A ko ri eso kankan to baamu iwadi rẹ. Pada wa laipẹ fun ikore tuntun.",
    widenRadius: "Faagun si {r} km",
    browseAllProduce: "Wo Gbogbo Eso Oko",
    freshFarm: "Oko Tuntun",

    unitKg: "kg",
    unitBag: "apo",
    unitCrate: "agbọn",
    unitPiece: "ẹyọ",
    unitBunch: "odidi",

    statusPending: "Nduro Fun Agbẹ",
    statusAccepted: "Agbẹ Ti Gba",
    statusOutForDelivery: "O Wa Loju Ọna",
    statusCompleted: "Ti De Ọwọ Rẹ",
    statusDeclined: "Agbẹ Ko Le Pese",
    statusCancelled: "Ti Fagilee",
    chatOnWhatsApp: "Sọrọ lori WhatsApp",
    produceQuantity: "Iye to wa",
    deliverDirectly: "Agbẹ yoo gbe wa taara si ẹnu-ọna rẹ",

    backToFeed: "Pada si awọn eso oko",
    askFarmer: "Beere lọwọ Agbẹ",
    availableOnFarm: "O wa lori oko",
    aboutHarvest: "Nipa ikore yii",
    freshnessTitle: "Idaniloju Titun Ikore",
    freshnessDesc: "A ká a taara lati ilẹ agbegbe. A ṣayẹwo pẹlu itọju ṣaaju ki a to di i.",
    directDelivery: "Ifijiṣẹ taara lati agbẹ",
    sameDayDelivery: "Ọjọ kan naa tabi owurọ ọla",
    selectQuantity: "Yan Iye:",
    subtotal: "Lapapọ Kekere",
    verifiedHarvests: "Ikore agbegbe ti a fọwọsi",
    growerDirect: "100% taara lati agbẹ",
    produceNotFound: "A Ko Ri Eso Yii",
    produceNotFoundDesc: "Eso yii le ti tan tabi agbẹ ti yọ ọ kuro.",
    returnToMarketplace: "Pada si Ọjà",

    emptyBasketTitle: "Agbọn rẹ ṣofo",
    emptyBasketDesc: "Ikore tuntun lati ọwọ awọn agbẹ n duro de ọ. Wo eso oko to sunmọ ọ.",
    browseFreshHarvests: "Wo Ikore Tuntun",
    cartSplitNote: "Agbẹ kọọkan lo ndi ati gbe ikore tirẹ wa si ibi ti o wa. Aṣẹ rẹ yoo pin fun agbẹ kọọkan nigba isanwo.",
    farmerOrder: "Aṣẹ Agbẹ",
    farmerOrders: "Awọn Aṣẹ Agbẹ",
    decreaseQty: "Din iye ku",
    increaseQty: "Fi iye kun",
    removeItem: "Yọ kuro",

    continueShopping: "Tẹsiwaju Rira",
    checkoutTitle: "Isanwo Aṣẹ",
    checkoutSubtitle: "Agbẹ kọọkan n ká ikore tuntun yoo si gbe e wa si adirẹsi rẹ.",
    emptyCartCheckoutTitle: "Agbọn rẹ ṣofo",
    emptyCartCheckoutDesc: "Fi ikore tuntun sinu agbọn rẹ ṣaaju isanwo.",
    signInCheckoutTitle: "Wọle fun Isanwo Kankan",
    signInCheckoutDesc: "Kun alaye ifijiṣẹ rẹ laifọwọyi ki o gba iroyin aṣẹ rẹ lọwọ agbẹ.",
    deliveryLocation: "Ibi Ifijiṣẹ",
    streetAddress: "Adirẹsi Opopona / Ami Agbegbe",
    streetAddressPlaceholder: "apẹẹrẹ: 14 Adeola Odeku St, nitosi Zenith Bank, Victoria Island",
    fullName: "Orukọ Rẹ Ni Kikun",
    fullNamePlaceholder: "apẹẹrẹ: Tunde Bakare",
    phoneForFarmer: "Nọmba Foonu (fun SMS / WhatsApp Agbẹ)",
    deliveryNote: "Akọsilẹ fun Agbẹ (Aṣayan)",
    deliveryNotePlaceholder: "apẹẹrẹ: Pe oluṣọ ẹnu-ọna mi nigba ti o ba de",
    paymentPreference: "Ọna Isanwo",
    payOnDeliveryTitle: "Sanwo Nigba Ti O Ba De (Owo tabi Gbigbe Banki)",
    payOnDeliveryDesc: "Ṣayẹwo titun eso oko naa nigba ti o ba de, lẹhinna san owo tabi ṣe gbigbe si agbẹ.",
    mostPopular: "Gbajumọ Julọ",
    payNowTitle: "Sanwo Bayi (Paystack Kaadi, Gbigbe Banki, USSD)",
    payNowDesc: "Aabo nipasẹ Paystack. Yoo wa titi agbẹ yoo fi fọwọsi aṣẹ.",
    onlinePaystackNote: "Isanwo kaadi ori ayelujara yoo ṣiṣẹ nigbati a ba ṣeto bọtini Paystack. Sanwo Nigba Ti O Ba De wa lọwọlọwọ.",
    cartSummary: "Akopọ Agbọn",
    totalDue: "Lapapọ Isanwo",
    farmerDelivery: "Ifijiṣẹ Agbẹ",
    farmerDeliveries: "Awọn Ifijiṣẹ Agbẹ",
    podLimitTitle: "Opin Sanwo Nigba Ti O Ba De",
    podLimitDesc:
      "Aṣẹ akọkọ fun Sanwo Nigba Ti O Ba De ni opin {limit}. Lapapọ agbọn rẹ jẹ {total}. Jọwọ din awọn ohun ku tabi san lori ayelujara.",
    placeOrder: "Fi Aṣẹ Ranṣẹ",
    dispatchingOrders: "Npin & Nfi Aṣẹ Ranṣẹ...",
    checkoutTerms: "Nipa fifi aṣẹ yii ranṣẹ, a o sọ fun agbẹ kọọkan lẹsẹkẹsẹ lati ká ikore rẹ.",

    trackOrdersTitle: "Tẹle Awọn Aṣẹ Ikore Rẹ",
    trackOrdersDesc: "Wọle pẹlu foonu tabi imeeli rẹ lati wo awọn aṣẹ rẹ ki o si ba agbẹ sọrọ.",
    signInViewOrders: "Wọle lati Wo Awọn Aṣẹ",
    marketplace: "Ọjà",
    myHarvestOrders: "Awọn Aṣẹ Ikore Mi",
    myHarvestOrdersDesc: "Tẹle igbaradi ati ifijiṣẹ taara lati ọdọ awọn agbẹ agbegbe rẹ.",
    noOrdersYet: "Ko si aṣẹ kankan sibẹ",
    noOrdersYetDesc: "O ko tii paṣẹ eso oko tuntun. Wa ikore tuntun ti awọn agbẹ nitosi rẹ ká loni.",
    trackLiveStatus: "Wo Ipo Aṣẹ",
    freshFarmProduce: "Eso Oko Tuntun",
    paidOnline: "San Lori Ayelujara",
    paidOnlinePaystack: "San Lori Ayelujara (Paystack)",
    payOnDeliveryCash: "Sanwo Nigba Ti O Ba De",
    orderNotFound: "A Ko Ri Aṣẹ Yii",
    returnToOrders: "Pada si Awọn Aṣẹ Mi",
    allMyOrders: "Gbogbo Awọn Aṣẹ Mi",
    harvestDeliveryStatus: "Ipo Ifijiṣẹ Ikore",
    liveProgress: "Ilọsiwaju Lọwọlọwọ",
    stepPendingLabel: "A Ti Fi Aṣẹ Silẹ",
    stepPendingDesc: "Nduro fun idaniloju lati ọdọ agbẹ",
    stepAcceptedLabel: "Ti Gba & Nká Ikore",
    stepAcceptedDesc: "A n di eso oko tuntun ni oko",
    stepOutLabel: "O Wa Loju Ọna",
    stepOutDesc: "Agbẹ wa loju ọna si ẹnu-ọna rẹ",
    stepCompletedLabel: "Ti De Ọwọ Rẹ",
    stepCompletedDesc: "A ti fiijiṣẹ lailewu si ọwọ rẹ",
    yourFarmer: "Agbẹ / Olugbe Wa Rẹ",
    call: "Pe",
    deliveryDestination: "Ibi Ifijiṣẹ",
    noteLabel: "Akọsilẹ",
    itemsInDelivery: "Awọn Ohun Ninu Ifijiṣẹ Yii",
    orderSubtotal: "Lapapọ Aṣẹ",
    rateHarvest: "Ṣe Ayẹwo Ikore Agbẹ Yii",
    reviewThanks: "O ṣeun! Ayẹwo rẹ n ran awọn agbẹ agbegbe lọwọ lati kọ igbẹkẹle.",
    ratingLabel: "Iwọn",
    reviewPlaceholder: "Bawo ni titun eso oko ati iyara ifijiṣẹ ṣe ri?",
    submitReview: "Fi Ayẹwo Ranṣẹ",

    farmerDashboardTitle: "Ojú Iṣẹ Agbẹ",
    farmerDashboardDesc: "Wọle lati ṣakoso awọn eso oko rẹ, gba aṣẹ awọn onibara, ki o tẹle ifijiṣẹ.",
    signInFarmDashboard: "Wọle si Ojú Iṣẹ Agbẹ",
    growerOperations: "Iṣẹ Agbẹ",
    postNewHarvest: "Fi Ikore Tuntun Sita",
    ordersVolume: "Iye Tita (Awọn Aṣẹ)",
    ordersVolumeSub: "Lati gbogbo aṣẹ onibara ti a fọwọsi",
    awaitingAcceptance: "Nduro Fun Gbigba",
    awaitingAcceptanceSub: "Ṣetan fun didi ati ifijiṣẹ",
    activeHarvests: "Ikore To Wa Nita",
    activeHarvestsSub: "Awọn onibara to sunmọ le ri i",
    produceTypes: "Oríṣi Eso Oko",
    customerOrders: "Awọn Aṣẹ Onibara",
    myFarmInventory: "Akójọ Oko Mi",
    noOrdersReceivedTitle: "Ko si aṣẹ ti o de sibẹ",
    noOrdersReceivedDesc: "Nigbati awọn onibara ba fi eso rẹ sinu agbọn wọn ti wọn si sanwo, aṣẹ wọn yoo han nibi.",
    buyerLabel: "Onibara",
    verifiedCustomer: "Onibara Ti A Fọwọsi",
    totalOrderValue: "Lapapọ Iye Aṣẹ",
    deliveryAddressLabel: "Adirẹsi Ifijiṣẹ",
    customerNoteLabel: "Akọsilẹ Onibara",
    orderedProduceLabel: "Eso Oko Ti A Paṣẹ",
    callBuyer: "Pe Onibara",
    acceptOrder: "Gba Aṣẹ",
    decline: "Kọ",
    markOutForDelivery: "Ṣe Ami Pe O Ti Jade",
    confirmDeliveryComplete: "Fọwọsi Pe O Ti De",
    deliveredClosed: "Ti De & Ti Pa",
    availableStock: "Iye To Ku",
    manageProduce: "Ṣakoso eso oko",
    manageProduceDesc: "Awọn ayipada yoo han lẹsẹkẹsẹ lori ọjà rẹ.",
    produceNameLabel: "Orukọ eso oko",
    descriptionLabel: "Apejuwe",
    priceNairaLabel: "Iye owo (₦)",
    unitLabel: "Ẹyọ",
    stockQtyLabel: "Iye to wa ni ọja",
    seasonalPricingLegend: "Iye owo igba (aṣayan)",
    seasonalPricingHelp: "Lo ọna iye owo igba kan pẹlu ọjọ ibẹrẹ ati ipari, tabi fi silẹ ni ofo.",
    fixedSeasonalPrice: "Iye owo igba ti o duro (₦)",
    seasonalAdjustmentPct: "Ayipada iye owo igba (%)",
    startsLabel: "Ibẹrẹ",
    endsLabel: "Ipari",
    listingStatusActive: "ṣiṣẹ",
    listingStatusSoldOut: "ti tan",
    listingStatusHidden: "ti pamọ",

    backToDashboard: "Pada si Ojú Agbẹ",
    postFreshProduceTitle: "Fi Eso Oko Tuntun Sita",
    postFreshProduceDesc: "Ya fọto, ṣeto iye owo rẹ, ki o bẹrẹ tita taara si awọn onibara nitosi.",
    producePhotoLabel: "Fọto Eso Oko",
    changePhoto: "Yi Fọto Pada",
    snapOrSelectPhoto: "Ya tabi yan fọto ikore rẹ",
    photoHint: "JPG, PNG, tabi WebP. Yoo din iwọn ku laifọwọyi.",
    produceTitleLabel: "Akọle Eso Oko",
    produceTitlePlaceholder: "apẹẹrẹ: Tomati Roma Tuntun",
    categoryLabel: "Ẹka",
    priceFullLabel: "Iye Owo (₦ Naira)",
    sellingUnitLabel: "Ẹyọ Tita",
    qtyAvailableLabel: "Iye To Wa",
    perCrate: "Fun Agbọn",
    perBag: "Fun Apo",
    perBunch: "Fun Odidi",
    perKg: "Fun Kilogram (kg)",
    perPiece: "Fun Ẹyọ / Isu",
    priceUpdateMethod: "Ọna iyipada iye owo",
    pricingMethodLabel: "Ọna iye owo",
    pricingManual: "Iye owo deede (ko si ayipada igba)",
    pricingFixed: "Iye owo igba ti agbẹ ṣeto",
    pricingPercentage: "Ìdá-ọgọrun igba laifọwọyi",
    pricingMarketDisabled: "Iye owo ọja ita (ko tii ṣeto)",
    pricingHelp: "Ayipada igba ṣiṣẹ laarin ọjọ ti o yan nikan. Iye deede ṣiṣẹ ni ita rẹ.",
    seasonalPriceLabel: "Iye owo igba (₦)",
    priceAdjustmentLabel: "Ayipada owo (%)",
    farmLocationLabel: "Ipo Oko (fun iṣiro agbegbe)",
    detectingGps: "Nwa GPS...",
    farmLocationPlaceholder: "apẹẹrẹ: Epe Farm Settlement, Lagos",
    quickPick: "Yiyan yarayara",
    descriptionNotesLabel: "Apejuwe / Akọsilẹ Ikore",
    descriptionNotesPlaceholder: "Sọ fun onibara nipa titun, ọjọ ikore, ati orisun oko...",
    publishingProduce: "Nfi Eso Oko Sita...",
    publishProduce: "Fi Eso Oko Sita (Labẹ 30s)",
    catVegetablesLabel: "Ẹfọ & Ewé",
    catPeppersLabel: "Ata & Eroja",
    catTubersLabel: "Isu & Gbongbo",
    catGrainsLabel: "Okele & Ọkà",
    catFruitsLabel: "Eso Didun",
    catPoultryLabel: "Adiyẹ & Ẹyin",
    catOilsLabel: "Epo Gidi",
    catLivestockLabel: "Ẹja & Ẹran",

    discoveryLocation: "Ipo Iwadi",
    discoveryLocationDesc: "Yan agbegbe tabi ilu oko rẹ",
    useMyGps: "Lo GPS Ẹrọ Mi",
    detectingGpsShort: "Nwa GPS...",
    searchRadius: "Ijinna Iwadi",
    searchAreaPlaceholder: "Wa agbegbe tabi ọja...",
    gpsFailed: "A ko le wọle si GPS. Jọwọ yan agbegbe ni isalẹ.",
    myGpsLocation: "Ipo GPS Mi",

    hyperlocalNetwork: "Ẹgbẹ Awọn Agbẹ Agbegbe",
    welcomeToOja: "Kaabọ si Ọjà",
    authEmailDesc: "Tẹ imeeli rẹ sii lati gba koodu oni-nọmba 6. Ko si ọrọ igbaniwọle.",
    authPhoneDesc: "Tẹ nọmba foonu rẹ sii lati gba koodu ijẹrisi oni-nọmba 6.",
    emailCodeTab: "Koodu Imeeli",
    phoneNumberTab: "Nọmba Foonu",
    emailAddressLabel: "Adirẹsi Imeeli",
    emailOtpHint: "A o fi koodu oni-nọmba 6 ranṣẹ si imeeli rẹ.",
    phoneNumberLabel: "Nọmba Foonu",
    phoneOtpHint: "Foonu agbegbe (080...) tabi ilu okeere (+234...)",
    sendEmailCode: "Fi Koodu Imeeli Ranṣẹ",
    continueSmsCode: "Tẹsiwaju pẹlu Koodu SMS",
    sendingCode: "Nfi koodu ranṣẹ...",
    enterSixDigitCode: "Tẹ Koodu Oni-nọmba 6",
    sentTo: "Ti fi ranṣẹ si",
    verifySignIn: "Jẹrisi & Wọle",
    verifying: "Njẹrisi...",
    changePhone: "Yi nọmba foonu pada",
    changeEmail: "Yi imeeli pada",
    signOut: "Jade",
    roleLabel: "Ipa",
    registeredAreaLabel: "Agbegbe ti a forukọsilẹ",

    guideButton: "Itọsọna",
    quickGuideLabel: "Itọsọna yarayara Ọjà",
    skipGuide: "Fo itọsọna",
    closeGuide: "Pa itọsọna",
    guideSteps: [
      { title: "Kaabọ si Ọjà", body: "Ọjà so awọn onibara pọ mọ awọn agbẹ to sunmọ ti wọn n ta eso oko tuntun. Itọsọna yii ṣalaye ohun ti apakan kọọkan n ṣe." },
      { title: "Wa eso oko nitosi", body: "Wo ikore lori oju-iwe akọkọ. Wa nipasẹ orukọ, yan ẹka, tabi yi agbegbe ati ijinna rẹ pada." },
      { title: "Ṣayẹwo eso oko", body: "Ṣii kaadi eso lati ri apejuwe, iye owo, iye to wa, agbegbe oko, ati alaye agbẹ. Fi iye ti o fẹ sinu agbọn." },
      { title: "Agbọn ati isanwo", body: "Agbọn rẹ le ni ohun lati ọdọ awọn agbẹ oriṣiriṣi. Nigba isanwo, Ọjà yoo ṣẹda aṣẹ lọtọ fun agbẹ kọọkan." },
      { title: "Tẹle awọn aṣẹ rẹ", body: "Ṣii Awọn Aṣẹ Mi lati tẹle aṣẹ agbẹ kọọkan lati ibẹrẹ titi o fi de ọwọ rẹ." },
      { title: "Ojú iṣẹ agbẹ", body: "Awọn agbẹ n lo oju iṣẹ yii lati wo aṣẹ ati ṣakoso eso oko wọn: orukọ, iye owo, iye to wa, ati iye owo igba." },
      { title: "Fi ikore sita", body: "Yan Fi Ikore Tuntun Sita lati fi fọto, alaye, iye owo, iye, ati ipo oko kun." },
    ],
  },

  ha: {
    appName: "Ọjà",
    farmProduceSubtitle: "Kayan Gona",
    tagline: "Kayan gona kai tsaye daga manoma kusa da kai",
    changeLocation: "Canza wurin bincike",
    toggleLanguage: "Canza harshe",
    viewBasket: "Duba kwando",
    signIn: "Shiga",
    myAccount: "Asusu Na",
    close: "Rufe",
    cancel: "Soke",
    saveChanges: "Ajiye gyare-gyare",
    saving: "Ana ajiyewa…",
    back: "Baya",
    next: "Gaba",
    finish: "Kammala",
    clear: "Share",
    view: "Duba",
    manage: "Sarrafa",
    activate: "Kunna",
    soldOut: "Ya Kare",
    of: "cikin",
    per: "kowane",
    left: "ya rage",
    each: "kowanne",
    active: "Yana Aiki",
    withinKm: "cikin kilomita {r}",
    localFarm: "Gonar Gida",
    directFromGrower: "Kai tsaye daga Manomi",
    orderLabel: "Oda",
    ordersLabel: "Ododi",
    itemLabel: "abu",
    itemsLabel: "abubuwa",
    notSet: "Ba a saita ba",
    produceMember: "Memban Ọjà",

    heroBadge: "Sabon Kayan Gona na Kusa",
    heroTitle: "Kai tsaye daga gona zuwa kicin dinka.",
    heroSubtitle:
      "Sabon tumatir daga Epe, sabuwar doya daga Benue, ganyen ugu daga Sangotedo. Manoman da suka girbe su ne ke kawo su kai tsaye.",
    heroDelivery: "Isarwa Kai Tsaye Daga Manomi",
    heroPayment: "Biya Lokacin Karba ko Kati",
    heroVerified: "Manomi Na Gaskiya",
    heroImageAlt: "Manomin gida yana duba sabon girbi",

    nearbyTab: "Kayan Gona Na Kusa",
    allTab: "Duk Kayan Gona",
    searchPlaceholder: "Nemi tumatir, doya, attarugu, garri...",
    allCategories: "Duk Kayan",
    tubersRoots: "Doya da Tushen Abinci",
    vegetablesGreens: "Kayan Lambu",
    peppersSpices: "Attarugu da Kayan Kamshi",
    fruits: "Kayan Marmari",
    grainsStaples: "Hatsi da Abinci",
    oilsFats: "Man Ja da Mai",
    poultryEggs: "Kwayayen Kaji da Kaji",
    livestockFish: "Kifi da Dabbobi",
    addToBasket: "Saka a Kwando",
    addedToBasket: "Yana Cikin Kwando",
    addedShort: "An saka",
    addShort: "Saka",
    basket: "Kwando",
    checkout: "Kammala Sayayya",
    total: "Jimilla",
    payNow: "Biya Yanzu (Kati / Turawa)",
    payOnDelivery: "Biya Lokacin Karba",
    farmer: "Manomi",
    farmerDirect: "Kai tsaye daga gonar manomi",
    sellProduce: "Siyar da Kayan Gona",
    myOrders: "Odojina",
    sellerDashboard: "Shafin Manomi",
    locationPermissionDenied: "Ba a samu wurinka ba. Zaɓi yankinka da kanka.",
    emptyNearbyTitle: "Babu komai kusa tukuna",
    emptyAllTitle: "Ba a sami girbi ba",
    emptyNearby: "Babu kayan gona kusa da kai a yanzu. Fadada bincikenka.",
    emptyAll: "Ba a sami kayan gona ba. Dawo kwanan nan don sabon girbi.",
    widenRadius: "Fadada zuwa kilomita {r}",
    browseAllProduce: "Duba Duk Kayan Gona",
    freshFarm: "Sabuwar Gona",

    unitKg: "kg",
    unitBag: "buhu",
    unitCrate: "kwando",
    unitPiece: "guda",
    unitBunch: "dami",

    statusPending: "Ana Jira",
    statusAccepted: "Manomi Ya Karba",
    statusOutForDelivery: "Yana Kan Hanya",
    statusCompleted: "An Isar",
    statusDeclined: "An Ki",
    statusCancelled: "An Soke",
    chatOnWhatsApp: "Yi Magana a WhatsApp",
    produceQuantity: "Adadin da ke akwai",
    deliverDirectly: "Manomi zai kawo har kofar gidanku",

    backToFeed: "Koma zuwa kayan gona",
    askFarmer: "Tambayi Manomi",
    availableOnFarm: "Akwai a gona",
    aboutHarvest: "Game da wannan girbi",
    freshnessTitle: "Tabbacin Sabon Girbi",
    freshnessDesc: "An ciro kai tsaye daga gona. An duba ingancinsa kafin a shirya.",
    directDelivery: "Isarwa kai tsaye daga manomi",
    sameDayDelivery: "Rana guda ko gobe da safe",
    selectQuantity: "Zaɓi Adadi:",
    subtotal: "Jimillar Kashi",
    verifiedHarvests: "Tabbataccen girbin gida",
    growerDirect: "100% kai tsaye daga manomi",
    produceNotFound: "Ba A Sami Wannan Kaya Ba",
    produceNotFoundDesc: "Wannan kayan gona ya kare ko manomi ya cire shi.",
    returnToMarketplace: "Koma Kasuwa",

    emptyBasketTitle: "Kwandanka babu komai",
    emptyBasketDesc: "Sabon girbi daga manoma yana jiranka. Duba kayan gona kusa da kai.",
    browseFreshHarvests: "Duba Sabon Girbi",
    cartSplitNote: "Kowane manomi yana shirya kuma yana kawo nasa kayan. Za a raba odarka ga kowane manomi yayin biya.",
    farmerOrder: "Odar Manomi",
    farmerOrders: "Ododin Manoma",
    decreaseQty: "Rage adadi",
    increaseQty: "Kara adadi",
    removeItem: "Cire",

    continueShopping: "Ci Gaba da Sayayya",
    checkoutTitle: "Biya Oda",
    checkoutSubtitle: "Kowane manomi yana girbe sabon kaya ya kawo har adireshinka.",
    emptyCartCheckoutTitle: "Kwandanka babu komai",
    emptyCartCheckoutDesc: "Saka kayan gona a kwandanka kafin ka biya.",
    signInCheckoutTitle: "Shiga don Biya Cikin Sauri",
    signInCheckoutDesc: "Cika bayanin isarwa ta atomatik kuma ka samu labarin oda daga manomi.",
    deliveryLocation: "Wurin Isarwa",
    streetAddress: "Adireshin Titi / Alama",
    streetAddressPlaceholder: "misali: 14 Adeola Odeku St, kusa da Zenith Bank, Victoria Island",
    fullName: "Cikakken Sunanka",
    fullNamePlaceholder: "misali: Tunde Bakare",
    phoneForFarmer: "Lambar Waya (don SMS / WhatsApp na Manomi)",
    deliveryNote: "Sako ga Manomi (Ba dole ba)",
    deliveryNotePlaceholder: "misali: Kira mai gadi idan ka iso",
    paymentPreference: "Hanyar Biya",
    payOnDeliveryTitle: "Biya Lokacin Karba (Kudi ko Bank Transfer)",
    payOnDeliveryDesc: "Duba lafiyar kayan idan ya iso, sannan ka biya manomi kai tsaye.",
    mostPopular: "Mafi Shahara",
    payNowTitle: "Biya Yanzu (Paystack Kati, Transfer, USSD)",
    payNowDesc: "Amintaccen biya ta Paystack har sai manomi ya tabbatar da oda.",
    onlinePaystackNote: "Biyan kati ta yanar gizo zai kunna idan an saita maballin Paystack. Biya lokacin karba yana aiki yanzu.",
    cartSummary: "Takaitaccen Kwando",
    totalDue: "Jimillar Biya",
    farmerDelivery: "Isarwar Manomi",
    farmerDeliveries: "Isarwar Manoma",
    podLimitTitle: "Iyakar Biya Lokacin Karba",
    podLimitDesc:
      "Odar farko ta Biya Lokacin Karba tana da iyaka {limit}. Jimillar kwandanka ita ce {total}. Rage kaya ko biya ta yanar gizo.",
    placeOrder: "Saka Oda",
    dispatchingOrders: "Ana Rabawa & Aika Ododi...",
    checkoutTerms: "Idan ka saka wannan oda, kowane manomi zai samu sanarwa nan take.",

    trackOrdersTitle: "Bibiyi Ododin Girbinka",
    trackOrdersDesc: "Shiga da lambar wayarka ko imel don duba ododinka da yin magana da manoma.",
    signInViewOrders: "Shiga don Duba Ododi",
    marketplace: "Kasuwa",
    myHarvestOrders: "Ododin Girbina",
    myHarvestOrdersDesc: "Bibiyi shiri da isarwa kai tsaye daga manoman yankinka.",
    noOrdersYet: "Ba ka saka oda tukuna ba",
    noOrdersYetDesc: "Baka yi odar kayan gona ba tukuna. Nemi sabon girbi kusa da kai.",
    trackLiveStatus: "Duba Matsayin Oda",
    freshFarmProduce: "Sabon Kayan Gona",
    paidOnline: "An Biya ta Yanar Gizo",
    paidOnlinePaystack: "An Biya ta Yanar Gizo (Paystack)",
    payOnDeliveryCash: "Biya Lokacin Karba",
    orderNotFound: "Ba A Sami Oda Ba",
    returnToOrders: "Koma zuwa Odojina",
    allMyOrders: "Duk Odojina",
    harvestDeliveryStatus: "Matsayin Isarwar Girbi",
    liveProgress: "Ci Gaba Yanzu",
    stepPendingLabel: "An Saka Oda",
    stepPendingDesc: "Ana jiran tabbaci daga manomi",
    stepAcceptedLabel: "An Karba & Ana Girbi",
    stepAcceptedDesc: "Ana shirya sabon kaya a gona",
    stepOutLabel: "Yana Kan Hanya",
    stepOutDesc: "Manomi yana kan hanya zuwa kofar gidanka",
    stepCompletedLabel: "An Isar",
    stepCompletedDesc: "An isar lafiya zuwa hannunka",
    yourFarmer: "Manominka",
    call: "Kira",
    deliveryDestination: "Wurin Isarwa",
    noteLabel: "Sako",
    itemsInDelivery: "Abubuwan Cikin Wannan Isarwa",
    orderSubtotal: "Jimillar Oda",
    rateHarvest: "Yaba Wannan Girbin Manomi",
    reviewThanks: "Mun gode! Ra'ayinka yana taimaka wa manoma su gina aminci.",
    ratingLabel: "Matsayi",
    reviewPlaceholder: "Yaya sabon kayan gona da saurin isarwa suke?",
    submitReview: "Aika Ra'ayi",

    farmerDashboardTitle: "Shafin Aikin Manomi",
    farmerDashboardDesc: "Shiga don sarrafa kayan gonarka, karbar ododi, da bin diddigin isarwa.",
    signInFarmDashboard: "Shiga Shafin Manomi",
    growerOperations: "Aikin Manomi",
    postNewHarvest: "Saka Sabon Girbi",
    ordersVolume: "Jimillar Ciniki",
    ordersVolumeSub: "Daga duk ododin da aka tabbatar",
    awaitingAcceptance: "Ana Jiran Karba",
    awaitingAcceptanceSub: "A shirye don shirya da isarwa",
    activeHarvests: "Girbin Da Ke Aiki",
    activeHarvestsSub: "Masu saye kusa za su gani",
    produceTypes: "Nau'ikan Kayan Gona",
    customerOrders: "Ododin Abokan Ciniki",
    myFarmInventory: "Kayan Gonata",
    noOrdersReceivedTitle: "Ba a samu oda tukuna ba",
    noOrdersReceivedDesc: "Idan masu saye suka saka kayanka a kwando suka biya, odarsu za ta bayyana a nan.",
    buyerLabel: "Mai Saye",
    verifiedCustomer: "Abokin Ciniki",
    totalOrderValue: "Jimillar Kudin Oda",
    deliveryAddressLabel: "Adireshin Isarwa",
    customerNoteLabel: "Sakon Mai Saye",
    orderedProduceLabel: "Kayan Da Aka Yi Oda",
    callBuyer: "Kira Mai Saye",
    acceptOrder: "Karbi Oda",
    decline: "Ki",
    markOutForDelivery: "Nuna Yana Kan Hanya",
    confirmDeliveryComplete: "Tabbatar An Isar",
    deliveredClosed: "An Isar & An Rufe",
    availableStock: "Adadin Da Ya Rage",
    manageProduce: "Sarrafa kayan gona",
    manageProduceDesc: "Gyare-gyare za su bayyana nan take a kasuwarka.",
    produceNameLabel: "Sunan kaya",
    descriptionLabel: "Bayani",
    priceNairaLabel: "Farashi (₦)",
    unitLabel: "Naúrar",
    stockQtyLabel: "Adadin kaya",
    seasonalPricingLegend: "Farashin yanayi (ba dole ba)",
    seasonalPricingHelp: "Yi amfani da hanyar farashin yanayi guda daya tare da ranar farawa da karewa.",
    fixedSeasonalPrice: "Kayyadadden farashin yanayi (₦)",
    seasonalAdjustmentPct: "Canjin farashin yanayi (%)",
    startsLabel: "Farawa",
    endsLabel: "Karewa",
    listingStatusActive: "yana aiki",
    listingStatusSoldOut: "ya kare",
    listingStatusHidden: "a boye",

    backToDashboard: "Koma Shafin Manomi",
    postFreshProduceTitle: "Saka Sabon Kayan Gona",
    postFreshProduceDesc: "Dauki hoto, saita farashi, ka fara sayarwa kai tsaye ga masu saye kusa.",
    producePhotoLabel: "Hoton Kayan Gona",
    changePhoto: "Canza Hoto",
    snapOrSelectPhoto: "Dauki ko zaɓi hoton girbinka",
    photoHint: "JPG, PNG, ko WebP. Za a rage girmansa ta atomatik.",
    produceTitleLabel: "Sunan Kayan Gona",
    produceTitlePlaceholder: "misali: Sabon Tumatir na Roma",
    categoryLabel: "Rukuni",
    priceFullLabel: "Farashi (₦ Naira)",
    sellingUnitLabel: "Naúrar Siyarwa",
    qtyAvailableLabel: "Adadin Da Ke Akwai",
    perCrate: "Kowane Kwando",
    perBag: "Kowane Buhu",
    perBunch: "Kowane Dami",
    perKg: "Kowane Kilogram (kg)",
    perPiece: "Kowane Guda",
    priceUpdateMethod: "Hanyar sabunta farashi",
    pricingMethodLabel: "Hanyar farashi",
    pricingManual: "Farashin yau da kullum (babu canjin yanayi)",
    pricingFixed: "Farashin yanayi da manomi ya saita",
    pricingPercentage: "Kashi na canjin yanayi",
    pricingMarketDisabled: "Farashin kasuwa daga waje (ba a saita ba)",
    pricingHelp: "Canjin yanayi yana aiki ne kawai tsakanin ranakun da ka zaba.",
    seasonalPriceLabel: "Farashin yanayi (₦)",
    priceAdjustmentLabel: "Canjin farashi (%)",
    farmLocationLabel: "Wurin Gona (don lissafin nisa)",
    detectingGps: "Ana nemo GPS...",
    farmLocationPlaceholder: "misali: Epe Farm Settlement, Lagos",
    quickPick: "Zabi cikin sauri",
    descriptionNotesLabel: "Bayani / Lura na Girbi",
    descriptionNotesPlaceholder: "Fada wa masu saye game da sabon girbi da asalin gona...",
    publishingProduce: "Ana Saka Kayan Gona...",
    publishProduce: "Saka Kayan Gona (Cikin 30s)",
    catVegetablesLabel: "Kayan Lambu",
    catPeppersLabel: "Attarugu & Kamshi",
    catTubersLabel: "Doya & Tushe",
    catGrainsLabel: "Hatsi & Abinci",
    catFruitsLabel: "Kayan Marmari",
    catPoultryLabel: "Kaji & Kwai",
    catOilsLabel: "Man Ja & Mai",
    catLivestockLabel: "Kifi & Dabbobi",

    discoveryLocation: "Wurin Bincike",
    discoveryLocationDesc: "Zaɓi unguwarka ko yankin gona",
    useMyGps: "Yi Amfani da GPS na Wayata",
    detectingGpsShort: "Ana nemo GPS...",
    searchRadius: "Nisan Bincike",
    searchAreaPlaceholder: "Nemi unguwa ko kasuwa...",
    gpsFailed: "Ba a sami GPS ba. Zaɓi wani yanki a kasa.",
    myGpsLocation: "Wurin GPS Na",

    hyperlocalNetwork: "Hanyar Sadarwar Manoman Gida",
    welcomeToOja: "Barka da zuwa Ọjà",
    authEmailDesc: "Shigar da imel dinka don karbar lambar sirri mai lambobi 6.",
    authPhoneDesc: "Shigar da lambar wayarka don karbar lambar tabbatarwa mai lambobi 6.",
    emailCodeTab: "Lambar Imel",
    phoneNumberTab: "Lambar Waya",
    emailAddressLabel: "Adireshin Imel",
    emailOtpHint: "Za a aiko da lambar lambobi 6 zuwa imel dinka.",
    phoneNumberLabel: "Lambar Waya",
    phoneOtpHint: "Lambar gida (080...) ko ta kasa da kasa (+234...)",
    sendEmailCode: "Aiko Lambar Imel",
    continueSmsCode: "Ci gaba da Lambar SMS",
    sendingCode: "Ana aikawa...",
    enterSixDigitCode: "Shigar da Lambar Lambobi 6",
    sentTo: "An aika zuwa",
    verifySignIn: "Tabbatar & Shiga",
    verifying: "Ana tabbatarwa...",
    changePhone: "Canza lambar waya",
    changeEmail: "Canza imel",
    signOut: "Fita",
    roleLabel: "Matsayi",
    registeredAreaLabel: "Yankin da aka yi rajista",

    guideButton: "Jagora",
    quickGuideLabel: "Jagoran Ọjà",
    skipGuide: "Tsallake jagora",
    closeGuide: "Rufe jagora",
    guideSteps: [
      { title: "Barka da zuwa Ọjà", body: "Ọjà yana hada masu saye da manoma kusa da su masu sayar da sabon kayan gona." },
      { title: "Nemo kayan gona kusa", body: "Bincika girbi a shafin gida. Nema da suna, zaɓi rukuni, ko canza yanki da nisa." },
      { title: "Duba kaya", body: "Bude katin kaya don ganin bayani, farashi, adadi, yankin gona, da bayanin manomi." },
      { title: "Kwando da biya", body: "Kwandanka na dauke da kaya daga manoma daban-daban. Ọjà yana raba oda ga kowane manomi." },
      { title: "Bibiyi ododinka", body: "Bude Odojina don bin diddigin kowace oda daga farko har zuwa isarwa." },
      { title: "Shafin manomi", body: "Manoma na amfani da shafin don duba ododi da sarrafa kowane kayan gona da farashin yanayi." },
      { title: "Saka girbi", body: "Zaɓi Saka Sabon Girbi don saka hoto, bayani, farashi, adadi, da wurin gona." },
    ],
  },

  pcm: {
    appName: "Ọjà",
    farmProduceSubtitle: "Farm Food",
    tagline: "Correct farm food direct from farmers wey dey near you",
    changeLocation: "Change where you dey search",
    toggleLanguage: "Change language",
    viewBasket: "Check basket",
    signIn: "Sign In",
    myAccount: "My Account",
    close: "Close",
    cancel: "Cancel",
    saveChanges: "Save changes",
    saving: "E dey save…",
    back: "Back",
    next: "Next",
    finish: "Finish",
    clear: "Clear",
    view: "Look am",
    manage: "Manage",
    activate: "Put am on",
    soldOut: "E Don Finish",
    of: "of",
    per: "per",
    left: "remain",
    each: "each",
    active: "Active",
    withinKm: "inside {r} km",
    localFarm: "Local Farm",
    directFromGrower: "Direct from Farmer",
    orderLabel: "Order",
    ordersLabel: "Orders",
    itemLabel: "item",
    itemsLabel: "items",
    notSet: "Never set",
    produceMember: "Ọjà Member",

    heroBadge: "Fresh Farm Food Wey Dey Near",
    heroTitle: "Straight from farm ground reach your kitchen.",
    heroSubtitle:
      "Fresh tomato from Epe, new yam from Benue, crisp ugu from Sangotedo. Na the farmers wey plant am dey bring am come direct.",
    heroDelivery: "Farmer Direct Delivery",
    heroPayment: "Pay When E Reach or With Card",
    heroVerified: "Correct Farmer Direct",
    heroImageAlt: "Local farmer dey check fresh harvest for farm",

    nearbyTab: "Food Wey Dey Near",
    allTab: "All Farm Food",
    searchPlaceholder: "Find fresh tomato, yam, pepper, garri...",
    allCategories: "All Categories",
    tubersRoots: "Yam & Cassava",
    vegetablesGreens: "Fresh Green Leaf",
    peppersSpices: "Pepper & Spice",
    fruits: "Fresh Fruit",
    grainsStaples: "Grains & Food Stuff",
    oilsFats: "Pure Palm Oil & Oil",
    poultryEggs: "Farm Egg & Fowl",
    livestockFish: "Fish & Meat",
    addToBasket: "Put Inside Basket",
    addedToBasket: "E Dey Basket",
    addedShort: "E Don Enter",
    addShort: "Add",
    basket: "Basket",
    checkout: "Go Pay",
    total: "Total Money",
    payNow: "Pay Now (Card / Transfer)",
    payOnDelivery: "Pay When E Reach",
    farmer: "Farmer",
    farmerDirect: "Direct from the farm wey harvest am",
    sellProduce: "Sell Your Produce",
    myOrders: "My Orders",
    sellerDashboard: "Farmer Dashboard",
    locationPermissionDenied: "We no fit see your location. Pick your area by hand.",
    emptyNearbyTitle: "Nothing near here yet",
    emptyAllTitle: "No farm food found",
    emptyNearby: "No farm dey this area yet. Try widen your search small.",
    emptyAll: "No food match wetin you find. Check back small time for fresh harvest.",
    widenRadius: "Widen to {r} km",
    browseAllProduce: "See All Farm Food",
    freshFarm: "Fresh Farm",

    unitKg: "kg",
    unitBag: "bag",
    unitCrate: "crate",
    unitPiece: "piece",
    unitBunch: "bunch",

    statusPending: "Farmer dey check am",
    statusAccepted: "Farmer don agree",
    statusOutForDelivery: "E dey on the way come",
    statusCompleted: "You don receive am",
    statusDeclined: "Farmer no fit supply",
    statusCancelled: "Order don cancel",
    chatOnWhatsApp: "Chat on WhatsApp",
    produceQuantity: "Quantity wey remain",
    deliverDirectly: "Farmer go bring am straight to your door",

    backToFeed: "Go back to farm food",
    askFarmer: "Ask Farmer",
    availableOnFarm: "E dey available for farm",
    aboutHarvest: "About dis harvest",
    freshnessTitle: "Fresh Harvest Promise",
    freshnessDesc: "Dem pluck am direct from farm ground. Dem check am well before dem pack am.",
    directDelivery: "Direct farmer delivery",
    sameDayDelivery: "Same day or tomorrow morning",
    selectQuantity: "Pick How Many:",
    subtotal: "Subtotal",
    verifiedHarvests: "Confirmed local harvests",
    growerDirect: "100% direct from farmer",
    produceNotFound: "We No See Dis Produce",
    produceNotFoundDesc: "Dis food fit don finish or farmer don remove am.",
    returnToMarketplace: "Go Back to Market",

    emptyBasketTitle: "Your basket dey empty",
    emptyBasketDesc: "Fresh farm food dey wait you. Check wetin farmers near you get.",
    browseFreshHarvests: "Check Fresh Food",
    cartSplitNote: "Every farmer go pack and bring im own food direct reach you. We go split your order for each farmer when you check out.",
    farmerOrder: "Farmer Order",
    farmerOrders: "Farmer Orders",
    decreaseQty: "Reduce am",
    increaseQty: "Add more",
    removeItem: "Remove am",

    continueShopping: "Continue Shopping",
    checkoutTitle: "Order Checkout",
    checkoutSubtitle: "Every farmer go harvest fresh food and bring am straight to your address.",
    emptyCartCheckoutTitle: "Your basket dey empty",
    emptyCartCheckoutDesc: "Put fresh food inside your basket first before you go pay.",
    signInCheckoutTitle: "Sign in for Sharp-Sharp Checkout",
    signInCheckoutDesc: "Auto-fill your delivery info and get live update from your farmer.",
    deliveryLocation: "Where Dem Go Deliver",
    streetAddress: "Street Address / Landmark",
    streetAddressPlaceholder: "e.g. 14 Adeola Odeku St, near Zenith Bank, Victoria Island",
    fullName: "Your Full Name",
    fullNamePlaceholder: "e.g. Tunde Bakare",
    phoneForFarmer: "Phone Number (for Farmer SMS / WhatsApp)",
    deliveryNote: "Note for Farmer (If you get)",
    deliveryNotePlaceholder: "e.g. Call my gate man when you reach",
    paymentPreference: "How You Wan Pay",
    payOnDeliveryTitle: "Pay When E Reach (Cash or Transfer to Farmer)",
    payOnDeliveryDesc: "Check say the food fresh when e reach, then give cash or transfer direct to farmer.",
    mostPopular: "Plenty People Use Am",
    payNowTitle: "Pay Now (Paystack Card, Bank Transfer, USSD)",
    payNowDesc: "Safe payment with Paystack. Money dey hold until farmer confirm your order.",
    onlinePaystackNote: "Card payment online go start once dem set Paystack keys. Pay When E Reach dey work now.",
    cartSummary: "Basket Summary",
    totalDue: "Total To Pay",
    farmerDelivery: "Farmer Delivery",
    farmerDeliveries: "Farmer Deliveries",
    podLimitTitle: "Pay On Delivery Limit",
    podLimitDesc:
      "First-time Pay On Delivery order get limit of {limit}. Your basket total na {total}. Reduce small or pay online.",
    placeOrder: "Place Order",
    dispatchingOrders: "We dey split & send orders...",
    checkoutTerms: "Once you place dis order, we go tell every farmer sharp-sharp to pack your food.",

    trackOrdersTitle: "Follow Your Food Orders",
    trackOrdersDesc: "Sign in with phone or email to see old orders, track delivery, and chat with farmers.",
    signInViewOrders: "Sign In to See Orders",
    marketplace: "Market",
    myHarvestOrders: "My Food Orders",
    myHarvestOrdersDesc: "Track how farmers dey prepare and bring your food reach your door.",
    noOrdersYet: "You never order anything yet",
    noOrdersYetDesc: "Check fresh food wey farmers near your area harvest today.",
    trackLiveStatus: "Track Am Live",
    freshFarmProduce: "Fresh Farm Food",
    paidOnline: "Don Pay Online",
    paidOnlinePaystack: "Don Pay Online (Paystack)",
    payOnDeliveryCash: "Pay When E Reach",
    orderNotFound: "We No See Dis Order",
    returnToOrders: "Go Back to My Orders",
    allMyOrders: "All My Orders",
    harvestDeliveryStatus: "Delivery Status",
    liveProgress: "How E Dey Go",
    stepPendingLabel: "Order Don Enter",
    stepPendingDesc: "Dey wait for farmer to confirm",
    stepAcceptedLabel: "Farmer Agree & Dey Harvest",
    stepAcceptedDesc: "Dem dey pack fresh food for farm",
    stepOutLabel: "E Dey Road",
    stepOutDesc: "Farmer dey come your doorstep",
    stepCompletedLabel: "Don Deliver",
    stepCompletedDesc: "Food don reach your hand safe",
    yourFarmer: "Your Farmer",
    call: "Call",
    deliveryDestination: "Where E Dey Go",
    noteLabel: "Note",
    itemsInDelivery: "Food Inside Dis Delivery",
    orderSubtotal: "Order Subtotal",
    rateHarvest: "Rate Dis Farmer Food",
    reviewThanks: "Thank you! Your review dey help local farmers gain trust.",
    ratingLabel: "Rating",
    reviewPlaceholder: "How the food fresh reach and how fast e land?",
    submitReview: "Send Review",

    farmerDashboardTitle: "Farmer Dashboard",
    farmerDashboardDesc: "Sign in to manage your farm food, accept orders, and track delivery.",
    signInFarmDashboard: "Sign In to Farmer Dashboard",
    growerOperations: "Farmer Work",
    postNewHarvest: "Post New Harvest",
    ordersVolume: "Total Sales",
    ordersVolumeSub: "From all confirmed buyer orders",
    awaitingAcceptance: "Dey Wait Confirmation",
    awaitingAcceptanceSub: "Ready to pack and deliver",
    activeHarvests: "Active Food Listed",
    activeHarvestsSub: "Buyers near you fit see am",
    produceTypes: "Food Types",
    customerOrders: "Buyer Orders",
    myFarmInventory: "My Farm Stock",
    noOrdersReceivedTitle: "No order don enter yet",
    noOrdersReceivedDesc: "When buyers near you put your food for basket and pay, the order go show here.",
    buyerLabel: "Buyer",
    verifiedCustomer: "Verified Buyer",
    totalOrderValue: "Total Order Money",
    deliveryAddressLabel: "Delivery Address",
    customerNoteLabel: "Buyer Note",
    orderedProduceLabel: "Food Wey Dem Order",
    callBuyer: "Call Buyer",
    acceptOrder: "Accept Order",
    decline: "Reject",
    markOutForDelivery: "Mark Say E Dey Road",
    confirmDeliveryComplete: "Confirm Delivery Done",
    deliveredClosed: "Delivered & Closed",
    availableStock: "Stock Wey Remain",
    manageProduce: "Manage food",
    manageProduceDesc: "Any change go show for market sharp-sharp.",
    produceNameLabel: "Food name",
    descriptionLabel: "Description",
    priceNairaLabel: "Price (₦)",
    unitLabel: "Unit",
    stockQtyLabel: "How many remain",
    seasonalPricingLegend: "Season price (if you want)",
    seasonalPricingHelp: "Use one season price style with start and end date, or leave am blank.",
    fixedSeasonalPrice: "Fixed season price (₦)",
    seasonalAdjustmentPct: "Season price change (%)",
    startsLabel: "Start date",
    endsLabel: "End date",
    listingStatusActive: "active",
    listingStatusSoldOut: "finish",
    listingStatusHidden: "hidden",

    backToDashboard: "Back to Dashboard",
    postFreshProduceTitle: "Post Fresh Farm Food",
    postFreshProduceDesc: "Snap photo, put your price, start to sell direct to buyers near you.",
    producePhotoLabel: "Food Photo",
    changePhoto: "Change Photo",
    snapOrSelectPhoto: "Snap or pick photo of your food",
    photoHint: "JPG, PNG, or WebP. E go compress sharp-sharp.",
    produceTitleLabel: "Food Name",
    produceTitlePlaceholder: "e.g. Sweet Roma Tomatoes (Firm & Ripe)",
    categoryLabel: "Category",
    priceFullLabel: "Price (₦ Naira)",
    sellingUnitLabel: "Selling Unit",
    qtyAvailableLabel: "How Many Remain",
    perCrate: "Per Crate",
    perBag: "Per Bag",
    perBunch: "Per Bunch",
    perKg: "Per Kilogram (kg)",
    perPiece: "Per Piece / Tuber",
    priceUpdateMethod: "How price go change",
    pricingMethodLabel: "Price method",
    pricingManual: "Normal price (no season change)",
    pricingFixed: "Season price wey farmer set",
    pricingPercentage: "Auto season percentage",
    pricingMarketDisabled: "Market price feed (never connect)",
    pricingHelp: "Season price go work only inside the date wey you pick.",
    seasonalPriceLabel: "Season price (₦)",
    priceAdjustmentLabel: "Price change (%)",
    farmLocationLabel: "Farm Location (for distance check)",
    detectingGps: "Finding your GPS...",
    farmLocationPlaceholder: "e.g. Epe Farm Settlement, Lagos",
    quickPick: "Quick pick",
    descriptionNotesLabel: "Description / Harvest Note",
    descriptionNotesPlaceholder: "Tell buyers about freshness, harvest day and farm origin...",
    publishingProduce: "E dey post your food...",
    publishProduce: "Post Food (Under 30s)",
    catVegetablesLabel: "Green Leaf & Veg",
    catPeppersLabel: "Pepper & Spice",
    catTubersLabel: "Yam & Cassava",
    catGrainsLabel: "Grains & Food Stuff",
    catFruitsLabel: "Fresh Fruit",
    catPoultryLabel: "Egg & Fowl",
    catOilsLabel: "Pure Palm Oil",
    catLivestockLabel: "Fish & Meat",

    discoveryLocation: "Search Location",
    discoveryLocationDesc: "Pick your area or farm place",
    useMyGps: "Use My Phone GPS",
    detectingGpsShort: "Finding GPS...",
    searchRadius: "Search Distance",
    searchAreaPlaceholder: "Find area or market...",
    gpsFailed: "We no fit get your GPS. Pick area below.",
    myGpsLocation: "My GPS Location",

    hyperlocalNetwork: "Local Farmers Network",
    welcomeToOja: "Welcome to Ọjà",
    authEmailDesc: "Put your email to get 6-digit code sharp-sharp. No password needed.",
    authPhoneDesc: "Put your phone number to get 6-digit verification code.",
    emailCodeTab: "Email Code",
    phoneNumberTab: "Phone Number",
    emailAddressLabel: "Email Address",
    emailOtpHint: "6-digit code go enter your email.",
    phoneNumberLabel: "Phone Number",
    phoneOtpHint: "Local number (080...) or international (+234...)",
    sendEmailCode: "Send Email Code",
    continueSmsCode: "Continue with SMS Code",
    sendingCode: "Sending code...",
    enterSixDigitCode: "Put 6-digit Code",
    sentTo: "We send am to",
    verifySignIn: "Confirm & Sign In",
    verifying: "Checking am...",
    changePhone: "Change phone number",
    changeEmail: "Change email",
    signOut: "Sign Out",
    roleLabel: "Role",
    registeredAreaLabel: "Area wey register",

    guideButton: "Guide",
    quickGuideLabel: "Ọjà quick guide",
    skipGuide: "Skip guide",
    closeGuide: "Close guide",
    guideSteps: [
      { title: "Welcome to Ọjà", body: "Ọjà connect buyers with farmers near dem wey dey sell fresh farm food. Dis guide show wetin each part dey do." },
      { title: "Find food near you", body: "Check harvests for home page. Search by name, pick category, or change your area and distance." },
      { title: "Check any food", body: "Open food card to see description, price, quantity, farm area, and farmer info. Add am to your basket." },
      { title: "Basket and checkout", body: "Your basket fit hold food from different farmers. Ọjà go split order for each farmer when you pay." },
      { title: "Track your orders", body: "Open My Orders to follow every order from pending until e reach your hand." },
      { title: "Farmer dashboard", body: "Farmers use dashboard to check orders and manage their food name, price, stock, and season price." },
      { title: "Post new harvest", body: "Click Post New Harvest to put photo, info, price, quantity, and farm location." },
    ],
  },
};

export function formatUnit(unit: string, t: Translations): string {
  switch (unit) {
    case "kg":
      return t.unitKg;
    case "bag":
      return t.unitBag;
    case "crate":
      return t.unitCrate;
    case "piece":
      return t.unitPiece;
    case "bunch":
      return t.unitBunch;
    default:
      return unit;
  }
}

export function formatOrderStatus(status: string, t: Translations): string {
  switch (status) {
    case "pending":
      return t.statusPending;
    case "accepted":
      return t.statusAccepted;
    case "out_for_delivery":
      return t.statusOutForDelivery;
    case "completed":
      return t.statusCompleted;
    case "declined":
      return t.statusDeclined;
    case "cancelled":
      return t.statusCancelled;
    default:
      return status.replace(/_/g, " ");
  }
}

export function formatListingStatus(status: string, t: Translations): string {
  switch (status) {
    case "active":
      return t.listingStatusActive;
    case "sold_out":
      return t.listingStatusSoldOut;
    case "hidden":
      return t.listingStatusHidden;
    default:
      return status.replace(/_/g, " ");
  }
}
