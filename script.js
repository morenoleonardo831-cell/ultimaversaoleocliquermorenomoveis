(() => {
  const AI_MODE_ENABLED = false;
  const ADMIN_LOGIN = "leo";
  const ADMIN_PASSWORD = "123";
  const state = {
    balance: 0,
    bank: {
      checking: 0,
      investment: 0,
      usd: 0,
      usdRate: 5,
    },
    perClick: 1,
    clickLevel: 0,
    clickCost: 50,
    totalTaxesPaid: 0,
    calendar: {
      dayTotal: 0,
      dayOfMonth: 1,
      monthIndex: 0,
      year: 1,
    },
    monthRevenue: 0,
    yearRevenue: 0,
    lastAnnualRevenue: 0,
    annualTaxRate: 0,
    annualTaxDue: 0,
    annualEvents: {
      lastTitle: "Sem evento",
      lastImpact: "Sem impacto este ano",
      history: [],
    },
    crypto: {
      btcBalance: 0,
      btcPriceUsd: 64800,
      slotCapacity: 5,
      maxSlots: 20,
      slotCost: 12000,
      slots: [],
    },
    businesses: {},
    competitor: {
      name: "Ares Capital IA",
      cash: 250000,
      monthlyInjection: 90000,
      log: [],
    },
    startupMarket: {
      assets: {},
    },
    achievements: {
      unlocked: {},
      baseIncomePower: 1,
    },
    investments: {
      companies: {},
      clubs: {},
      monthlyIncome: 0,
    },
    realEstate: {
      properties: {},
      crisisMonthsLeft: 0,
      monthlyRentalIncome: 0,
      lastMarketEvent: "Sem eventos recentes.",
      rareAuction: {
        active: false,
        propertyId: "",
        currentBid: 0,
        monthsLeft: 0,
      },
    },
    farms: {
      regions: {},
      monthlyIncome: 0,
      agroLevel: 0,
      lastEvent: "Clima estavel. Expansao sob controle.",
      climateMultiplier: 1,
    },
    vehicles: {
      ownedCars: [],
      ownedPlanes: [],
    },
    taxes: {
      incomeBrl: 0,
      ipvaBrl: 0,
      planeUsd: 0,
    },
    travel: {
      totalCarKm: 0,
      totalFlightHours: 0,
      logs: [],
      maintenanceBrlPaid: 0,
      maintenanceUsdPaid: 0,
      planeRegionFilter: "all",
    },
  };
  const SAVE_KEY = "the_last_chance_full_save_v1";
  const CLICK_COMBO_IDLE_MS = 1200;
  const CLICK_COMBO_STEP = 0.12;
  const CLICK_COMBO_MAX_STACKS = 30;
  let clickComboStacks = 0;
  let clickComboResetHandle = null;
  const defaultStateSnapshot = JSON.parse(JSON.stringify(state));

  const cryptoGpuCatalog = [
    {
      id: "gpu1660",
      name: "NVIDIA GTX 1660",
      cost: 4500,
      btcPerDay: 0.0000025,
    },
    {
      id: "gpu3060",
      name: "NVIDIA RTX 3060",
      cost: 12000,
      btcPerDay: 0.000006,
    },
    {
      id: "gpu4090",
      name: "NVIDIA RTX 4090",
      cost: 45000,
      btcPerDay: 0.00002,
    },
  ];

  const businessCatalog = {
    smallShop: {
      tier: "standard",
      cost: 15000,
      monthlyIncome: 110,
      upgradeBaseCost: 6000,
      upgradeGrowth: 1.55,
      upgradeMax: 18,
    },
    creativeStudio: {
      tier: "standard",
      cost: 60000,
      monthlyIncome: 260,
      upgradeBaseCost: 22000,
      upgradeGrowth: 1.58,
      upgradeMax: 18,
    },
    automationPlant: {
      tier: "standard",
      cost: 180000,
      monthlyIncome: 620,
      upgradeBaseCost: 70000,
      upgradeGrowth: 1.6,
      upgradeMax: 20,
    },
    financeHub: {
      tier: "standard",
      cost: 600000,
      monthlyIncome: 1700,
      upgradeBaseCost: 240000,
      upgradeGrowth: 1.62,
      upgradeMax: 20,
    },
    researchCampus: {
      tier: "standard",
      cost: 2000000,
      monthlyIncome: 4300,
      upgradeBaseCost: 850000,
      upgradeGrowth: 1.65,
      upgradeMax: 22,
    },
    techIncubator: {
      tier: "standard",
      cost: 5000000,
      monthlyIncome: 9000,
      upgradeBaseCost: 2200000,
      upgradeGrowth: 1.68,
      upgradeMax: 22,
    },
    spaceLogistics: {
      tier: "standard",
      cost: 15000000,
      monthlyIncome: 22000,
      upgradeBaseCost: 6800000,
      upgradeGrowth: 1.72,
      upgradeMax: 24,
    },
    bioPharma: {
      tier: "standard",
      cost: 40000000,
      monthlyIncome: 52000,
      upgradeBaseCost: 18000000,
      upgradeGrowth: 1.75,
      upgradeMax: 24,
    },
    quantumHoldings: {
      tier: "premium",
      cost: 150000000,
      monthlyIncome: 120000,
      upgradeBaseCost: 70000000,
      upgradeGrowth: 1.78,
      upgradeMax: 25,
    },
    interstellarBank: {
      tier: "premium",
      cost: 500000000,
      monthlyIncome: 320000,
      upgradeBaseCost: 240000000,
      upgradeGrowth: 1.8,
      upgradeMax: 26,
    },
    orbitalPorts: {
      tier: "premium",
      cost: 1500000000,
      monthlyIncome: 850000,
      upgradeBaseCost: 700000000,
      upgradeGrowth: 1.83,
      upgradeMax: 26,
    },
    biotechGiant: {
      tier: "premium",
      cost: 4000000000,
      monthlyIncome: 2000000,
      upgradeBaseCost: 1900000000,
      upgradeGrowth: 1.85,
      upgradeMax: 27,
    },
    energyNexus: {
      tier: "premium",
      cost: 10000000000,
      monthlyIncome: 5000000,
      upgradeBaseCost: 4800000000,
      upgradeGrowth: 1.88,
      upgradeMax: 28,
    },
    diamondAerospace: {
      tier: "premium",
      cost: 25000000000,
      monthlyIncome: 12000000,
      upgradeBaseCost: 12500000000,
      upgradeGrowth: 1.9,
      upgradeMax: 28,
    },
    oceanicInfra: {
      tier: "premium",
      cost: 60000000000,
      monthlyIncome: 28000000,
      upgradeBaseCost: 30000000000,
      upgradeGrowth: 1.95,
      upgradeMax: 30,
    },
  };

  const startupMarketCatalog = [
    { id: "byteBurguer", name: "Byte Burguer", basePrice: 1200, monthlyYield: 95 },
    { id: "agroLink", name: "AgroLink Mini", basePrice: 2400, monthlyYield: 185 },
    { id: "nanoAds", name: "Nano Ads Hub", basePrice: 3800, monthlyYield: 290 },
    { id: "quickMed", name: "QuickMed App", basePrice: 6400, monthlyYield: 470 },
  ];
  const investCompanyCatalog = [
    { id: "petrobras", name: "Petrobras", valuationBrl: 610000000000, annualYieldRate: 0.052 },
    { id: "vale", name: "Vale", valuationBrl: 295000000000, annualYieldRate: 0.047 },
    { id: "itau", name: "Itau Unibanco", valuationBrl: 315000000000, annualYieldRate: 0.041 },
    { id: "ambev", name: "Ambev", valuationBrl: 210000000000, annualYieldRate: 0.036 },
    { id: "weg", name: "WEG", valuationBrl: 190000000000, annualYieldRate: 0.032 },
  ];
  const investClubCatalog = [
    { id: "real-madrid", name: "Real Madrid", valuationBrl: 6100000000, annualYieldRate: 0.028 },
    { id: "manchester-united", name: "Manchester United", valuationBrl: 4200000000, annualYieldRate: 0.024 },
    { id: "barcelona", name: "Barcelona", valuationBrl: 5100000000, annualYieldRate: 0.026 },
    { id: "psg", name: "PSG", valuationBrl: 3800000000, annualYieldRate: 0.022 },
    { id: "flamengo", name: "Flamengo", valuationBrl: 4900000000, annualYieldRate: 0.029 },
    { id: "palmeiras", name: "Palmeiras", valuationBrl: 3300000000, annualYieldRate: 0.025 },
  ];
  const realEstateLocationConfig = {
    centro: { appreciationBias: 0.011, valueMultiplier: 1.15 },
    praia: { appreciationBias: 0.014, valueMultiplier: 1.24 },
    nobre: { appreciationBias: 0.013, valueMultiplier: 1.22 },
    suburbio: { appreciationBias: 0.008, valueMultiplier: 1.06 },
    industrial: { appreciationBias: 0.005, valueMultiplier: 0.97 },
  };
  const realEstateCatalog = [
    { id: "flat-centro", name: "Studio Centro", location: "centro", basePrice: 85000, rentRate: 0.0105, rarity: "comum" },
    { id: "ap-suburbio", name: "Apartamento Suburbio", location: "suburbio", basePrice: 140000, rentRate: 0.0098, rarity: "comum" },
    { id: "kitnet-centro", name: "Kitnet Centro Antigo", location: "centro", basePrice: 62000, rentRate: 0.0108, rarity: "comum" },
    { id: "casa-suburbio", name: "Casa Familiar Suburbio", location: "suburbio", basePrice: 210000, rentRate: 0.0099, rarity: "comum" },
    { id: "sala-comercial-centro", name: "Sala Comercial Centro", location: "centro", basePrice: 275000, rentRate: 0.0112, rarity: "raro" },
    { id: "apartamento-praia", name: "Apartamento Vista Praia", location: "praia", basePrice: 460000, rentRate: 0.0116, rarity: "raro" },
    { id: "loft-nobre", name: "Loft Bairro Nobre", location: "nobre", basePrice: 320000, rentRate: 0.0102, rarity: "raro" },
    { id: "cobertura-praia", name: "Cobertura na Praia", location: "praia", basePrice: 780000, rentRate: 0.0118, rarity: "raro" },
    { id: "mansao-nobre", name: "Mansao Bairro Nobre", location: "nobre", basePrice: 1450000, rentRate: 0.0126, rarity: "epico" },
    { id: "condominio-litoral", name: "Condominio Litoral Premium", location: "praia", basePrice: 980000, rentRate: 0.0121, rarity: "epico" },
    { id: "parque-logistico", name: "Parque Logistico Industrial", location: "industrial", basePrice: 1750000, rentRate: 0.0107, rarity: "epico" },
    { id: "galpao-industrial", name: "Galpao Industrial", location: "industrial", basePrice: 260000, rentRate: 0.0092, rarity: "comum" },
    { id: "torre-residencial-suburbio", name: "Torre Residencial Suburbio", location: "suburbio", basePrice: 2300000, rentRate: 0.0111, rarity: "epico" },
    { id: "hotel-boutique-centro", name: "Hotel Boutique Centro", location: "centro", basePrice: 3200000, rentRate: 0.0128, rarity: "lendario" },
  ];
  const rareAuctionCatalog = [
    { id: "ilha-privada", name: "Ilha Privada Esmeralda", location: "praia", basePrice: 4200000, rentRate: 0.0135, rarity: "lendario" },
    { id: "palacete-centro", name: "Palacete Historico Centro", location: "centro", basePrice: 3100000, rentRate: 0.0128, rarity: "lendario" },
    { id: "torre-nobre", name: "Torre Comercial Prime", location: "nobre", basePrice: 5800000, rentRate: 0.0142, rarity: "lendario" },
  ];
  const farmCatalog = [
    { id: "cerrado-soja", name: "Cerrado de Soja", region: "Centro-Oeste", basePricePerAlqueire: 89000, monthlyYieldRate: 0.0155, appreciationBias: 0.007 },
    { id: "interior-cana", name: "Vale da Cana", region: "Sudeste", basePricePerAlqueire: 74000, monthlyYieldRate: 0.0138, appreciationBias: 0.006 },
    { id: "sul-graos", name: "Campos de Graos", region: "Sul", basePricePerAlqueire: 98000, monthlyYieldRate: 0.0163, appreciationBias: 0.0075 },
    { id: "norte-cacau", name: "Polo de Cacau", region: "Norte", basePricePerAlqueire: 62000, monthlyYieldRate: 0.0127, appreciationBias: 0.0058 },
    { id: "bahia-frutas", name: "Corredor de Frutas", region: "Nordeste", basePricePerAlqueire: 68000, monthlyYieldRate: 0.0146, appreciationBias: 0.0062 },
  ];

  const carCatalog = [
    { id: "fiat-mobi-like", model: "Fiat Mobi Like 1.0", priceBrl: 79060, speedKmh: 95 },
    { id: "renault-kwid-zen", model: "Renault Kwid Zen 1.0", priceBrl: 62211, speedKmh: 90 },
    { id: "chevrolet-onix-lt", model: "Chevrolet Onix LT 1.0", priceBrl: 83540, speedKmh: 100 },
    { id: "chevrolet-onix-2026-mt", model: "Chevrolet Onix 2026 MT", priceBrl: 101790, speedKmh: 108 },
    { id: "chevrolet-onix-plus-2026", model: "Chevrolet Onix Plus 2026", priceBrl: 108990, speedKmh: 112 },
    { id: "chevrolet-tracker-2026", model: "Chevrolet Tracker 2026", priceBrl: 119900, speedKmh: 118 },
    { id: "chevrolet-montana-2026", model: "Chevrolet Montana 2026", priceBrl: 131490, speedKmh: 116 },
    { id: "chevrolet-spark-euv", model: "Chevrolet Spark EUV", priceBrl: 169990, speedKmh: 135 },
    { id: "byd-seal-ev", model: "BYD Seal EV", priceBrl: 299800, speedKmh: 180 },
    { id: "bmw-320i-gp", model: "BMW 320i GP", priceBrl: 354950, speedKmh: 170 },
    { id: "bmw-320i-m-sport", model: "BMW 320i M Sport", priceBrl: 389950, speedKmh: 178 },
    { id: "toyota-corolla-xei", model: "Toyota Corolla XEi 2.0", priceBrl: 162172, speedKmh: 115 },
    { id: "porsche-911-carrera", model: "Porsche 911 Carrera", priceBrl: 1055596, speedKmh: 140 },
  ];

  const planeCatalog = [
    { id: "cessna-172s", model: "Cessna 172S Skyhawk", priceUsd: 675000, cruiseKmh: 226, fuelType: "avgas", fuelBurnLph: 36 },
    { id: "cirrus-sr22t", model: "Cirrus SR22T G6", priceUsd: 754900, cruiseKmh: 340, fuelType: "avgas", fuelBurnLph: 65 },
    { id: "hondajet-elite-ii", model: "HondaJet Elite II", priceUsd: 7000000, cruiseKmh: 782, fuelType: "jetA1", fuelBurnLph: 540 },
    { id: "citation-xls-gen2", model: "Cessna Citation XLS Gen2", priceUsd: 15995000, cruiseKmh: 815, fuelType: "jetA1", fuelBurnLph: 720 },
    { id: "citation-longitude", model: "Cessna Citation Longitude", priceUsd: 28345000, cruiseKmh: 895, fuelType: "jetA1", fuelBurnLph: 980 },
    { id: "falcon-7x", model: "Dassault Falcon 7X", priceUsd: 53800000, cruiseKmh: 953, fuelType: "jetA1", fuelBurnLph: 1450 },
    { id: "phenom-100ev", model: "Embraer Phenom 100EV", priceUsd: 4250000, cruiseKmh: 750, fuelType: "jetA1", fuelBurnLph: 620 },
    { id: "gulfstream-g700", model: "Gulfstream G700", priceUsd: 96000000, cruiseKmh: 956, fuelType: "jetA1", fuelBurnLph: 1750 },
  ];

  const fuelPricesUsdPerLiter = {
    avgas: 2.4,
    jetA1: 1.35,
  };

  const carTravelDestinations = [
    { id: "car-dest-campinas", name: "Campinas", distanceKm: 100 },
    { id: "car-dest-rio", name: "Rio de Janeiro", distanceKm: 430 },
    { id: "car-dest-curitiba", name: "Curitiba", distanceKm: 410 },
    { id: "car-dest-bh", name: "Belo Horizonte", distanceKm: 590 },
  ];

  const planeTravelDestinations = [
    { id: "plane-dest-buenos-aires", name: "Buenos Aires", distanceKm: 1670, region: "americas" },
    { id: "plane-dest-miami", name: "Miami", distanceKm: 6570, region: "americas" },
    { id: "plane-dest-lisboa", name: "Lisboa", distanceKm: 7940, region: "europe" },
    { id: "plane-dest-dubai", name: "Dubai", distanceKm: 12210, region: "middle-east" },
    { id: "plane-dest-santiago", name: "Santiago", distanceKm: 2620, region: "americas" },
    { id: "plane-dest-lima", name: "Lima", distanceKm: 3460, region: "americas" },
    { id: "plane-dest-bogota", name: "Bogota", distanceKm: 4320, region: "americas" },
    { id: "plane-dest-cidade-do-mexico", name: "Cidade do Mexico", distanceKm: 7420, region: "americas" },
    { id: "plane-dest-nova-york", name: "Nova York", distanceKm: 7680, region: "americas" },
    { id: "plane-dest-los-angeles", name: "Los Angeles", distanceKm: 9900, region: "americas" },
    { id: "plane-dest-toronto", name: "Toronto", distanceKm: 8180, region: "americas" },
    { id: "plane-dest-londres", name: "Londres", distanceKm: 9480, region: "europe" },
    { id: "plane-dest-paris", name: "Paris", distanceKm: 9400, region: "europe" },
    { id: "plane-dest-madri", name: "Madri", distanceKm: 8360, region: "europe" },
    { id: "plane-dest-frankfurt", name: "Frankfurt", distanceKm: 9800, region: "europe" },
    { id: "plane-dest-roma", name: "Roma", distanceKm: 9620, region: "europe" },
    { id: "plane-dest-istambul", name: "Istambul", distanceKm: 10300, region: "middle-east" },
    { id: "plane-dest-cairo", name: "Cairo", distanceKm: 10220, region: "africa" },
    { id: "plane-dest-doha", name: "Doha", distanceKm: 11820, region: "middle-east" },
    { id: "plane-dest-riade", name: "Riade", distanceKm: 11680, region: "middle-east" },
    { id: "plane-dest-mumbai", name: "Mumbai", distanceKm: 13360, region: "asia" },
    { id: "plane-dest-delhi", name: "Delhi", distanceKm: 14060, region: "asia" },
    { id: "plane-dest-singapura", name: "Singapura", distanceKm: 15940, region: "asia" },
    { id: "plane-dest-bangkok", name: "Bangkok", distanceKm: 15910, region: "asia" },
    { id: "plane-dest-toquio", name: "Toquio", distanceKm: 18540, region: "asia" },
    { id: "plane-dest-seul", name: "Seul", distanceKm: 18210, region: "asia" },
    { id: "plane-dest-pequim", name: "Pequim", distanceKm: 17500, region: "asia" },
    { id: "plane-dest-hong-kong", name: "Hong Kong", distanceKm: 17770, region: "asia" },
    { id: "plane-dest-sydney", name: "Sydney", distanceKm: 13340, region: "oceania" },
    { id: "plane-dest-melbourne", name: "Melbourne", distanceKm: 13310, region: "oceania" },
    { id: "plane-dest-auckland", name: "Auckland", distanceKm: 12070, region: "oceania" },
    { id: "plane-dest-johanesburgo", name: "Johanesburgo", distanceKm: 7430, region: "africa" },
    { id: "plane-dest-cidade-do-cabo", name: "Cidade do Cabo", distanceKm: 6050, region: "africa" },
  ];

  const worldRichestTop15 = [
    { position: 1, name: "Elon Musk", usdBillion: 722 },
    { position: 2, name: "Larry Page", usdBillion: 272 },
    { position: 3, name: "Sergey Brin", usdBillion: 252 },
    { position: 4, name: "Jeff Bezos", usdBillion: 241 },
    { position: 5, name: "Mark Zuckerberg", usdBillion: 235.5 },
    { position: 6, name: "Larry Ellison", usdBillion: 249 },
    { position: 7, name: "Bernard Arnault", usdBillion: 188.5 },
    { position: 8, name: "Steve Ballmer", usdBillion: 151 },
    { position: 9, name: "Jensen Huang", usdBillion: 160 },
    { position: 10, name: "Warren Buffett", usdBillion: 147 },
    { position: 11, name: "Rob Walton", usdBillion: 136.5 },
    { position: 12, name: "Jim Walton", usdBillion: 135 },
    { position: 13, name: "Alice Walton", usdBillion: 126 },
    { position: 14, name: "Amancio Ortega", usdBillion: 145 },
    { position: 15, name: "Michael Dell", usdBillion: 134.5 },
  ];

  const monthNames = [
    "Janeiro", "Fevereiro", "Marco", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
  ];
  const achievementCatalog = [
    {
      id: "firstMillion",
      title: "Primeiro milhao",
      trophy: "Trofeu Prata",
      description: "Alcance patrimonio total de R$ 1.000.000.",
    },
    {
      id: "fiveBusinesses",
      title: "5 empresas compradas",
      trophy: "Trofeu Executivo",
      description: "Compre pelo menos 5 empresas.",
    },
    {
      id: "tenMillion",
      title: "10 milhoes acumulados",
      trophy: "Trofeu Ouro",
      description: "Alcance patrimonio total de R$ 10.000.000.",
    },
    {
      id: "incomeGrowth500",
      title: "Crescimento de 500% na renda",
      trophy: "Trofeu Escalada",
      description: "Aumente sua renda em 500% sobre a base inicial.",
    },
  ];
  const gameOriginCity = "Sao Paulo";

  const el = {
    tabButtons: document.querySelectorAll(".tab-button[data-tab]"),
    tabPanels: document.querySelectorAll(".tab-panel"),
    clickButton: document.getElementById("clickButton"),
    skipMonthButton: document.getElementById("skipMonthButton"),
    balanceAmount: document.getElementById("balanceAmount"),
    perClickLabel: document.getElementById("perClickLabel"),
    clickUpgradeBtn: document.getElementById("clickUpgradeBtn"),
    clickCost: document.getElementById("clickCost"),
    clickLevel: document.getElementById("clickLevel"),
    clickLimit: document.getElementById("clickLimit"),
    dayTotal: document.getElementById("dayTotal"),
    dayOfMonth: document.getElementById("dayOfMonth"),
    monthName: document.getElementById("monthName"),
    yearCount: document.getElementById("yearCount"),
    monthRevenue: document.getElementById("monthRevenue"),
    yearRevenue: document.getElementById("yearRevenue"),
    annualEventTitle: document.getElementById("annualEventTitle"),
    annualEventImpact: document.getElementById("annualEventImpact"),
    taxOverlay: document.getElementById("taxOverlay"),
    taxMessage: document.getElementById("taxMessage"),
    taxAnnual: document.getElementById("taxAnnual"),
    taxRate: document.getElementById("taxRate"),
    taxIncomeAmount: document.getElementById("taxIncomeAmount"),
    taxIpvaAmount: document.getElementById("taxIpvaAmount"),
    taxAmount: document.getElementById("taxAmount"),
    taxPlaneUsdAmount: document.getElementById("taxPlaneUsdAmount"),
    taxPayButton: document.getElementById("taxPayButton"),
    taxPayPlaneButton: document.getElementById("taxPayPlaneButton"),
    checkingBalance: document.getElementById("checkingBalance"),
    investmentBalance: document.getElementById("investmentBalance"),
    usdBalance: document.getElementById("usdBalance"),
    usdRate: document.getElementById("usdRate"),
    cryptoBtcBalance: document.getElementById("cryptoBtcBalance"),
    cryptoBtcPrice: document.getElementById("cryptoBtcPrice"),
    cryptoSellAmount: document.getElementById("cryptoSellAmount"),
    cryptoSellBtn: document.getElementById("cryptoSellBtn"),
    cryptoSellPreview: document.getElementById("cryptoSellPreview"),
    cryptoSlotUsed: document.getElementById("cryptoSlotUsed"),
    cryptoSlotCapacity: document.getElementById("cryptoSlotCapacity"),
    cryptoExpandSlot: document.getElementById("cryptoExpandSlot"),
    cryptoSlotCost: document.getElementById("cryptoSlotCost"),
    cryptoSlotGrid: document.getElementById("cryptoSlotGrid"),
    cryptoGpuList: document.getElementById("cryptoGpuList"),
    vehicleCarList: document.getElementById("vehicleCarList"),
    vehiclePlaneList: document.getElementById("vehiclePlaneList"),
    travelCarSelect: document.getElementById("travelCarSelect"),
    travelPlaneSelect: document.getElementById("travelPlaneSelect"),
    travelPlaneRegion: document.getElementById("travelPlaneRegion"),
    travelCarList: document.getElementById("travelCarList"),
    travelPlaneList: document.getElementById("travelPlaneList"),
    travelLogList: document.getElementById("travelLogList"),
    statsTotalWealth: document.getElementById("statsTotalWealth"),
    statsTotalTaxes: document.getElementById("statsTotalTaxes"),
    statsTotalBtc: document.getElementById("statsTotalBtc"),
    statsTotalUsd: document.getElementById("statsTotalUsd"),
    statsTotalBusinessMonthly: document.getElementById("statsTotalBusinessMonthly"),
    statsTotalCarKm: document.getElementById("statsTotalCarKm"),
    statsTotalFlightHours: document.getElementById("statsTotalFlightHours"),
    rankingPlayerWealth: document.getElementById("rankingPlayerWealth"),
    rankingGapWorld: document.getElementById("rankingGapWorld"),
    rankingUsdRate: document.getElementById("rankingUsdRate"),
    rankingWorldList: document.getElementById("rankingWorldList"),
    bodyLayer: document.getElementById("bodyLayer"),
    clothingLayer: document.getElementById("clothingLayer"),
    headLayer: document.getElementById("headLayer"),
    eyesLayer: document.getElementById("eyesLayer"),
    hairLayer: document.getElementById("hairLayer"),
    accessoryLayer: document.getElementById("accessoryLayer"),
    bodyOptions: document.getElementById("bodyOptions"),
    clothingOptions: document.getElementById("clothingOptions"),
    hairStyleOptions: document.getElementById("hairStyleOptions"),
    hairColorOptions: document.getElementById("hairColorOptions"),
    eyeStyleOptions: document.getElementById("eyeStyleOptions"),
    eyeColorOptions: document.getElementById("eyeColorOptions"),
    accessoryOptions: document.getElementById("accessoryOptions"),
    randomizeAvatar: document.getElementById("randomizeAvatar"),
    saveAvatar: document.getElementById("saveAvatar"),
    backToGame: document.getElementById("backToGame"),
    characterStatus: document.getElementById("characterStatus"),
    competitorCash: document.getElementById("competitorCash"),
    competitorPortfolio: document.getElementById("competitorPortfolio"),
    competitorLog: document.getElementById("competitorLog"),
    startupMarketList: document.getElementById("startupMarketList"),
    achievementsList: document.getElementById("achievementsList"),
    realEstateList: document.getElementById("realEstateList"),
    realEstateCrisisStatus: document.getElementById("realEstateCrisisStatus"),
    realEstateRentalIncome: document.getElementById("realEstateRentalIncome"),
    realEstateMarketValue: document.getElementById("realEstateMarketValue"),
    realEstateEvent: document.getElementById("realEstateEvent"),
    rareAuctionCard: document.getElementById("rareAuctionCard"),
    farmList: document.getElementById("farmList"),
    farmTotalArea: document.getElementById("farmTotalArea"),
    farmLandValue: document.getElementById("farmLandValue"),
    farmMonthlyIncome: document.getElementById("farmMonthlyIncome"),
    farmUpgradeLevel: document.getElementById("farmUpgradeLevel"),
    farmUpgradeCost: document.getElementById("farmUpgradeCost"),
    farmEmpireTier: document.getElementById("farmEmpireTier"),
    farmEvent: document.getElementById("farmEvent"),
    farmUpgradeBtn: document.getElementById("farmUpgradeBtn"),
    investCompanyList: document.getElementById("investCompanyList"),
    investClubList: document.getElementById("investClubList"),
    investmentsMonthlyIncome: document.getElementById("investmentsMonthlyIncome"),
    investmentsMonthlyIncomeClubs: document.getElementById("investmentsMonthlyIncomeClubs"),
    flightOverlay: document.getElementById("flightOverlay"),
    flightStage: document.querySelector(".flight-stage"),
    flightPlane: document.getElementById("flightPlane"),
    flightSpeedLines: document.getElementById("flightSpeedLines"),
    flightMessage: document.getElementById("flightMessage"),
    flightMeta: document.getElementById("flightMeta"),
    flightProgressBar: document.getElementById("flightProgressBar"),
    adminLoginInput: document.getElementById("adminLoginInput"),
    adminPasswordInput: document.getElementById("adminPasswordInput"),
    adminLoginButton: document.getElementById("adminLoginButton"),
    adminMoneyInput: document.getElementById("adminMoneyInput"),
    adminAddMoneyButton: document.getElementById("adminAddMoneyButton"),
    adminStatusText: document.getElementById("adminStatusText"),
  };

  let adminSessionAuthenticated = false;
  let clickAudioContext = null;
  let clickAudioEnabled = true;

  const annualEventCatalog = [
    { id: "tax-relief", title: "Incentivo fiscal", type: "tax_relief" },
    { id: "reg-pressure", title: "Aperto regulatório", type: "tax_pressure" },
    { id: "credit-crunch", title: "Crise de crédito", type: "credit_crunch" },
    { id: "consumer-boom", title: "Boom de consumo", type: "consumption_boom" },
    { id: "export-tailwind", title: "Janela de exportação", type: "export_tailwind" },
  ];

  const avatarChoices = {
    bodyColor: ["#f7d7b5", "#e8b98f", "#c98a5f", "#8d5524"],
    clothingColor: ["#2563eb", "#16a34a", "#ef4444", "#7c3aed", "#ea580c"],
    hairStyle: ["curto", "moicano", "cacheado"],
    hairColor: ["#111827", "#92400e", "#f59e0b", "#dc2626"],
    eyeStyle: ["padrão", "alegre", "focado"],
    eyeColor: ["#0f172a", "#1d4ed8", "#166534", "#7c2d12"],
    accessory: ["nenhum", "oculos", "bigode", "brinco"],
  };

  const avatarState = {
    bodyColor: avatarChoices.bodyColor[0],
    clothingColor: avatarChoices.clothingColor[0],
    hairStyle: avatarChoices.hairStyle[0],
    hairColor: avatarChoices.hairColor[0],
    eyeStyle: avatarChoices.eyeStyle[0],
    eyeColor: avatarChoices.eyeColor[0],
    accessory: avatarChoices.accessory[0],
  };

  function brl(value) {
    return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  function percent(value) {
    return (value * 100).toFixed(1).replace(".", ",") + "%";
  }

  function usd(value) {
    return "$ " + value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function btc(value) {
    return value.toFixed(6) + " BTC";
  }

  function hours(value) {
    return value.toFixed(2) + " h";
  }

  const AirplaneTakeoffAnimation = {
    running: false,
    async play(params) {
      if (!el.flightOverlay || !el.flightPlane || !el.flightStage) return;
      const destino = params && params.destino ? params.destino : "destino";
      const tipoAviao = params && params.tipoAviao ? params.tipoAviao : "Avião";
      const distanceKm = params && typeof params.distanceKm === "number" ? params.distanceKm : 0;
      const preferredDuration = params && typeof params.durationMs === "number" ? params.durationMs : 2800;
      const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const durationMs = reduceMotion ? Math.max(1200, Math.round(preferredDuration * 0.55)) : preferredDuration;

      this.running = true;
      el.flightOverlay.classList.add("active");
      el.flightOverlay.setAttribute("aria-hidden", "false");
      if (el.flightMessage) el.flightMessage.textContent = "Decolando...";
      if (el.flightMeta) {
        el.flightMeta.textContent = tipoAviao + (distanceKm > 0 ? " • " + Math.round(distanceKm).toLocaleString("pt-BR") + " km" : "");
      }
      if (el.flightProgressBar) el.flightProgressBar.style.width = "0%";
      if (el.flightStage) el.flightStage.style.setProperty("--takeoff-duration", durationMs + "ms");
      el.flightPlane.classList.remove("animate");
      if (el.flightSpeedLines) el.flightSpeedLines.classList.remove("active");
      void el.flightPlane.offsetWidth;
      el.flightPlane.classList.add("animate");
      if (el.flightSpeedLines) el.flightSpeedLines.classList.add("active");

      const startAt = performance.now();
      const updateProgress = () => {
        const elapsed = performance.now() - startAt;
        const progress = Math.max(0, Math.min(1, elapsed / durationMs));
        if (el.flightProgressBar) el.flightProgressBar.style.width = (progress * 100).toFixed(0) + "%";
        if (progress < 1 && this.running) requestAnimationFrame(updateProgress);
      };
      requestAnimationFrame(updateProgress);

      await new Promise((resolve) => setTimeout(resolve, durationMs));
      if (el.flightMessage) el.flightMessage.textContent = "Em voo para " + destino;
      if (el.flightMeta) el.flightMeta.textContent = "Voo confirmado";
      await new Promise((resolve) => setTimeout(resolve, 700));

      this.running = false;
      el.flightPlane.classList.remove("animate");
      if (el.flightSpeedLines) el.flightSpeedLines.classList.remove("active");
      if (el.flightProgressBar) el.flightProgressBar.style.width = "0%";
      el.flightOverlay.classList.remove("active");
      el.flightOverlay.setAttribute("aria-hidden", "true");
    },
  };

  function setPlaneTravelButtonsDisabled(disabled) {
    document.querySelectorAll(".travel-plane-btn").forEach((button) => {
      button.disabled = Boolean(disabled);
    });
  }

  function updateAdminUI() {
    if (el.adminAddMoneyButton) el.adminAddMoneyButton.disabled = !adminSessionAuthenticated;
    if (el.adminStatusText) {
      el.adminStatusText.textContent = adminSessionAuthenticated
        ? "Acesso admin liberado."
        : "Acesso bloqueado.";
    }
  }

  function appendAnnualEventHistory(title, impact) {
    const entry = "Ano " + state.calendar.year + ": " + title + " - " + impact;
    state.annualEvents.history.unshift(entry);
    state.annualEvents.history = state.annualEvents.history.slice(0, 10);
  }

  function applyAnnualEvent() {
    const event = annualEventCatalog[Math.floor(Math.random() * annualEventCatalog.length)];
    if (!event) return;

    let impactText = "Sem impacto financeiro.";

    if (event.type === "tax_relief") {
      const relief = Math.round(Math.min(state.lastAnnualRevenue * 0.015, 180000));
      state.annualTaxDue = Math.max(0, state.annualTaxDue - relief);
      impactText = "Alívio tributário de " + brl(relief) + " no fechamento anual.";
    } else if (event.type === "tax_pressure") {
      const extraTax = Math.round(Math.min(state.lastAnnualRevenue * 0.012, 220000));
      state.annualTaxDue += extraTax;
      impactText = "Pressão regulatória: +" + brl(extraTax) + " de imposto anual.";
    } else if (event.type === "credit_crunch") {
      const cut = Math.round(state.bank.investment * 0.035);
      state.bank.investment = Math.max(0, state.bank.investment - cut);
      impactText = "Crise de crédito reduziu investimentos em " + brl(cut) + ".";
    } else if (event.type === "consumption_boom") {
      const bonus = Math.round(Math.min(Math.max(8000, state.monthRevenue * 0.35), 120000));
      state.bank.checking += bonus;
      impactText = "Boom de consumo gerou bônus extraordinário de " + brl(bonus) + ".";
    } else if (event.type === "export_tailwind") {
      const usdBonus = Number((Math.min(75000, Math.max(1200, state.bank.usd * 0.06 + 1800))).toFixed(2));
      state.bank.usd = Number((state.bank.usd + usdBonus).toFixed(2));
      impactText = "Janela de exportação: +" + usd(usdBonus) + " na conta global.";
    }

    state.annualEvents.lastTitle = event.title;
    state.annualEvents.lastImpact = impactText;
    appendAnnualEventHistory(event.title, impactText);
  }

  function playClickSound() {
    if (!clickAudioEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!clickAudioContext) clickAudioContext = new AudioCtx();
      const ctx = clickAudioContext;
      if (ctx.state === "suspended") ctx.resume();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(740, now);
      osc.frequency.exponentialRampToValueAtTime(1180, now + 0.06);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.06, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    } catch (error) {
      clickAudioEnabled = false;
    }
  }

  function spawnClickFloatText(anchorEl, text) {
    if (!anchorEl) return;
    const rect = anchorEl.getBoundingClientRect();
    const tag = document.createElement("span");
    tag.className = "click-float-text";
    tag.textContent = text;
    tag.style.left = Math.round(rect.left + (rect.width / 2)) + "px";
    tag.style.top = Math.round(rect.top + (rect.height / 2) - 8) + "px";
    document.body.appendChild(tag);
    setTimeout(() => tag.remove(), 820);
  }

  function getClickComboMultiplier() {
    return 1 + (Math.min(clickComboStacks, CLICK_COMBO_MAX_STACKS) * CLICK_COMBO_STEP);
  }

  function getCurrentClickPayout() {
    return Math.max(1, Math.round(state.perClick * getClickComboMultiplier()));
  }

  function clearClickCombo() {
    clickComboStacks = 0;
    if (clickComboResetHandle) {
      clearTimeout(clickComboResetHandle);
      clickComboResetHandle = null;
    }
  }

  function scheduleClickComboReset() {
    if (clickComboResetHandle) clearTimeout(clickComboResetHandle);
    clickComboResetHandle = setTimeout(() => {
      if (clickComboStacks <= 0) return;
      clickComboStacks = 0;
      clickComboResetHandle = null;
      updateUI();
    }, CLICK_COMBO_IDLE_MS);
  }

  function playClickAnimation(payout) {
    if (!el.clickButton) return;
    el.clickButton.classList.remove("click-anim");
    void el.clickButton.offsetWidth;
    el.clickButton.classList.add("click-anim");
    setTimeout(() => {
      if (el.clickButton) el.clickButton.classList.remove("click-anim");
    }, 180);
    spawnClickFloatText(el.clickButton, "+" + payout);
  }

  function calculateCarMaintenanceCost(roundTripKm, car) {
    const perKm = 0.22 + (car.priceBrl * 0.0000012);
    return roundTripKm * perKm;
  }

  function calculatePlaneMaintenanceUsd(flightHours, plane) {
    const perHour = 280 + (plane.priceUsd * 0.00002);
    return flightHours * perHour;
  }

  function getFuelPriceUsdPerLiter(fuelType) {
    return fuelPricesUsdPerLiter[fuelType] || 1.35;
  }

  function calculatePlaneFuelCostUsd(flightHours, plane) {
    const fuelPrice = getFuelPriceUsdPerLiter(plane.fuelType);
    return flightHours * plane.fuelBurnLph * fuelPrice;
  }

  function loadGameState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== "object") return;

      state.balance = Number(saved.balance ?? defaultStateSnapshot.balance);
      state.bank = { ...defaultStateSnapshot.bank, ...(saved.bank || {}) };
      state.perClick = Number(saved.perClick ?? defaultStateSnapshot.perClick);
      state.clickLevel = Number(saved.clickLevel ?? defaultStateSnapshot.clickLevel);
      state.clickCost = Number(saved.clickCost ?? defaultStateSnapshot.clickCost);
      state.totalTaxesPaid = Number(saved.totalTaxesPaid ?? defaultStateSnapshot.totalTaxesPaid);
      state.calendar = { ...defaultStateSnapshot.calendar, ...(saved.calendar || {}) };
      state.monthRevenue = Number(saved.monthRevenue ?? defaultStateSnapshot.monthRevenue);
      state.yearRevenue = Number(saved.yearRevenue ?? defaultStateSnapshot.yearRevenue);
      state.lastAnnualRevenue = Number(saved.lastAnnualRevenue ?? defaultStateSnapshot.lastAnnualRevenue);
      state.annualTaxRate = Number(saved.annualTaxRate ?? defaultStateSnapshot.annualTaxRate);
      state.annualTaxDue = Number(saved.annualTaxDue ?? defaultStateSnapshot.annualTaxDue);
      state.annualEvents = { ...defaultStateSnapshot.annualEvents, ...(saved.annualEvents || {}) };
      state.crypto = { ...defaultStateSnapshot.crypto, ...(saved.crypto || {}) };
      state.businesses = saved.businesses && typeof saved.businesses === "object" ? saved.businesses : {};
      state.competitor = { ...defaultStateSnapshot.competitor, ...(saved.competitor || {}) };
      state.startupMarket = { ...defaultStateSnapshot.startupMarket, ...(saved.startupMarket || {}) };
      state.achievements = { ...defaultStateSnapshot.achievements, ...(saved.achievements || {}) };
      state.investments = { ...defaultStateSnapshot.investments, ...(saved.investments || {}) };
      state.realEstate = { ...defaultStateSnapshot.realEstate, ...(saved.realEstate || {}) };
      state.farms = { ...defaultStateSnapshot.farms, ...(saved.farms || {}) };
      state.vehicles = { ...defaultStateSnapshot.vehicles, ...(saved.vehicles || {}) };
      state.taxes = { ...defaultStateSnapshot.taxes, ...(saved.taxes || {}) };
      state.travel = { ...defaultStateSnapshot.travel, ...(saved.travel || {}) };

      if (!Array.isArray(state.crypto.slots)) {
        state.crypto.slots = Array(state.crypto.maxSlots).fill(null);
      }
      if (!Array.isArray(state.vehicles.ownedCars)) state.vehicles.ownedCars = [];
      if (!Array.isArray(state.vehicles.ownedPlanes)) state.vehicles.ownedPlanes = [];
      if (!Array.isArray(state.travel.logs)) state.travel.logs = [];
      if (!Array.isArray(state.competitor.log)) state.competitor.log = [];
      if (!Array.isArray(state.annualEvents.history)) state.annualEvents.history = [];
      if (!state.startupMarket.assets || typeof state.startupMarket.assets !== "object") {
        state.startupMarket.assets = {};
      }
      if (!state.achievements.unlocked || typeof state.achievements.unlocked !== "object") {
        state.achievements.unlocked = {};
      }
      if (!state.investments.companies || typeof state.investments.companies !== "object") {
        state.investments.companies = {};
      }
      if (!state.investments.clubs || typeof state.investments.clubs !== "object") {
        state.investments.clubs = {};
      }
      if (typeof state.investments.monthlyIncome !== "number") state.investments.monthlyIncome = 0;
      if (!state.realEstate.properties || typeof state.realEstate.properties !== "object") {
        state.realEstate.properties = {};
      }
      if (!state.farms.regions || typeof state.farms.regions !== "object") {
        state.farms.regions = {};
      }
      if (typeof state.farms.monthlyIncome !== "number") state.farms.monthlyIncome = 0;
      if (typeof state.farms.agroLevel !== "number") state.farms.agroLevel = 0;
      if (typeof state.farms.lastEvent !== "string") state.farms.lastEvent = "Clima estavel. Expansao sob controle.";
      if (typeof state.farms.climateMultiplier !== "number" || state.farms.climateMultiplier <= 0) {
        state.farms.climateMultiplier = 1;
      }
      if (typeof state.achievements.baseIncomePower !== "number" || state.achievements.baseIncomePower <= 0) {
        state.achievements.baseIncomePower = 1;
      }
      if (typeof state.travel.planeRegionFilter !== "string") state.travel.planeRegionFilter = "all";
      if (el.travelPlaneRegion) el.travelPlaneRegion.value = state.travel.planeRegionFilter;
    } catch (error) {
      localStorage.removeItem(SAVE_KEY);
    }
  }

  function saveGameState() {
    try {
      const payload = {
        balance: state.balance,
        bank: state.bank,
        perClick: state.perClick,
        clickLevel: state.clickLevel,
        clickCost: state.clickCost,
        totalTaxesPaid: state.totalTaxesPaid,
        calendar: state.calendar,
        monthRevenue: state.monthRevenue,
        yearRevenue: state.yearRevenue,
        lastAnnualRevenue: state.lastAnnualRevenue,
        annualTaxRate: state.annualTaxRate,
        annualTaxDue: state.annualTaxDue,
        annualEvents: state.annualEvents,
        crypto: state.crypto,
        businesses: state.businesses,
        competitor: state.competitor,
        startupMarket: state.startupMarket,
        achievements: state.achievements,
        investments: state.investments,
        realEstate: state.realEstate,
        farms: state.farms,
        vehicles: state.vehicles,
        taxes: state.taxes,
        travel: state.travel,
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    } catch (error) {
      // Ignore quota/security errors to avoid breaking gameplay.
    }
  }

  function getTotalWealthBrl() {
    const usdInBrl = state.bank.usd * state.bank.usdRate;
    const btcInUsd = state.crypto.btcBalance * state.crypto.btcPriceUsd;
    const btcInBrl = btcInUsd * state.bank.usdRate;
    const realEstateValue = getOwnedRealEstateValue();
    return state.bank.checking + state.bank.investment + usdInBrl + btcInBrl + realEstateValue;
  }

  function getOwnedBusinessesCount() {
    ensureBusinessState();
    return Object.keys(businessCatalog).reduce((total, businessId) => {
      const businessState = state.businesses[businessId];
      return total + (businessState && businessState.owned ? 1 : 0);
    }, 0);
  }

  function getCurrentIncomePower() {
    ensureBusinessState();
    const businessesIncome = Object.keys(businessCatalog).reduce((sum, businessId) => {
      const businessState = state.businesses[businessId];
      if (!businessState || !businessState.owned) return sum;
      return sum + getBusinessMonthlyIncome(businessId);
    }, 0);
    return state.perClick + businessesIncome;
  }

  function getTotalMonthlyBusinessIncome() {
    ensureBusinessState();
    ensureRealEstateState();

    const companiesIncome = Object.keys(businessCatalog).reduce((sum, businessId) => {
      const businessState = state.businesses[businessId];
      if (!businessState || !businessState.owned) return sum;
      return sum + Math.round(getBusinessMonthlyIncome(businessId));
    }, 0);

    const realEstateIncome = Object.keys(state.realEstate.properties).reduce((sum, propertyId) => {
      const propertyState = state.realEstate.properties[propertyId];
      const config = getRealEstateConfig(propertyId);
      if (!propertyState || !config || !propertyState.owned) return sum;
      return sum + Math.round(propertyState.currentValue * config.rentRate);
    }, 0);

    return companiesIncome + realEstateIncome;
  }

  function unlockAchievement(achievementId) {
    if (state.achievements.unlocked[achievementId]) return false;
    state.achievements.unlocked[achievementId] = true;
    return true;
  }

  function evaluateAchievements() {
    const totalWealth = getTotalWealthBrl();
    const ownedBusinesses = getOwnedBusinessesCount();
    const incomePower = getCurrentIncomePower();

    if (incomePower > 0 && state.achievements.baseIncomePower <= 0) {
      state.achievements.baseIncomePower = incomePower;
    }

    if (totalWealth >= 1000000) unlockAchievement("firstMillion");
    if (ownedBusinesses >= 5) unlockAchievement("fiveBusinesses");
    if (totalWealth >= 10000000) unlockAchievement("tenMillion");
    if (incomePower >= state.achievements.baseIncomePower * 6) unlockAchievement("incomeGrowth500");
  }

  function renderAchievements() {
    if (!el.achievementsList) return;
    el.achievementsList.innerHTML = "";

    achievementCatalog.forEach((achievement) => {
      const unlocked = Boolean(state.achievements.unlocked[achievement.id]);
      const card = document.createElement("article");
      card.className = "stats-card achievement-card " + (unlocked ? "unlocked" : "locked");
      card.innerHTML =
        "<span>" + achievement.title + "</span>" +
        "<strong>" + (unlocked ? achievement.trophy : "Trofeu bloqueado") + "</strong>" +
        "<p class='stats-note'>" + achievement.description + "</p>";
      el.achievementsList.appendChild(card);
    });
  }

  function renderRanking() {
    if (!el.rankingWorldList) return;

    const usdRate = state.bank.usdRate;
    const playerWealthBrl = getTotalWealthBrl();
    const thresholdUsd = worldRichestTop15[worldRichestTop15.length - 1].usdBillion * 1e9;
    const thresholdBrl = thresholdUsd * usdRate;
    const gapWorld = Math.max(0, thresholdBrl - playerWealthBrl);

    if (el.rankingPlayerWealth) el.rankingPlayerWealth.textContent = brl(playerWealthBrl);
    if (el.rankingGapWorld) el.rankingGapWorld.textContent = brl(gapWorld);
    if (el.rankingUsdRate) el.rankingUsdRate.textContent = brl(usdRate);

    el.rankingWorldList.innerHTML = "";
    worldRichestTop15.forEach((item) => {
      const wealthUsd = item.usdBillion * 1e9;
      const wealthBrl = wealthUsd * usdRate;
      const li = document.createElement("li");
      li.className = "ranking-item";
      li.innerHTML =
        "<strong>" + item.position + ". " + item.name + "</strong>" +
        "<p>" + brl(wealthBrl) + " (aprox.)</p>";
      el.rankingWorldList.appendChild(li);
    });
  }

  function updateCalendar() {
    if (el.dayTotal) el.dayTotal.textContent = String(state.calendar.dayTotal);
    if (el.dayOfMonth) el.dayOfMonth.textContent = String(state.calendar.dayOfMonth);
    if (el.monthName) el.monthName.textContent = monthNames[state.calendar.monthIndex];
    if (el.yearCount) el.yearCount.textContent = String(state.calendar.year);
  }

  function calculateAnnualTax(annualRevenue) {
    let rate = 0;
    if (annualRevenue <= 60000) rate = 0;
    else if (annualRevenue <= 300000) rate = 0.075;
    else if (annualRevenue <= 1000000) rate = 0.15;
    else if (annualRevenue <= 5000000) rate = 0.225;
    else rate = 0.275;

    const total = annualRevenue * rate;
    return {
      rate,
      total,
    };
  }

  function calculateAnnualIpva() {
    return state.vehicles.ownedCars.reduce((sum, carId) => {
      const car = carCatalog.find((item) => item.id === carId);
      if (!car) return sum;
      return sum + (car.priceBrl * 0.04);
    }, 0);
  }

  function calculateAnnualPlaneTaxUsd() {
    return state.vehicles.ownedPlanes.reduce((sum, planeId) => {
      const plane = planeCatalog.find((item) => item.id === planeId);
      if (!plane) return sum;
      return sum + (plane.priceUsd * 0.15);
    }, 0);
  }

  function applyMonthlyInvestmentYield() {
    if (state.bank.investment <= 0) return;
    state.bank.investment = Number((state.bank.investment * 1.01).toFixed(2));
  }

  function ensureBusinessState() {
    Object.keys(businessCatalog).forEach((businessId) => {
      if (!state.businesses[businessId]) {
        state.businesses[businessId] = {
          owned: false,
          upgradeLevel: 0,
          playerShare: 0,
          aiShare: 0,
          controller: "none",
          marketValue: businessCatalog[businessId].cost,
        };
      }

      const businessState = state.businesses[businessId];
      if (typeof businessState.playerShare !== "number") {
        businessState.playerShare = businessState.owned ? 100 : 0;
      }
      if (typeof businessState.aiShare !== "number") businessState.aiShare = 0;
      if (typeof businessState.controller !== "string") {
        if (businessState.playerShare > businessState.aiShare) businessState.controller = "player";
        else if (businessState.aiShare > 0) businessState.controller = "ai";
        else businessState.controller = "none";
      }
      if (typeof businessState.marketValue !== "number" || businessState.marketValue <= 0) {
        businessState.marketValue = businessCatalog[businessId].cost;
      }
      if (!AI_MODE_ENABLED) {
        businessState.aiShare = 0;
        businessState.controller = businessState.owned || businessState.playerShare > 0 ? "player" : "none";
        businessState.playerShare = businessState.controller === "player" ? 100 : 0;
      }
      normalizeBusinessShares(businessId);
    });
  }

  function ensureStartupMarketState() {
    if (!AI_MODE_ENABLED) return;
    if (!state.startupMarket.assets || typeof state.startupMarket.assets !== "object") {
      state.startupMarket.assets = {};
    }
    startupMarketCatalog.forEach((asset) => {
      if (!state.startupMarket.assets[asset.id]) {
        state.startupMarket.assets[asset.id] = {
          owner: "none",
          currentBid: asset.basePrice,
          playerLevel: 0,
          aiLevel: 0,
        };
      }
      const marketState = state.startupMarket.assets[asset.id];
      if (typeof marketState.owner !== "string") marketState.owner = "none";
      if (typeof marketState.currentBid !== "number" || marketState.currentBid <= 0) {
        marketState.currentBid = asset.basePrice;
      }
      if (typeof marketState.playerLevel !== "number") marketState.playerLevel = 0;
      if (typeof marketState.aiLevel !== "number") marketState.aiLevel = 0;
    });
  }

  function addCompetitorLog(message) {
    if (!AI_MODE_ENABLED) return;
    if (!message) return;
    state.competitor.log.unshift(message);
    state.competitor.log = state.competitor.log.slice(0, 8);
  }

  function normalizeBusinessShares(businessId) {
    const businessState = state.businesses[businessId];
    if (!businessState) return;

    if (!AI_MODE_ENABLED) {
      businessState.aiShare = 0;
      businessState.playerShare = businessState.owned || businessState.playerShare > 0 ? 100 : 0;
      businessState.owned = businessState.playerShare >= 100;
      businessState.controller = businessState.owned ? "player" : "none";
      return;
    }

    let playerShare = Math.max(0, Math.min(100, Math.round(businessState.playerShare || 0)));
    let aiShare = Math.max(0, Math.min(100, Math.round(businessState.aiShare || 0)));

    if (playerShare > 0 || aiShare > 0) {
      const total = playerShare + aiShare;
      if (total !== 100) {
        aiShare = Math.max(0, Math.min(100, 100 - playerShare));
      }
    }

    businessState.playerShare = playerShare;
    businessState.aiShare = aiShare;
    businessState.owned = playerShare >= 100;

    if (playerShare === 0 && aiShare === 0) businessState.controller = "none";
    else if (playerShare >= aiShare) businessState.controller = "player";
    else businessState.controller = "ai";
  }

  function getMarketValue(businessId) {
    const config = businessCatalog[businessId];
    const businessState = state.businesses[businessId];
    if (!config || !businessState) return 0;
    const derived = Math.round(config.cost * (1 + (businessState.upgradeLevel * 0.08)));
    businessState.marketValue = Math.max(config.cost, derived, businessState.marketValue || config.cost);
    return businessState.marketValue;
  }

  function getSharePurchaseCost(businessId, sharePercent, premiumMultiplier) {
    const businessState = state.businesses[businessId];
    if (!businessState || sharePercent <= 0) return 0;
    const marketValue = getMarketValue(businessId);
    const upgradePremium = 1 + (businessState.upgradeLevel * 0.03);
    return Math.ceil(marketValue * (sharePercent / 100) * upgradePremium * premiumMultiplier);
  }

  function transferSharesFromAiToPlayer(businessId, sharePercent, premiumMultiplier) {
    if (!AI_MODE_ENABLED) return false;
    const businessState = state.businesses[businessId];
    if (!businessState || sharePercent <= 0 || businessState.aiShare <= 0) return false;
    const buyPercent = Math.min(sharePercent, businessState.aiShare);
    const cost = getSharePurchaseCost(businessId, buyPercent, premiumMultiplier);
    if (state.bank.checking < cost) return false;

    state.bank.checking -= cost;
    state.competitor.cash += cost;
    businessState.playerShare += buyPercent;
    businessState.aiShare -= buyPercent;
    normalizeBusinessShares(businessId);
    addCompetitorLog("Você comprou " + buyPercent + "% de " + businessId + " por " + brl(cost) + ".");
    return true;
  }

  function runCompetitorTurn() {
    if (!AI_MODE_ENABLED) return;
    ensureBusinessState();

    state.competitor.cash += state.competitor.monthlyInjection;

    Object.keys(businessCatalog).forEach((businessId) => {
      const businessState = state.businesses[businessId];
      if (!businessState) return;

      const aiIncome = Math.round(getBusinessMonthlyIncome(businessId) * (businessState.aiShare / 100));
      if (aiIncome > 0) state.competitor.cash += aiIncome;

      if (businessState.aiShare > 0 && businessState.controller === "ai") {
        const upgradeCost = getBusinessUpgradeCost(businessId);
        const config = businessCatalog[businessId];
        const canUpgrade = businessState.upgradeLevel < config.upgradeMax && state.competitor.cash >= upgradeCost;
        if (canUpgrade && Math.random() < 0.35) {
          state.competitor.cash -= upgradeCost;
          businessState.upgradeLevel += 1;
          addCompetitorLog(state.competitor.name + " reinvestiu em " + businessId + " (" + brl(upgradeCost) + ").");
        }
      }
    });

    const neutralTargets = Object.keys(businessCatalog).filter((businessId) => {
      const businessState = state.businesses[businessId];
      if (!businessState) return false;
      return businessState.playerShare === 0 && businessState.aiShare === 0;
    });

    const affordableTargets = neutralTargets.filter((businessId) => state.competitor.cash >= getMarketValue(businessId));
    if (affordableTargets.length > 0 && Math.random() < 0.72) {
      const targetId = affordableTargets[Math.floor(Math.random() * affordableTargets.length)];
      const purchaseCost = Math.ceil(getMarketValue(targetId) * (0.95 + (Math.random() * 0.12)));
      if (state.competitor.cash >= purchaseCost) {
        state.competitor.cash -= purchaseCost;
        state.businesses[targetId].aiShare = 100;
        state.businesses[targetId].playerShare = 0;
        normalizeBusinessShares(targetId);
        addCompetitorLog(state.competitor.name + " comprou " + targetId + " por " + brl(purchaseCost) + ".");
      }
    }
  }

  function applyMonthlyStartupIncome() {
    if (!AI_MODE_ENABLED) return;
    ensureStartupMarketState();
    startupMarketCatalog.forEach((asset) => {
      const marketState = state.startupMarket.assets[asset.id];
      if (!marketState) return;

      if (marketState.owner === "player") {
        const payout = Math.round(asset.monthlyYield * (1 + (marketState.playerLevel * 0.14)));
        state.bank.checking += payout;
        state.monthRevenue += payout;
        state.yearRevenue += payout;
      } else if (marketState.owner === "ai") {
        const aiPayout = Math.round(asset.monthlyYield * (1 + (marketState.aiLevel * 0.14)));
        state.competitor.cash += aiPayout;
      }
    });
  }

  function runStartupMarketTurn() {
    if (!AI_MODE_ENABLED) return;
    ensureStartupMarketState();

    startupMarketCatalog.forEach((asset) => {
      const marketState = state.startupMarket.assets[asset.id];
      if (!marketState) return;

      if (marketState.owner === "none") {
        const aiWillBuy = state.competitor.cash >= marketState.currentBid && Math.random() < 0.45;
        if (aiWillBuy) {
          state.competitor.cash -= marketState.currentBid;
          marketState.owner = "ai";
          marketState.aiLevel = 0;
          marketState.playerLevel = 0;
          addCompetitorLog(state.competitor.name + " entrou em " + asset.name + " por " + brl(marketState.currentBid) + ".");
          marketState.currentBid = Math.ceil(marketState.currentBid * 1.12);
        }
        return;
      }

      if (marketState.owner === "player") {
        const takeoverCost = Math.ceil(marketState.currentBid * 1.18);
        const aiCanTake = state.competitor.cash >= takeoverCost && Math.random() < 0.25;
        if (aiCanTake) {
          state.competitor.cash -= takeoverCost;
          state.bank.checking += takeoverCost;
          marketState.owner = "ai";
          marketState.aiLevel = Math.max(marketState.aiLevel, marketState.playerLevel);
          marketState.playerLevel = 0;
          addCompetitorLog(state.competitor.name + " cobriu seu lance em " + asset.name + " (" + brl(takeoverCost) + ").");
          marketState.currentBid = Math.ceil(takeoverCost * 1.12);
        }
        return;
      }

      if (marketState.owner === "ai") {
        const aiUpgradeCost = Math.ceil(asset.basePrice * (1 + (marketState.aiLevel * 0.7)));
        const canUpgrade = state.competitor.cash >= aiUpgradeCost && Math.random() < 0.3;
        if (canUpgrade) {
          state.competitor.cash -= aiUpgradeCost;
          marketState.aiLevel += 1;
        }
      }
    });
  }

  function getBusinessUpgradeCost(businessId) {
    const config = businessCatalog[businessId];
    const businessState = state.businesses[businessId];
    return Math.ceil(config.upgradeBaseCost * Math.pow(config.upgradeGrowth, businessState.upgradeLevel));
  }

  function getBusinessMonthlyIncome(businessId) {
    const config = businessCatalog[businessId];
    const businessState = state.businesses[businessId];
    const multiplier = 1 + (businessState.upgradeLevel * 0.06);
    return config.monthlyIncome * multiplier;
  }

  function applyMonthlyBusinessIncome() {
    ensureBusinessState();
    let payout = 0;

    Object.keys(businessCatalog).forEach((businessId) => {
      const businessState = state.businesses[businessId];
      const companyIncome = Math.round(getBusinessMonthlyIncome(businessId));
      const playerSlice = Math.round(companyIncome * (businessState.playerShare / 100));
      payout += playerSlice;
    });

    if (payout <= 0) return;
    const rounded = Math.round(payout);
    state.bank.checking += rounded;
    state.monthRevenue += rounded;
    state.yearRevenue += rounded;
  }

  function ensureInvestmentsState() {
    if (!state.investments.companies || typeof state.investments.companies !== "object") {
      state.investments.companies = {};
    }
    if (!state.investments.clubs || typeof state.investments.clubs !== "object") {
      state.investments.clubs = {};
    }
    investCompanyCatalog.forEach((asset) => {
      if (typeof state.investments.companies[asset.id] !== "number") state.investments.companies[asset.id] = 0;
      state.investments.companies[asset.id] = Math.max(0, Math.min(100, state.investments.companies[asset.id]));
    });
    investClubCatalog.forEach((asset) => {
      if (typeof state.investments.clubs[asset.id] !== "number") state.investments.clubs[asset.id] = 0;
      state.investments.clubs[asset.id] = Math.max(0, Math.min(100, state.investments.clubs[asset.id]));
    });
    if (typeof state.investments.monthlyIncome !== "number") state.investments.monthlyIncome = 0;
  }

  function getInvestmentShareCost(asset, sharePercent) {
    return Math.round(asset.valuationBrl * (sharePercent / 100));
  }

  function getInvestmentAssetMonthlyIncome(asset, sharePercent) {
    const investedValue = asset.valuationBrl * (sharePercent / 100);
    return investedValue * (asset.annualYieldRate / 12);
  }

  function getTotalInvestmentsMonthlyIncome() {
    ensureInvestmentsState();
    let monthly = 0;
    investCompanyCatalog.forEach((asset) => {
      monthly += getInvestmentAssetMonthlyIncome(asset, state.investments.companies[asset.id] || 0);
    });
    investClubCatalog.forEach((asset) => {
      monthly += getInvestmentAssetMonthlyIncome(asset, state.investments.clubs[asset.id] || 0);
    });
    return Math.round(monthly);
  }

  function applyMonthlyInvestmentsIncome() {
    ensureInvestmentsState();
    const monthly = getTotalInvestmentsMonthlyIncome();
    state.investments.monthlyIncome = monthly;
    if (monthly <= 0) return;
    state.bank.checking += monthly;
    state.monthRevenue += monthly;
    state.yearRevenue += monthly;
  }

  function renderInvestments() {
    ensureInvestmentsState();
    const totalMonthly = getTotalInvestmentsMonthlyIncome();
    if (el.investmentsMonthlyIncome) el.investmentsMonthlyIncome.textContent = brl(totalMonthly);
    if (el.investmentsMonthlyIncomeClubs) el.investmentsMonthlyIncomeClubs.textContent = brl(totalMonthly);

    if (el.investCompanyList) {
      el.investCompanyList.innerHTML = "";
      investCompanyCatalog.forEach((asset) => {
        const ownedShare = state.investments.companies[asset.id] || 0;
        const monthlyIncome = Math.round(getInvestmentAssetMonthlyIncome(asset, ownedShare));
        const cost1 = getInvestmentShareCost(asset, 1);
        const cost5 = getInvestmentShareCost(asset, 5);
        const canBuy1 = ownedShare <= 99 && state.bank.checking >= cost1;
        const canBuy5 = ownedShare <= 95 && state.bank.checking >= cost5;

        const card = document.createElement("article");
        card.className = "business-card";
        card.innerHTML =
          "<p class='business-title'>" + asset.name + "</p>" +
          "<p class='business-detail'>Valuation aprox.: <strong>" + brl(asset.valuationBrl) + "</strong></p>" +
          "<p class='business-detail'>Sua participacao: <strong>" + ownedShare.toFixed(0) + "%</strong></p>" +
          "<p class='business-detail'>Rendimento mensal: <strong>" + brl(monthlyIncome) + "</strong></p>" +
          "<div class='upgrade-row'>" +
          "<button class='upgrade-action invest-buy-company' data-asset-id='" + asset.id + "' data-share='1' " + (canBuy1 ? "" : "disabled") + ">Comprar 1% (" + brl(cost1) + ")</button>" +
          "<button class='upgrade-action invest-buy-company' data-asset-id='" + asset.id + "' data-share='5' " + (canBuy5 ? "" : "disabled") + ">Comprar 5% (" + brl(cost5) + ")</button>" +
          "</div>";
        el.investCompanyList.appendChild(card);
      });
    }

    if (el.investClubList) {
      el.investClubList.innerHTML = "";
      investClubCatalog.forEach((asset) => {
        const ownedShare = state.investments.clubs[asset.id] || 0;
        const monthlyIncome = Math.round(getInvestmentAssetMonthlyIncome(asset, ownedShare));
        const cost1 = getInvestmentShareCost(asset, 1);
        const cost5 = getInvestmentShareCost(asset, 5);
        const canBuy1 = ownedShare <= 99 && state.bank.checking >= cost1;
        const canBuy5 = ownedShare <= 95 && state.bank.checking >= cost5;

        const card = document.createElement("article");
        card.className = "business-card";
        card.innerHTML =
          "<p class='business-title'>" + asset.name + "</p>" +
          "<p class='business-detail'>Valuation aprox.: <strong>" + brl(asset.valuationBrl) + "</strong></p>" +
          "<p class='business-detail'>Sua participacao: <strong>" + ownedShare.toFixed(0) + "%</strong></p>" +
          "<p class='business-detail'>Rendimento mensal: <strong>" + brl(monthlyIncome) + "</strong></p>" +
          "<div class='upgrade-row'>" +
          "<button class='upgrade-action invest-buy-club' data-asset-id='" + asset.id + "' data-share='1' " + (canBuy1 ? "" : "disabled") + ">Comprar 1% (" + brl(cost1) + ")</button>" +
          "<button class='upgrade-action invest-buy-club' data-asset-id='" + asset.id + "' data-share='5' " + (canBuy5 ? "" : "disabled") + ">Comprar 5% (" + brl(cost5) + ")</button>" +
          "</div>";
        el.investClubList.appendChild(card);
      });
    }
  }

  function setupInvestments() {
    ensureInvestmentsState();
    renderInvestments();

    document.querySelectorAll("[data-invest-subtab]").forEach((button) => {
      button.addEventListener("click", () => {
        const target = button.getAttribute("data-invest-subtab");
        document.querySelectorAll("[data-invest-subtab]").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll("[data-invest-panel]").forEach((panel) => panel.classList.remove("active"));
        button.classList.add("active");
        const panel = document.querySelector('[data-invest-panel="' + target + '"]');
        if (panel) panel.classList.add("active");
      });
    });

    if (el.investCompanyList) {
      el.investCompanyList.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        if (!target.classList.contains("invest-buy-company")) return;
        const assetId = target.getAttribute("data-asset-id");
        const share = Number(target.getAttribute("data-share") || 0);
        const asset = investCompanyCatalog.find((item) => item.id === assetId);
        if (!asset || share <= 0) return;

        const currentShare = state.investments.companies[asset.id] || 0;
        if (currentShare + share > 100) return;
        const cost = getInvestmentShareCost(asset, share);
        if (state.bank.checking < cost) return;

        state.bank.checking -= cost;
        state.investments.companies[asset.id] = currentShare + share;
        updateUI();
      });
    }

    if (el.investClubList) {
      el.investClubList.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        if (!target.classList.contains("invest-buy-club")) return;
        const assetId = target.getAttribute("data-asset-id");
        const share = Number(target.getAttribute("data-share") || 0);
        const asset = investClubCatalog.find((item) => item.id === assetId);
        if (!asset || share <= 0) return;

        const currentShare = state.investments.clubs[asset.id] || 0;
        if (currentShare + share > 100) return;
        const cost = getInvestmentShareCost(asset, share);
        if (state.bank.checking < cost) return;

        state.bank.checking -= cost;
        state.investments.clubs[asset.id] = currentShare + share;
        updateUI();
      });
    }
  }

  function ensureFarmState() {
    if (!state.farms.regions || typeof state.farms.regions !== "object") {
      state.farms.regions = {};
    }
    farmCatalog.forEach((farm) => {
      if (!state.farms.regions[farm.id]) {
        state.farms.regions[farm.id] = {
          alqueires: 0,
          currentPricePerAlqueire: farm.basePricePerAlqueire,
        };
      }
      const farmState = state.farms.regions[farm.id];
      if (typeof farmState.alqueires !== "number" || farmState.alqueires < 0) {
        farmState.alqueires = 0;
      }
      if (typeof farmState.currentPricePerAlqueire !== "number" || farmState.currentPricePerAlqueire <= 0) {
        farmState.currentPricePerAlqueire = farm.basePricePerAlqueire;
      }
    });
    if (typeof state.farms.monthlyIncome !== "number") state.farms.monthlyIncome = 0;
    if (typeof state.farms.agroLevel !== "number" || state.farms.agroLevel < 0) state.farms.agroLevel = 0;
    if (typeof state.farms.lastEvent !== "string") state.farms.lastEvent = "Clima estavel. Expansao sob controle.";
    if (typeof state.farms.climateMultiplier !== "number" || state.farms.climateMultiplier <= 0) state.farms.climateMultiplier = 1;
  }

  function getFarmUpgradeCost() {
    return Math.ceil(180000 * Math.pow(1.72, state.farms.agroLevel));
  }

  function getFarmTotalArea() {
    ensureFarmState();
    return farmCatalog.reduce((sum, farm) => {
      const farmState = state.farms.regions[farm.id];
      return sum + (farmState ? farmState.alqueires : 0);
    }, 0);
  }

  function getFarmTotalLandValue() {
    ensureFarmState();
    return farmCatalog.reduce((sum, farm) => {
      const farmState = state.farms.regions[farm.id];
      if (!farmState) return sum;
      return sum + (farmState.alqueires * farmState.currentPricePerAlqueire);
    }, 0);
  }

  function getFarmRegionMonthlyIncome(farm) {
    const farmState = state.farms.regions[farm.id];
    if (!farmState || farmState.alqueires <= 0) return 0;
    const techMultiplier = 1 + (state.farms.agroLevel * 0.18);
    return Math.round(farmState.alqueires * farmState.currentPricePerAlqueire * farm.monthlyYieldRate * techMultiplier * state.farms.climateMultiplier);
  }

  function getFarmEmpireTier(totalArea) {
    if (totalArea >= 700) return "Lenda do Agro";
    if (totalArea >= 350) return "Magnata Rural";
    if (totalArea >= 180) return "Barao da Safra";
    if (totalArea >= 80) return "Grupo Agro";
    if (totalArea >= 30) return "Produtor Regional";
    if (totalArea >= 10) return "Fazendeiro em Alta";
    return "Semente";
  }

  function processMonthlyFarmMarket() {
    ensureFarmState();
    const luck = Math.random();
    if (luck < 0.12) {
      state.farms.climateMultiplier = 0.78;
      state.farms.lastEvent = "Seca severa: a produtividade caiu neste mes.";
    } else if (luck < 0.25) {
      state.farms.climateMultiplier = 1.28;
      state.farms.lastEvent = "Super safra: clima perfeito e produtividade recorde.";
    } else if (luck < 0.37) {
      state.farms.climateMultiplier = 1.14;
      state.farms.lastEvent = "Boom de commodities: precos mais fortes para o agro.";
    } else {
      state.farms.climateMultiplier = 1;
      state.farms.lastEvent = "Clima estavel. Expansao sob controle.";
    }

    farmCatalog.forEach((farm) => {
      const farmState = state.farms.regions[farm.id];
      if (!farmState) return;
      const swing = (Math.random() - 0.5) * 0.06;
      const variation = farm.appreciationBias + swing;
      const nextPrice = Math.round(farmState.currentPricePerAlqueire * (1 + variation));
      const floor = Math.round(farm.basePricePerAlqueire * 0.62);
      farmState.currentPricePerAlqueire = Math.max(floor, nextPrice);
    });
  }

  function applyMonthlyFarmIncome() {
    ensureFarmState();
    let payout = 0;
    farmCatalog.forEach((farm) => {
      payout += getFarmRegionMonthlyIncome(farm);
    });
    state.farms.monthlyIncome = payout;
    if (payout <= 0) return;
    state.bank.checking += payout;
    state.monthRevenue += payout;
    state.yearRevenue += payout;
  }

  function renderFarms() {
    ensureFarmState();
    if (!el.farmList) return;

    const totalArea = getFarmTotalArea();
    const totalLandValue = getFarmTotalLandValue();
    const upgradeCost = getFarmUpgradeCost();

    if (el.farmTotalArea) el.farmTotalArea.textContent = totalArea.toFixed(0) + " alqueires";
    if (el.farmLandValue) el.farmLandValue.textContent = brl(Math.round(totalLandValue));
    if (el.farmMonthlyIncome) el.farmMonthlyIncome.textContent = brl(state.farms.monthlyIncome);
    if (el.farmUpgradeLevel) el.farmUpgradeLevel.textContent = String(state.farms.agroLevel);
    if (el.farmUpgradeCost) el.farmUpgradeCost.textContent = brl(upgradeCost);
    if (el.farmEmpireTier) el.farmEmpireTier.textContent = getFarmEmpireTier(totalArea);
    if (el.farmEvent) el.farmEvent.textContent = state.farms.lastEvent;
    if (el.farmUpgradeBtn) {
      el.farmUpgradeBtn.disabled = state.farms.agroLevel >= 25 || state.bank.checking < upgradeCost;
    }

    el.farmList.innerHTML = "";
    farmCatalog.forEach((farm) => {
      const farmState = state.farms.regions[farm.id];
      if (!farmState) return;
      const pricePerAlqueire = Math.round(farmState.currentPricePerAlqueire);
      const ownedArea = farmState.alqueires;
      const regionLandValue = Math.round(ownedArea * pricePerAlqueire);
      const regionIncome = getFarmRegionMonthlyIncome(farm);
      const buy1Cost = pricePerAlqueire;
      const buy5Cost = pricePerAlqueire * 5;
      const buy10Cost = pricePerAlqueire * 10;
      const canBuy1 = state.bank.checking >= buy1Cost;
      const canBuy5 = state.bank.checking >= buy5Cost;
      const canBuy10 = state.bank.checking >= buy10Cost;

      const card = document.createElement("article");
      card.className = "business-card farm-card";
      card.innerHTML =
        "<p class='business-title'>" + farm.name + "</p>" +
        "<p class='business-detail'>Regiao: <strong>" + farm.region + "</strong></p>" +
        "<p class='business-detail'>Preco por alqueire: <strong>" + brl(pricePerAlqueire) + "</strong></p>" +
        "<p class='business-detail'>Area adquirida: <strong>" + ownedArea.toFixed(0) + " alqueires</strong></p>" +
        "<p class='business-detail'>Valor da area: <strong>" + brl(regionLandValue) + "</strong></p>" +
        "<p class='business-detail'>Renda mensal da area: <strong>" + brl(regionIncome) + "</strong></p>" +
        "<div class='upgrade-row'>" +
        "<button class='upgrade-action farm-buy' data-farm-id='" + farm.id + "' data-amount='1' " + (canBuy1 ? "" : "disabled") + ">Comprar 1 (" + brl(buy1Cost) + ")</button>" +
        "<button class='upgrade-action farm-buy' data-farm-id='" + farm.id + "' data-amount='5' " + (canBuy5 ? "" : "disabled") + ">Comprar 5 (" + brl(buy5Cost) + ")</button>" +
        "<button class='upgrade-action farm-buy' data-farm-id='" + farm.id + "' data-amount='10' " + (canBuy10 ? "" : "disabled") + ">Comprar 10 (" + brl(buy10Cost) + ")</button>" +
        "</div>";
      el.farmList.appendChild(card);
    });
  }

  function setupFarms() {
    ensureFarmState();
    renderFarms();

    if (el.farmUpgradeBtn) {
      el.farmUpgradeBtn.addEventListener("click", () => {
        if (state.farms.agroLevel >= 25) return;
        const cost = getFarmUpgradeCost();
        if (state.bank.checking < cost) return;
        state.bank.checking -= cost;
        state.farms.agroLevel += 1;
        updateUI();
      });
    }

    if (el.farmList) {
      el.farmList.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        if (!target.classList.contains("farm-buy")) return;

        const farmId = target.getAttribute("data-farm-id");
        const amount = Number(target.getAttribute("data-amount") || 0);
        if (!farmId || amount <= 0) return;
        const farm = farmCatalog.find((item) => item.id === farmId);
        const farmState = farmId ? state.farms.regions[farmId] : null;
        if (!farm || !farmState) return;

        const cost = Math.round(farmState.currentPricePerAlqueire * amount);
        if (state.bank.checking < cost) return;
        state.bank.checking -= cost;
        farmState.alqueires += amount;
        updateUI();
      });
    }
  }

  function getRealEstateConfig(propertyId) {
    return realEstateCatalog.find((item) => item.id === propertyId)
      || rareAuctionCatalog.find((item) => item.id === propertyId)
      || null;
  }

  function ensureRealEstateState() {
    if (!state.realEstate.properties || typeof state.realEstate.properties !== "object") {
      state.realEstate.properties = {};
    }

    const catalog = realEstateCatalog.concat(rareAuctionCatalog);
    catalog.forEach((property) => {
      if (!state.realEstate.properties[property.id]) {
        const locationInfo = realEstateLocationConfig[property.location];
        const startValue = Math.round(property.basePrice * locationInfo.valueMultiplier);
        state.realEstate.properties[property.id] = {
          owned: false,
          purchasePrice: 0,
          currentValue: startValue,
        };
      }
      const propertyState = state.realEstate.properties[property.id];
      if (typeof propertyState.currentValue !== "number" || propertyState.currentValue <= 0) {
        const locationInfo = realEstateLocationConfig[property.location];
        propertyState.currentValue = Math.round(property.basePrice * locationInfo.valueMultiplier);
      }
      if (typeof propertyState.owned !== "boolean") propertyState.owned = false;
      if (typeof propertyState.purchasePrice !== "number") propertyState.purchasePrice = 0;
    });

    if (!state.realEstate.rareAuction || typeof state.realEstate.rareAuction !== "object") {
      state.realEstate.rareAuction = { active: false, propertyId: "", currentBid: 0, monthsLeft: 0 };
    }
    if (typeof state.realEstate.crisisMonthsLeft !== "number") state.realEstate.crisisMonthsLeft = 0;
    if (typeof state.realEstate.monthlyRentalIncome !== "number") state.realEstate.monthlyRentalIncome = 0;
    if (typeof state.realEstate.lastMarketEvent !== "string") state.realEstate.lastMarketEvent = "Sem eventos recentes.";
  }

  function getOwnedRealEstateValue() {
    ensureRealEstateState();
    return Object.keys(state.realEstate.properties).reduce((sum, propertyId) => {
      const propertyState = state.realEstate.properties[propertyId];
      if (!propertyState || !propertyState.owned) return sum;
      return sum + propertyState.currentValue;
    }, 0);
  }

  function applyMonthlyRealEstateIncome() {
    ensureRealEstateState();
    let payout = 0;
    Object.keys(state.realEstate.properties).forEach((propertyId) => {
      const propertyState = state.realEstate.properties[propertyId];
      const config = getRealEstateConfig(propertyId);
      if (!propertyState || !config || !propertyState.owned) return;
      payout += Math.round(propertyState.currentValue * config.rentRate);
    });
    state.realEstate.monthlyRentalIncome = payout;
    if (payout <= 0) return;
    state.bank.checking += payout;
    state.monthRevenue += payout;
    state.yearRevenue += payout;
  }

  function openRareAuction() {
    const available = rareAuctionCatalog.filter((property) => {
      const propertyState = state.realEstate.properties[property.id];
      return propertyState && !propertyState.owned;
    });
    if (!available.length) return;
    const selected = available[Math.floor(Math.random() * available.length)];
    const locationInfo = realEstateLocationConfig[selected.location];
    state.realEstate.rareAuction = {
      active: true,
      propertyId: selected.id,
      currentBid: Math.round(selected.basePrice * locationInfo.valueMultiplier * 0.92),
      monthsLeft: 2,
    };
    state.realEstate.lastMarketEvent = "Leilao raro aberto: " + selected.name + ".";
  }

  function processMonthlyRealEstateMarket() {
    ensureRealEstateState();
    const isInCrisis = state.realEstate.crisisMonthsLeft > 0;

    if (isInCrisis) {
      state.realEstate.crisisMonthsLeft -= 1;
      state.realEstate.lastMarketEvent = "Crise imobiliaria em andamento: precos pressionados.";
    } else if (Math.random() < 0.1) {
      state.realEstate.crisisMonthsLeft = 3;
      state.realEstate.lastMarketEvent = "Crise imobiliaria iniciada por choque de credito.";
    } else {
      state.realEstate.lastMarketEvent = "Mercado imobiliario estavel.";
    }

    Object.keys(state.realEstate.properties).forEach((propertyId) => {
      const propertyState = state.realEstate.properties[propertyId];
      const config = getRealEstateConfig(propertyId);
      if (!propertyState || !config) return;

      const locationInfo = realEstateLocationConfig[config.location];
      const locationBias = locationInfo.appreciationBias;
      const randomSwing = (Math.random() - 0.5) * 0.05;
      const crisisImpact = state.realEstate.crisisMonthsLeft > 0 ? -0.09 - (Math.random() * 0.04) : 0;
      const variation = locationBias + randomSwing + crisisImpact;
      const nextValue = Math.round(propertyState.currentValue * (1 + variation));
      const floor = Math.round(config.basePrice * 0.55);
      propertyState.currentValue = Math.max(floor, nextValue);
    });

    if (state.realEstate.rareAuction.active) {
      state.realEstate.rareAuction.monthsLeft -= 1;
      if (state.realEstate.rareAuction.monthsLeft <= 0) {
        state.realEstate.rareAuction.active = false;
        state.realEstate.rareAuction.propertyId = "";
        state.realEstate.rareAuction.currentBid = 0;
        state.realEstate.rareAuction.monthsLeft = 0;
        state.realEstate.lastMarketEvent = "Leilao raro encerrado sem comprador.";
      }
    } else if (Math.random() < 0.2) {
      openRareAuction();
    }
  }

  function getUsedCryptoSlots() {
    return state.crypto.slots.filter((slot) => slot !== null).length;
  }

  function getFirstEmptyCryptoSlotIndex() {
    for (let i = 0; i < state.crypto.slotCapacity; i += 1) {
      if (!state.crypto.slots[i]) return i;
    }
    return -1;
  }

  function getTotalMiningPerDay() {
    return state.crypto.slots.reduce((sum, slotId) => {
      if (!slotId) return sum;
      const gpu = cryptoGpuCatalog.find((item) => item.id === slotId);
      return sum + (gpu ? gpu.btcPerDay : 0);
    }, 0);
  }

  function updateBtcPriceDaily() {
    const variation = (Math.random() - 0.5) * 0.025;
    const nextPrice = state.crypto.btcPriceUsd * (1 + variation);
    state.crypto.btcPriceUsd = Math.max(15000, Math.min(180000, nextPrice));
  }

  function mineDailyBtc() {
    const mined = getTotalMiningPerDay();
    if (mined <= 0) return;
    state.crypto.btcBalance = Number((state.crypto.btcBalance + mined).toFixed(8));
  }

  function refreshCryptoSellPreview() {
    if (!el.cryptoSellPreview || !el.cryptoSellAmount) return;
    const amount = Number(el.cryptoSellAmount.value || 0);
    if (Number.isNaN(amount) || amount <= 0) {
      el.cryptoSellPreview.textContent = "Valor estimado em USD: $ 0.00";
      return;
    }
    const estimated = amount * state.crypto.btcPriceUsd;
    el.cryptoSellPreview.textContent = "Valor estimado em USD: " + usd(estimated);
  }

  function renderCryptoSlots() {
    if (!el.cryptoSlotGrid) return;
    el.cryptoSlotGrid.innerHTML = "";

    for (let i = 0; i < state.crypto.slotCapacity; i += 1) {
      const slotId = state.crypto.slots[i] || null;
      const gpu = slotId ? cryptoGpuCatalog.find((item) => item.id === slotId) : null;
      const card = document.createElement("article");
      card.className = "crypto-card";
      card.innerHTML = gpu
        ? "<strong>Slot " + (i + 1) + "</strong><p>" + gpu.name + "</p><p>Mineração/dia: " + gpu.btcPerDay.toFixed(8) + " BTC</p>"
        : "<strong>Slot " + (i + 1) + "</strong><p>Vazio</p><p>Compre uma GPU para minerar.</p>";
      el.cryptoSlotGrid.appendChild(card);
    }
  }

  function renderCryptoShop() {
    if (!el.cryptoGpuList) return;
    el.cryptoGpuList.innerHTML = "";
    cryptoGpuCatalog.forEach((gpu) => {
      const card = document.createElement("article");
      card.className = "crypto-card";
      card.innerHTML =
        "<strong>" + gpu.name + "</strong>" +
        "<p>Custo: " + brl(gpu.cost) + "</p>" +
        "<p>Mineração: " + gpu.btcPerDay.toFixed(8) + " BTC/dia</p>" +
        "<button class='buy-gpu-btn' data-gpu-id='" + gpu.id + "'>Comprar e instalar</button>";
      el.cryptoGpuList.appendChild(card);
    });
  }

  function refreshCryptoButtonsState() {
    const hasFreeSlot = getFirstEmptyCryptoSlotIndex() !== -1;
    document.querySelectorAll(".buy-gpu-btn").forEach((button) => {
      const gpu = cryptoGpuCatalog.find((item) => item.id === button.dataset.gpuId);
      if (!gpu) return;
      button.disabled = !hasFreeSlot || state.bank.checking < gpu.cost;
    });

    if (el.cryptoExpandSlot) {
      const canExpand = state.crypto.slotCapacity < state.crypto.maxSlots && state.bank.checking >= state.crypto.slotCost;
      el.cryptoExpandSlot.disabled = !canExpand;
    }
  }

  function advanceGameDay() {
    state.calendar.dayTotal += 1;
    state.calendar.dayOfMonth += 1;
    updateBtcPriceDaily();
    mineDailyBtc();

    if (state.calendar.dayOfMonth > 30) {
      state.monthRevenue = 0;
      applyMonthlyInvestmentYield();
      applyMonthlyInvestmentsIncome();
      applyMonthlyBusinessIncome();
      processMonthlyFarmMarket();
      applyMonthlyFarmIncome();
      applyMonthlyRealEstateIncome();
      processMonthlyRealEstateMarket();
      if (AI_MODE_ENABLED) {
        applyMonthlyStartupIncome();
        runCompetitorTurn();
        runStartupMarketTurn();
      }
      state.calendar.dayOfMonth = 1;
      state.calendar.monthIndex += 1;
    }

    if (state.calendar.monthIndex > 11) {
      state.calendar.monthIndex = 0;
      state.calendar.year += 1;
      assessAnnualTax();
    }

    updateCalendar();
    updateUI();
  }

  function assessAnnualTax() {
    state.lastAnnualRevenue = state.yearRevenue;
    const tax = calculateAnnualTax(state.lastAnnualRevenue);
    state.annualTaxRate = tax.rate;
    state.taxes.incomeBrl = tax.total;
    state.taxes.ipvaBrl = calculateAnnualIpva();
    state.taxes.planeUsd = calculateAnnualPlaneTaxUsd();
    state.annualTaxDue = state.taxes.incomeBrl + state.taxes.ipvaBrl;
    applyAnnualEvent();
    state.yearRevenue = 0;

    if (el.taxAnnual) el.taxAnnual.textContent = brl(state.lastAnnualRevenue);
    if (el.taxRate) el.taxRate.textContent = percent(state.annualTaxRate);
    if (el.taxIncomeAmount) el.taxIncomeAmount.textContent = brl(state.taxes.incomeBrl);
    if (el.taxIpvaAmount) el.taxIpvaAmount.textContent = brl(state.taxes.ipvaBrl);
    if (el.taxAmount) el.taxAmount.textContent = brl(state.annualTaxDue);
    if (el.taxPlaneUsdAmount) el.taxPlaneUsdAmount.textContent = usd(state.taxes.planeUsd);
    if (el.taxMessage) {
      const hasBrlTax = state.annualTaxDue > 0;
      const hasPlaneTax = state.taxes.planeUsd > 0;
      if (!hasBrlTax && !hasPlaneTax) {
        el.taxMessage.textContent = "Fechamento anual concluído. Sem imposto devido neste ano.";
      } else if (hasBrlTax && hasPlaneTax) {
        el.taxMessage.textContent = "Fechamento anual concluído. Impostos em BRL e USD calculados.";
      } else if (hasBrlTax) {
        el.taxMessage.textContent = "Fechamento anual concluído. Impostos em BRL calculados.";
      } else {
        el.taxMessage.textContent = "Fechamento anual concluído. Imposto dos aviões em USD calculado.";
      }
      el.taxMessage.textContent += " Evento anual: " + state.annualEvents.lastTitle + ".";
    }

    if (el.taxOverlay) el.taxOverlay.classList.add("active");
  }

  function updateUI() {
    state.balance = state.bank.checking;

    if (el.balanceAmount) el.balanceAmount.textContent = brl(state.balance);
    if (el.perClickLabel) {
      const comboMultiplier = getClickComboMultiplier();
      const comboActive = clickComboStacks > 0;
      const comboText = comboMultiplier.toFixed(2).replace(".", ",");
      const clickValue = comboActive ? getCurrentClickPayout() : state.perClick;
      el.perClickLabel.textContent = "+" + clickValue + " por clique" + (comboActive ? " (combo x" + comboText + ")" : "");
    }
    if (el.clickCost) el.clickCost.textContent = brl(state.clickCost);
    if (el.clickLevel) el.clickLevel.textContent = String(state.clickLevel);
    if (el.clickLimit) el.clickLimit.textContent = "1000";

    if (el.monthRevenue) el.monthRevenue.textContent = brl(state.monthRevenue);
    if (el.yearRevenue) el.yearRevenue.textContent = brl(state.yearRevenue);
    if (el.taxAnnual) el.taxAnnual.textContent = brl(state.lastAnnualRevenue);
    if (el.taxRate) el.taxRate.textContent = percent(state.annualTaxRate);
    if (el.taxIncomeAmount) el.taxIncomeAmount.textContent = brl(state.taxes.incomeBrl);
    if (el.taxIpvaAmount) el.taxIpvaAmount.textContent = brl(state.taxes.ipvaBrl);
    if (el.taxAmount) el.taxAmount.textContent = brl(state.annualTaxDue);
    if (el.taxPlaneUsdAmount) el.taxPlaneUsdAmount.textContent = usd(state.taxes.planeUsd);

    if (el.statsTotalWealth) el.statsTotalWealth.textContent = brl(state.balance);
    if (el.statsTotalTaxes) el.statsTotalTaxes.textContent = brl(state.totalTaxesPaid);
    if (el.statsTotalBtc) el.statsTotalBtc.textContent = btc(state.crypto.btcBalance);
    if (el.statsTotalUsd) el.statsTotalUsd.textContent = usd(state.bank.usd);
    if (el.statsTotalBusinessMonthly) el.statsTotalBusinessMonthly.textContent = brl(getTotalMonthlyBusinessIncome());
    if (el.statsTotalCarKm) el.statsTotalCarKm.textContent = Math.round(state.travel.totalCarKm).toLocaleString("pt-BR") + " km";
    if (el.statsTotalFlightHours) el.statsTotalFlightHours.textContent = hours(state.travel.totalFlightHours);
    if (el.checkingBalance) el.checkingBalance.textContent = brl(state.bank.checking);
    if (el.investmentBalance) el.investmentBalance.textContent = brl(state.bank.investment);
    if (el.usdBalance) el.usdBalance.textContent = usd(state.bank.usd);
    if (el.usdRate) el.usdRate.textContent = state.bank.usdRate.toFixed(2);
    if (el.cryptoBtcBalance) el.cryptoBtcBalance.textContent = btc(state.crypto.btcBalance);
    if (el.cryptoBtcPrice) el.cryptoBtcPrice.textContent = usd(state.crypto.btcPriceUsd);
    if (el.cryptoSlotUsed) el.cryptoSlotUsed.textContent = String(getUsedCryptoSlots());
    if (el.cryptoSlotCapacity) el.cryptoSlotCapacity.textContent = String(state.crypto.slotCapacity);
    if (el.cryptoSlotCost) el.cryptoSlotCost.textContent = brl(state.crypto.slotCost);
    if (el.annualEventTitle) el.annualEventTitle.textContent = state.annualEvents.lastTitle;
    if (el.annualEventImpact) el.annualEventImpact.textContent = state.annualEvents.lastImpact;
    evaluateAchievements();
    refreshCryptoSellPreview();
    refreshCryptoButtonsState();
    renderBusinesses();
    renderInvestments();
    renderFarms();
    renderRealEstate();
    if (AI_MODE_ENABLED) {
      renderStartupMarket();
      renderCompetitorHub();
    }
    renderVehicles();
    renderTravelSelectors();
    renderTravelDestinations();
    renderTravelLog();
    renderRanking();
    renderAchievements();
    saveGameState();
  }

  function renderStartupMarket() {
    if (!AI_MODE_ENABLED) {
      if (el.startupMarketList && el.startupMarketList.parentElement) {
        el.startupMarketList.parentElement.style.display = "none";
      }
      return;
    }
    ensureStartupMarketState();
    if (!el.startupMarketList) return;
    el.startupMarketList.innerHTML = "";

    startupMarketCatalog.forEach((asset) => {
      const marketState = state.startupMarket.assets[asset.id];
      if (!marketState) return;

      const ownerLabel = marketState.owner === "player" ? "Você"
        : marketState.owner === "ai" ? state.competitor.name
          : "Livre";
      const bidCost = marketState.owner === "ai"
        ? Math.ceil(marketState.currentBid * 1.15)
        : marketState.currentBid;
      const canBid = state.bank.checking >= bidCost;
      const playerUpgradeCost = Math.ceil(asset.basePrice * (1 + (marketState.playerLevel * 0.7)));
      const canUpgrade = marketState.owner === "player" && state.bank.checking >= playerUpgradeCost;

      const card = document.createElement("article");
      card.className = "business-card";
      card.innerHTML =
        "<div class='business-main'>" +
        "<div>" +
        "<p class='business-title'>" + asset.name + "</p>" +
        "<p class='business-detail'>Dono atual: <strong>" + ownerLabel + "</strong></p>" +
        "<p class='business-detail'>Rendimento base/mês: <strong>" + brl(asset.monthlyYield) + "</strong></p>" +
        "<p class='business-detail'>Nível (Você/IA): <strong>" + marketState.playerLevel + " / " + marketState.aiLevel + "</strong></p>" +
        "<p class='business-note'>Mercado inicial com tickets menores para disputar cedo com a IA.</p>" +
        "</div>" +
        "</div>" +
        "<div class='upgrade-card'>" +
        "<div class='upgrade-row'>" +
        "<span class='upgrade-cost'>Lance atual: <strong>" + brl(marketState.currentBid) + "</strong></span>" +
        "<button class='upgrade-action startup-bid' data-startup-id='" + asset.id + "'" + (canBid ? "" : " disabled") + ">" +
        (marketState.owner === "player" ? "Você já controla" : "Dar lance (" + brl(bidCost) + ")") +
        "</button>" +
        "</div>" +
        "<div class='upgrade-row'>" +
        "<span class='upgrade-cost'>Upgrade player: <strong>" + brl(playerUpgradeCost) + "</strong></span>" +
        "<button class='upgrade-action startup-upgrade' data-startup-id='" + asset.id + "'" + (canUpgrade ? "" : " disabled") + ">" +
        "Melhorar operação" +
        "</button>" +
        "</div>" +
        "</div>";
      el.startupMarketList.appendChild(card);
    });
  }

  function renderCompetitorHub() {
    if (!AI_MODE_ENABLED) {
      const hub = document.querySelector(".competitor-hub");
      if (hub) hub.style.display = "none";
      return;
    }
    if (el.competitorCash) el.competitorCash.textContent = brl(state.competitor.cash);
    if (el.competitorPortfolio) {
      const controlledMain = Object.values(state.businesses).filter((business) => business && business.aiShare > 50).length;
      const controlledStartups = Object.values(state.startupMarket.assets || {}).filter((asset) => asset && asset.owner === "ai").length;
      const controlled = controlledMain + controlledStartups;
      el.competitorPortfolio.textContent = String(controlled);
    }
    if (el.competitorLog) {
      el.competitorLog.innerHTML = "";
      if (!state.competitor.log.length) {
        const li = document.createElement("li");
        li.textContent = "Sem movimentações recentes da IA.";
        el.competitorLog.appendChild(li);
      } else {
        state.competitor.log.forEach((entry) => {
          const li = document.createElement("li");
          li.textContent = entry;
          el.competitorLog.appendChild(li);
        });
      }
    }
  }

  function setupTabs() {
    el.tabButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const targetId = button.dataset.tab;
        el.tabButtons.forEach((b) => b.classList.remove("active"));
        el.tabPanels.forEach((panel) => panel.classList.remove("active"));
        button.classList.add("active");
        const panel = document.getElementById(targetId);
        if (panel) panel.classList.add("active");
      });
    });
  }

  function setupTravelAndVehicleTabs() {
    document.querySelectorAll("[data-travel-subtab]").forEach((button) => {
      button.addEventListener("click", () => {
        const target = button.getAttribute("data-travel-subtab");
        document.querySelectorAll("[data-travel-subtab]").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll("[data-travel-panel]").forEach((p) => p.classList.remove("active"));
        button.classList.add("active");
        const panel = document.querySelector('[data-travel-panel="' + target + '"]');
        if (panel) panel.classList.add("active");
      });
    });

    document.querySelectorAll("[data-vehicle-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        const target = button.getAttribute("data-vehicle-tab");
        document.querySelectorAll("[data-vehicle-tab]").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll("[data-vehicle-tab-panel]").forEach((p) => p.classList.remove("active"));
        button.classList.add("active");
        const panel = document.querySelector('[data-vehicle-tab-panel="' + target + '"]');
        if (panel) panel.classList.add("active");
      });
    });
  }

  function setupGameActions() {
    if (el.clickButton) {
      el.clickButton.addEventListener("click", () => {
        const payout = getCurrentClickPayout();
        state.bank.checking += payout;
        state.monthRevenue += payout;
        state.yearRevenue += payout;
        playClickSound();
        playClickAnimation(payout);
        clickComboStacks = Math.min(clickComboStacks + 1, CLICK_COMBO_MAX_STACKS);
        scheduleClickComboReset();
        updateUI();
      });
    }

    if (el.skipMonthButton) {
      el.skipMonthButton.addEventListener("click", () => {
        let daysToNextMonth = 30 - state.calendar.dayOfMonth + 1;
        if (daysToNextMonth <= 0) daysToNextMonth = 1;
        for (let i = 0; i < daysToNextMonth; i += 1) {
          advanceGameDay();
        }
      });
    }

    if (el.clickUpgradeBtn) {
      el.clickUpgradeBtn.addEventListener("click", () => {
        if (state.clickLevel >= 1000) return;
        if (state.bank.checking < state.clickCost) return;
        state.bank.checking -= state.clickCost;
        state.clickLevel += 1;
        state.perClick += 1;
        state.clickCost = Math.ceil(state.clickCost * 1.2);
        updateUI();
      });
    }

    if (el.taxPayButton) {
      el.taxPayButton.addEventListener("click", () => {
        if (state.annualTaxDue <= 0) {
          if (el.taxOverlay) el.taxOverlay.classList.remove("active");
          return;
        }

        const paid = Math.min(state.bank.checking, state.annualTaxDue);
        if (paid <= 0) return;

        state.bank.checking -= paid;
        state.totalTaxesPaid += paid;
        state.annualTaxDue -= paid;

        if (state.annualTaxDue <= 0 && el.taxOverlay) el.taxOverlay.classList.remove("active");
        if (state.annualTaxDue <= 0) {
          state.taxes.incomeBrl = 0;
          state.taxes.ipvaBrl = 0;
        }
        if (state.annualTaxDue <= 0 && state.taxes.planeUsd <= 0 && el.taxOverlay) {
          el.taxOverlay.classList.remove("active");
        }
        updateUI();
      });
    }

    if (el.taxPayPlaneButton) {
      el.taxPayPlaneButton.addEventListener("click", () => {
        if (state.taxes.planeUsd <= 0) {
          if (state.annualTaxDue <= 0 && el.taxOverlay) el.taxOverlay.classList.remove("active");
          return;
        }

        const paidUsd = Math.min(state.bank.usd, state.taxes.planeUsd);
        if (paidUsd <= 0) return;

        state.bank.usd = Number((state.bank.usd - paidUsd).toFixed(2));
        state.taxes.planeUsd = Number((state.taxes.planeUsd - paidUsd).toFixed(2));

        if (state.taxes.planeUsd <= 0.009) state.taxes.planeUsd = 0;
        if (state.annualTaxDue <= 0 && state.taxes.planeUsd <= 0 && el.taxOverlay) {
          el.taxOverlay.classList.remove("active");
        }
        updateUI();
      });
    }

    if (el.taxOverlay) {
      el.taxOverlay.addEventListener("click", (event) => {
        if (event.target === el.taxOverlay) {
          el.taxOverlay.classList.remove("active");
        }
      });
    }

    if (el.adminLoginButton) {
      el.adminLoginButton.addEventListener("click", () => {
        const login = (el.adminLoginInput ? el.adminLoginInput.value : "").trim();
        const password = (el.adminPasswordInput ? el.adminPasswordInput.value : "").trim();
        adminSessionAuthenticated = login === ADMIN_LOGIN && password === ADMIN_PASSWORD;
        if (el.adminStatusText) {
          el.adminStatusText.textContent = adminSessionAuthenticated
            ? "Login admin realizado com sucesso."
            : "Login ou senha inválidos.";
        }
        updateAdminUI();
      });
    }

    if (el.adminAddMoneyButton) {
      el.adminAddMoneyButton.addEventListener("click", () => {
        if (!adminSessionAuthenticated) return;
        const amount = Number(el.adminMoneyInput ? el.adminMoneyInput.value : 0);
        if (!Number.isFinite(amount) || amount <= 0) {
          if (el.adminStatusText) el.adminStatusText.textContent = "Digite um valor válido para adicionar.";
          return;
        }
        state.bank.checking += Math.round(amount);
        if (el.adminMoneyInput) el.adminMoneyInput.value = "";
        if (el.adminStatusText) el.adminStatusText.textContent = "Saldo admin adicionado: " + brl(Math.round(amount)) + ".";
        updateUI();
      });
    }

    updateAdminUI();

    setInterval(advanceGameDay, 1000);
  }

  function setupCrypto() {
    if (state.crypto.slots.length === 0) {
      state.crypto.slots = Array(state.crypto.maxSlots).fill(null);
    }

    renderCryptoSlots();
    renderCryptoShop();

    if (el.cryptoGpuList) {
      el.cryptoGpuList.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        if (!target.classList.contains("buy-gpu-btn")) return;
        const gpuId = target.dataset.gpuId;
        const gpu = cryptoGpuCatalog.find((item) => item.id === gpuId);
        if (!gpu) return;

        const slotIndex = getFirstEmptyCryptoSlotIndex();
        if (slotIndex < 0) return;
        if (state.bank.checking < gpu.cost) return;

        state.bank.checking -= gpu.cost;
        state.crypto.slots[slotIndex] = gpu.id;
        renderCryptoSlots();
        updateUI();
      });
    }

    if (el.cryptoExpandSlot) {
      el.cryptoExpandSlot.addEventListener("click", () => {
        if (state.crypto.slotCapacity >= state.crypto.maxSlots) return;
        if (state.bank.checking < state.crypto.slotCost) return;

        state.bank.checking -= state.crypto.slotCost;
        state.crypto.slotCapacity += 1;
        state.crypto.slotCost = Math.ceil(state.crypto.slotCost * 1.55);
        renderCryptoSlots();
        updateUI();
      });
    }

    if (el.cryptoSellAmount) {
      el.cryptoSellAmount.addEventListener("input", refreshCryptoSellPreview);
    }

    if (el.cryptoSellBtn) {
      el.cryptoSellBtn.addEventListener("click", () => {
        if (!el.cryptoSellAmount) return;
        const amount = Number(el.cryptoSellAmount.value || 0);
        if (Number.isNaN(amount) || amount <= 0) return;
        if (amount > state.crypto.btcBalance) return;

        const usdValue = amount * state.crypto.btcPriceUsd;
        state.crypto.btcBalance = Number((state.crypto.btcBalance - amount).toFixed(8));
        state.bank.usd = Number((state.bank.usd + usdValue).toFixed(2));
        el.cryptoSellAmount.value = "";
        updateUI();
      });
    }
  }

  function renderVehicles() {
    if (el.vehicleCarList) {
      el.vehicleCarList.innerHTML = "";
      carCatalog.forEach((car) => {
        const owned = state.vehicles.ownedCars.includes(car.id);
        const card = document.createElement("article");
        card.className = "vehicle-card";
        card.innerHTML =
          "<strong>" + car.model + "</strong>" +
          "<p>Preço: " + brl(car.priceBrl) + "</p>" +
          "<p>IPVA anual estimado (4%): " + brl(car.priceBrl * 0.04) + "</p>" +
          "<button class='buy-car-btn' data-car-id='" + car.id + "'>" + (owned ? "Comprado" : "Comprar carro") + "</button>";
        const btn = card.querySelector(".buy-car-btn");
        if (btn) btn.disabled = owned || state.bank.checking < car.priceBrl;
        el.vehicleCarList.appendChild(card);
      });
    }

    if (el.vehiclePlaneList) {
      el.vehiclePlaneList.innerHTML = "";
      planeCatalog.forEach((plane) => {
        const owned = state.vehicles.ownedPlanes.includes(plane.id);
        const card = document.createElement("article");
        card.className = "vehicle-card";
        card.innerHTML =
          "<strong>" + plane.model + "</strong>" +
          "<p>Preço: " + usd(plane.priceUsd) + "</p>" +
          "<p>Imposto anual: " + usd(plane.priceUsd * 0.15) + " (15%)</p>" +
          "<button class='buy-plane-btn' data-plane-id='" + plane.id + "'>" + (owned ? "Comprado" : "Comprar avião (USD)") + "</button>";
        const btn = card.querySelector(".buy-plane-btn");
        if (btn) btn.disabled = owned || state.bank.usd < plane.priceUsd;
        el.vehiclePlaneList.appendChild(card);
      });
    }
  }

  function renderTravelSelectors() {
    if (el.travelCarSelect) {
      el.travelCarSelect.innerHTML = "";
      if (state.vehicles.ownedCars.length === 0) {
        const option = document.createElement("option");
        option.value = "";
        option.textContent = "Nenhum carro comprado";
        el.travelCarSelect.appendChild(option);
      } else {
        state.vehicles.ownedCars.forEach((carId) => {
          const car = carCatalog.find((item) => item.id === carId);
          if (!car) return;
          const option = document.createElement("option");
          option.value = car.id;
          option.textContent = car.model;
          el.travelCarSelect.appendChild(option);
        });
      }
    }

    if (el.travelPlaneSelect) {
      el.travelPlaneSelect.innerHTML = "";
      if (state.vehicles.ownedPlanes.length === 0) {
        const option = document.createElement("option");
        option.value = "";
        option.textContent = "Nenhum avião comprado";
        el.travelPlaneSelect.appendChild(option);
      } else {
        state.vehicles.ownedPlanes.forEach((planeId) => {
          const plane = planeCatalog.find((item) => item.id === planeId);
          if (!plane) return;
          const option = document.createElement("option");
          option.value = plane.id;
          option.textContent = plane.model;
          el.travelPlaneSelect.appendChild(option);
        });
      }
    }
  }

  function getSelectedCar() {
    if (!el.travelCarSelect) return null;
    const carId = el.travelCarSelect.value;
    return carCatalog.find((item) => item.id === carId) || null;
  }

  function getSelectedPlane() {
    if (!el.travelPlaneSelect) return null;
    const planeId = el.travelPlaneSelect.value;
    return planeCatalog.find((item) => item.id === planeId) || null;
  }

  function addTravelLog(message) {
    const dayLabel = "Dia " + state.calendar.dayTotal;
    state.travel.logs.unshift(dayLabel + ": " + message);
    if (state.travel.logs.length > 12) state.travel.logs = state.travel.logs.slice(0, 12);
  }

  function renderTravelLog() {
    if (!el.travelLogList) return;
    el.travelLogList.innerHTML = "";
    if (state.travel.logs.length === 0) {
      const li = document.createElement("li");
      li.textContent = "Nenhuma viagem realizada ainda.";
      el.travelLogList.appendChild(li);
      return;
    }
    state.travel.logs.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      el.travelLogList.appendChild(li);
    });
  }

  function renderTravelDestinations() {
    const selectedCar = getSelectedCar();
    const selectedPlane = getSelectedPlane();

    if (el.travelCarList) {
      el.travelCarList.innerHTML = "";
      carTravelDestinations.forEach((dest) => {
        const roundTripKm = dest.distanceKm * 2;
        const fuelCost = roundTripKm * 2;
        const estHours = selectedCar ? (roundTripKm / selectedCar.speedKmh) : 0;
        const maintenanceCost = selectedCar ? calculateCarMaintenanceCost(roundTripKm, selectedCar) : 0;
        const totalTripCost = fuelCost + maintenanceCost;
        const card = document.createElement("article");
        card.className = "travel-card";
        card.innerHTML =
          "<strong>" + dest.name + "</strong>" +
          "<p>Distancia a partir de " + gameOriginCity + " (ida): " + dest.distanceKm.toLocaleString("pt-BR") + " km</p>" +
          "<p>Custo combustivel (ida+volta): " + brl(fuelCost) + "</p>" +
          "<p>Desgaste/manutencao: " + brl(maintenanceCost) + "</p>" +
          "<p>Custo total da viagem: " + brl(totalTripCost) + "</p>" +
          "<p>Tempo estimado: " + (selectedCar ? hours(estHours) : "Selecione um carro") + "</p>" +
          "<button class='travel-car-btn' data-dest-id='" + dest.id + "'>Viajar de carro</button>";
        const btn = card.querySelector(".travel-car-btn");
        if (btn) btn.disabled = !selectedCar || state.bank.checking < totalTripCost;
        el.travelCarList.appendChild(card);
      });
    }

    if (el.travelPlaneList) {
      el.travelPlaneList.innerHTML = "";
      const filteredPlaneDestinations = planeTravelDestinations.filter((dest) => {
        return state.travel.planeRegionFilter === "all" || dest.region === state.travel.planeRegionFilter;
      });
      filteredPlaneDestinations.forEach((dest) => {
        const roundTripKm = dest.distanceKm * 2;
        const estHours = selectedPlane ? (roundTripKm / selectedPlane.cruiseKmh) : 0;
        const fuelUsd = selectedPlane ? calculatePlaneFuelCostUsd(estHours, selectedPlane) : 0;
        const maintenanceUsd = selectedPlane ? calculatePlaneMaintenanceUsd(estHours, selectedPlane) : 0;
        const totalTripUsd = fuelUsd + maintenanceUsd;
        const hourlyCost = selectedPlane ? (calculatePlaneFuelCostUsd(1, selectedPlane) + calculatePlaneMaintenanceUsd(1, selectedPlane)) : 0;
        const fuelTypeLabel = selectedPlane ? (selectedPlane.fuelType === "avgas" ? "AVGAS" : "Jet A-1") : "-";
        const card = document.createElement("article");
        card.className = "travel-card";
        card.innerHTML =
          "<strong>" + dest.name + "</strong>" +
          "<p>Distancia a partir de " + gameOriginCity + " (ida): " + dest.distanceKm.toLocaleString("pt-BR") + " km</p>" +
          "<p>Combustivel (" + fuelTypeLabel + "): " + usd(fuelUsd) + "</p>" +
          "<p>Manutencao do aviao: " + usd(maintenanceUsd) + "</p>" +
          "<p>Custo estimado por hora: " + usd(hourlyCost) + "/h</p>" +
          "<p>Custo total do voo: " + usd(totalTripUsd) + "</p>" +
          "<p>Tempo estimado: " + (selectedPlane ? hours(estHours) : "Selecione um aviao") + "</p>" +
          "<button class='travel-plane-btn' data-dest-id='" + dest.id + "'>Voar</button>";
        const btn = card.querySelector(".travel-plane-btn");
        if (btn) btn.disabled = !selectedPlane || state.bank.usd < totalTripUsd;
        el.travelPlaneList.appendChild(card);
      });
      if (filteredPlaneDestinations.length === 0) {
        const empty = document.createElement("article");
        empty.className = "travel-card";
        empty.innerHTML = "<strong>Sem destinos</strong><p>Nao ha destinos nessa regiao no momento.</p>";
        el.travelPlaneList.appendChild(empty);
      }
    }
  }

  function setupVehicles() {
    renderVehicles();
    renderTravelSelectors();

    if (el.vehicleCarList) {
      el.vehicleCarList.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        if (!target.classList.contains("buy-car-btn")) return;
        const carId = target.dataset.carId;
        const car = carCatalog.find((item) => item.id === carId);
        if (!car) return;
        if (state.vehicles.ownedCars.includes(car.id)) return;
        if (state.bank.checking < car.priceBrl) return;

        state.bank.checking -= car.priceBrl;
        state.vehicles.ownedCars.push(car.id);
        updateUI();
      });
    }

    if (el.vehiclePlaneList) {
      el.vehiclePlaneList.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        if (!target.classList.contains("buy-plane-btn")) return;
        const planeId = target.dataset.planeId;
        const plane = planeCatalog.find((item) => item.id === planeId);
        if (!plane) return;
        if (state.vehicles.ownedPlanes.includes(plane.id)) return;
        if (state.bank.usd < plane.priceUsd) return;

        state.bank.usd = Number((state.bank.usd - plane.priceUsd).toFixed(2));
        state.vehicles.ownedPlanes.push(plane.id);
        updateUI();
      });
    }
  }

  function setupTravel() {
    renderTravelDestinations();
    renderTravelLog();

    if (el.travelCarSelect) {
      el.travelCarSelect.addEventListener("change", () => {
        renderTravelDestinations();
      });
    }

    if (el.travelPlaneSelect) {
      el.travelPlaneSelect.addEventListener("change", () => {
        renderTravelDestinations();
      });
    }

    if (el.travelPlaneRegion) {
      el.travelPlaneRegion.addEventListener("change", () => {
        state.travel.planeRegionFilter = el.travelPlaneRegion.value || "all";
        renderTravelDestinations();
      });
    }

    if (el.travelCarList) {
      el.travelCarList.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        if (!target.classList.contains("travel-car-btn")) return;

        const destId = target.dataset.destId;
        const destination = carTravelDestinations.find((item) => item.id === destId);
        const selectedCar = getSelectedCar();
        if (!destination || !selectedCar) return;

        const roundTripKm = destination.distanceKm * 2;
        const fuelCost = roundTripKm * 2;
        const maintenanceCost = calculateCarMaintenanceCost(roundTripKm, selectedCar);
        const totalTripCost = fuelCost + maintenanceCost;
        if (state.bank.checking < totalTripCost) return;

        state.bank.checking -= totalTripCost;
        state.travel.totalCarKm += roundTripKm;
        state.travel.maintenanceBrlPaid += maintenanceCost;
        addTravelLog("Viagem de carro de " + gameOriginCity + " para " + destination.name + " com " + selectedCar.model + " (" + roundTripKm + " km, custo " + brl(totalTripCost) + ").");
        updateUI();
      });
    }

    if (el.travelPlaneList) {
      el.travelPlaneList.addEventListener("click", async (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        if (!target.classList.contains("travel-plane-btn")) return;
        if (AirplaneTakeoffAnimation.running) return;

        const destId = target.dataset.destId;
        const destination = planeTravelDestinations.find((item) => item.id === destId);
        const selectedPlane = getSelectedPlane();
        if (!destination || !selectedPlane) return;

        const roundTripKm = destination.distanceKm * 2;
        const flightHours = (roundTripKm / selectedPlane.cruiseKmh);
        const fuelUsd = calculatePlaneFuelCostUsd(flightHours, selectedPlane);
        const maintenanceUsd = calculatePlaneMaintenanceUsd(flightHours, selectedPlane);
        const totalTripUsd = fuelUsd + maintenanceUsd;
        if (state.bank.usd < totalTripUsd) return;

        const startFlight = () => {
          state.bank.usd = Number((state.bank.usd - totalTripUsd).toFixed(2));
          state.travel.totalFlightHours += flightHours;
          state.travel.maintenanceUsdPaid += maintenanceUsd;
          addTravelLog("Voo de " + gameOriginCity + " para " + destination.name + " com " + selectedPlane.model + " (" + roundTripKm + " km, custo " + usd(totalTripUsd) + ").");
          updateUI();
        };

        setPlaneTravelButtonsDisabled(true);
        try {
          await AirplaneTakeoffAnimation.play({
            destino: destination.name,
            durationMs: 2800,
            tipoAviao: selectedPlane.model,
            distanceKm: roundTripKm,
          });
          startFlight();
        } finally {
          if (!AirplaneTakeoffAnimation.running) {
            setPlaneTravelButtonsDisabled(false);
          }
        }
      });
    }
  }

  function ensureMarketActionsUI(card, businessId) {
    if (!AI_MODE_ENABLED) return;
    if (!card || card.querySelector(".business-market")) return;

    const market = document.createElement("div");
    market.className = "business-market";
    market.innerHTML =
      "<div class='upgrade-card'>" +
      "<h4>Modo concorrentes</h4>" +
      "<p class='business-detail'>Controle atual: <strong data-field='market-controller'>Livre</strong></p>" +
      "<p class='business-detail'>Participação (Você/IA): <strong data-field='market-shares'>0% / 0%</strong></p>" +
      "<p class='business-detail'>Valuation estimado: <strong data-field='market-value'>R$ 0</strong></p>" +
      "<div class='upgrade-row'>" +
      "<button class='upgrade-action market-outbid' data-business='" + businessId + "'>Dar lance maior</button>" +
      "<button class='upgrade-action market-partner' data-business='" + businessId + "'>Fazer parceria (50%)</button>" +
      "<button class='upgrade-action market-buy-share' data-business='" + businessId + "'>Comprar +10%</button>" +
      "</div>" +
      "</div>";
    card.appendChild(market);
  }

  function renderBusinesses() {
    ensureBusinessState();

    document.querySelectorAll(".business-card[data-business]").forEach((card) => {
      const businessId = card.getAttribute("data-business");
      if (!businessId) return;
      const config = businessCatalog[businessId];
      const businessState = state.businesses[businessId];
      if (!config || !businessState) return;
      ensureMarketActionsUI(card, businessId);

      const costNode = card.querySelector('[data-field="cost"]');
      const incomeNode = card.querySelector('[data-field="income"]');
      const statusNode = card.querySelector('[data-field="status"]');
      const upgradeCostNode = card.querySelector('[data-field="upgrade-cost"]');
      const upgradeLevelNode = card.querySelector('[data-field="upgrade-level"]');
      const upgradeMaxNode = card.querySelector('[data-field="upgrade-max"]');
      const upgradeNoteNode = card.querySelector('[data-field="upgrade-note"]');
      const buyButton = card.querySelector(".buy-business");
      const upgradeButton = card.querySelector(".upgrade-business");

      const monthlyIncome = Math.round(getBusinessMonthlyIncome(businessId));
      const upgradeCost = getBusinessUpgradeCost(businessId);
      const reachedMax = businessState.upgradeLevel >= config.upgradeMax;

      if (costNode) costNode.textContent = brl(config.cost);
      if (incomeNode) incomeNode.textContent = brl(monthlyIncome);
      if (statusNode) {
        statusNode.textContent = businessState.owned
          ? "Empresa ativa: recebimento mensal no fechamento do mes."
          : "Empresa bloqueada: compre para ativar ganhos mensais.";
      }
      if (upgradeCostNode) upgradeCostNode.textContent = reachedMax ? "MAX" : brl(upgradeCost);
      if (upgradeLevelNode) upgradeLevelNode.textContent = String(businessState.upgradeLevel);
      if (upgradeMaxNode) upgradeMaxNode.textContent = String(config.upgradeMax);
      if (upgradeNoteNode) {
        upgradeNoteNode.textContent = config.tier === "premium"
          ? "Retorno alto, mas investimento pesado e risco de caixa."
          : "Crescimento gradual: reinvista para aumentar lucro mensal.";
      }

      if (buyButton) {
        buyButton.disabled = businessState.owned || state.bank.checking < config.cost;
        buyButton.textContent = businessState.owned ? "Empresa comprada" : "Comprar empresa";
      }
      if (upgradeButton) {
        const canUpgrade = businessState.owned && !reachedMax && state.bank.checking >= upgradeCost;
        upgradeButton.disabled = !canUpgrade;
      }
    });
  }

  function setupBusinesses() {
    ensureBusinessState();
    renderBusinesses();

    document.querySelectorAll(".buy-business").forEach((button) => {
      button.addEventListener("click", () => {
        const businessId = button.getAttribute("data-business");
        if (!businessId || !businessCatalog[businessId]) return;
        const config = businessCatalog[businessId];
        const businessState = state.businesses[businessId];
        if (businessState.owned) return;
        if (state.bank.checking < config.cost) return;

        state.bank.checking -= config.cost;
        businessState.owned = true;
        businessState.playerShare = 100;
        businessState.aiShare = 0;
        normalizeBusinessShares(businessId);
        updateUI();
      });
    });

    document.querySelectorAll(".upgrade-business").forEach((button) => {
      button.addEventListener("click", () => {
        const businessId = button.getAttribute("data-business");
        if (!businessId || !businessCatalog[businessId]) return;
        const config = businessCatalog[businessId];
        const businessState = state.businesses[businessId];
        if (!businessState.owned) return;
        if (businessState.upgradeLevel >= config.upgradeMax) return;

        const upgradeCost = getBusinessUpgradeCost(businessId);
        if (state.bank.checking < upgradeCost) return;

        state.bank.checking -= upgradeCost;
        businessState.upgradeLevel += 1;
        updateUI();
      });
    });

    renderBusinesses();
  }

  function setupStartupMarket() {
    if (!AI_MODE_ENABLED) {
      if (el.startupMarketList && el.startupMarketList.parentElement) {
        el.startupMarketList.parentElement.style.display = "none";
      }
      const hub = document.querySelector(".competitor-hub");
      if (hub) hub.style.display = "none";
      return;
    }
    ensureStartupMarketState();
    renderStartupMarket();

    if (!el.startupMarketList) return;
    el.startupMarketList.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;

      if (target.classList.contains("startup-bid")) {
        const startupId = target.getAttribute("data-startup-id");
        const asset = startupMarketCatalog.find((item) => item.id === startupId);
        if (!asset || !startupId) return;
        const marketState = state.startupMarket.assets[startupId];
        if (!marketState || marketState.owner === "player") return;

        const bidCost = marketState.owner === "ai"
          ? Math.ceil(marketState.currentBid * 1.15)
          : marketState.currentBid;
        if (state.bank.checking < bidCost) return;
        const previousOwner = marketState.owner;

        state.bank.checking -= bidCost;
        if (previousOwner === "ai") state.competitor.cash += bidCost;
        marketState.owner = "player";
        marketState.playerLevel = Math.max(marketState.playerLevel, 1);
        marketState.aiLevel = previousOwner === "ai" ? marketState.aiLevel : 0;
        marketState.currentBid = Math.ceil(bidCost * 1.12);
        addCompetitorLog("Você entrou em " + asset.name + " por " + brl(bidCost) + ".");
        updateUI();
        return;
      }

      if (target.classList.contains("startup-upgrade")) {
        const startupId = target.getAttribute("data-startup-id");
        const asset = startupMarketCatalog.find((item) => item.id === startupId);
        if (!asset || !startupId) return;
        const marketState = state.startupMarket.assets[startupId];
        if (!marketState || marketState.owner !== "player") return;

        const upgradeCost = Math.ceil(asset.basePrice * (1 + (marketState.playerLevel * 0.7)));
        if (state.bank.checking < upgradeCost) return;
        state.bank.checking -= upgradeCost;
        marketState.playerLevel += 1;
        updateUI();
      }
    });
  }

  function renderRealEstate() {
    ensureRealEstateState();
    if (!el.realEstateList) return;

    const crisisActive = state.realEstate.crisisMonthsLeft > 0;
    const ownedPortfolioValue = getOwnedRealEstateValue();

    if (el.realEstateRentalIncome) el.realEstateRentalIncome.textContent = brl(state.realEstate.monthlyRentalIncome);
    if (el.realEstateMarketValue) el.realEstateMarketValue.textContent = brl(ownedPortfolioValue);
    if (el.realEstateCrisisStatus) {
      el.realEstateCrisisStatus.textContent = crisisActive
        ? "Crise ativa (" + state.realEstate.crisisMonthsLeft + " meses restantes)"
        : "Mercado estavel";
    }
    if (el.realEstateEvent) el.realEstateEvent.textContent = state.realEstate.lastMarketEvent;

    if (el.rareAuctionCard) {
      if (!state.realEstate.rareAuction.active) {
        el.rareAuctionCard.innerHTML =
          "<p class='business-title'>Leilao de imoveis raros</p>" +
          "<p class='business-note'>Nenhum leilao raro ativo no momento.</p>";
      } else {
        const auction = state.realEstate.rareAuction;
        const property = getRealEstateConfig(auction.propertyId);
        if (property) {
          const canBid = state.bank.checking >= auction.currentBid;
          el.rareAuctionCard.innerHTML =
            "<p class='business-title'>Leilao raro ativo</p>" +
            "<p class='business-detail'>" + property.name + " - " + property.location + "</p>" +
            "<p class='business-detail'>Lance atual: <strong>" + brl(auction.currentBid) + "</strong></p>" +
            "<p class='business-detail'>Tempo restante: <strong>" + auction.monthsLeft + " mes(es)</strong></p>" +
            "<button class='upgrade-action' id='realEstateBidRare' " + (canBid ? "" : "disabled") + ">Dar lance vencedor</button>";
        }
      }
    }

    el.realEstateList.innerHTML = "";
    realEstateCatalog.forEach((property) => {
      const propertyState = state.realEstate.properties[property.id];
      if (!propertyState) return;
      const locationInfo = realEstateLocationConfig[property.location];
      const isOwned = propertyState.owned;
      const purchaseCost = propertyState.currentValue;
      const monthlyRent = Math.round(propertyState.currentValue * property.rentRate);
      const canBuy = !isOwned && state.bank.checking >= purchaseCost;
      const valuationPercent = Math.round((locationInfo.valueMultiplier - 1) * 100);

      const card = document.createElement("article");
      card.className = "business-card";
      card.innerHTML =
        "<p class='business-title'>" + property.name + "</p>" +
        "<p class='business-detail'>Localizacao: <strong>" + property.location + "</strong></p>" +
        "<p class='business-detail'>Valorizacao da regiao: <strong>+" + valuationPercent + "%</strong></p>" +
        "<p class='business-detail'>Valor atual: <strong>" + brl(propertyState.currentValue) + "</strong></p>" +
        "<p class='business-detail'>Aluguel mensal estimado: <strong>" + brl(monthlyRent) + "</strong></p>" +
        "<button class='upgrade-action real-estate-buy' data-property-id='" + property.id + "' " + (canBuy ? "" : "disabled") + ">" +
        (isOwned ? "Imovel adquirido" : "Comprar imovel") +
        "</button>";
      el.realEstateList.appendChild(card);
    });
  }

  function setupRealEstate() {
    ensureRealEstateState();
    renderRealEstate();

    if (el.realEstateList) {
      el.realEstateList.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        if (!target.classList.contains("real-estate-buy")) return;

        const propertyId = target.getAttribute("data-property-id");
        const propertyState = propertyId ? state.realEstate.properties[propertyId] : null;
        if (!propertyId || !propertyState || propertyState.owned) return;
        if (state.bank.checking < propertyState.currentValue) return;

        state.bank.checking -= propertyState.currentValue;
        propertyState.owned = true;
        propertyState.purchasePrice = propertyState.currentValue;
        updateUI();
      });
    }

    const tabPanel = document.getElementById("realEstateTab");
    if (tabPanel) {
      tabPanel.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        if (target.id !== "realEstateBidRare") return;
        if (!state.realEstate.rareAuction.active) return;

        const auction = state.realEstate.rareAuction;
        const propertyState = state.realEstate.properties[auction.propertyId];
        if (!propertyState || propertyState.owned) return;
        if (state.bank.checking < auction.currentBid) return;

        state.bank.checking -= auction.currentBid;
        propertyState.owned = true;
        propertyState.purchasePrice = auction.currentBid;
        state.realEstate.lastMarketEvent = "Leilao vencido: imovel raro adquirido com sucesso.";
        state.realEstate.rareAuction.active = false;
        state.realEstate.rareAuction.propertyId = "";
        state.realEstate.rareAuction.currentBid = 0;
        state.realEstate.rareAuction.monthsLeft = 0;
        updateUI();
      });
    }
  }

  function setupReset() {
    const resetButton = document.getElementById("resetGameButton");
    if (!resetButton) return;

    resetButton.addEventListener("click", () => {
      const confirmed = window.confirm("Tem certeza que deseja reiniciar todo o progresso? Esta acao nao pode ser desfeita.");
      if (!confirmed) return;

      state.balance = 0;
      state.bank = { checking: 0, investment: 0, usd: 0, usdRate: 5 };
      state.perClick = 1;
      state.clickLevel = 0;
      state.clickCost = 50;
      state.totalTaxesPaid = 0;
      state.calendar = { dayTotal: 0, dayOfMonth: 1, monthIndex: 0, year: 1 };
      state.monthRevenue = 0;
      state.yearRevenue = 0;
      state.lastAnnualRevenue = 0;
      state.annualTaxRate = 0;
      state.annualTaxDue = 0;
      state.taxes = { incomeBrl: 0, ipvaBrl: 0, planeUsd: 0 };
      state.crypto = {
        btcBalance: 0,
        btcPriceUsd: 64800,
        slotCapacity: 5,
        maxSlots: 20,
        slotCost: 12000,
        slots: Array(20).fill(null),
      };
      state.businesses = {};
      state.competitor = {
        name: "Ares Capital IA",
        cash: 250000,
        monthlyInjection: 90000,
        log: [],
      };
      state.startupMarket = { assets: {} };
      state.achievements = { unlocked: {}, baseIncomePower: 1 };
      state.investments = { companies: {}, clubs: {}, monthlyIncome: 0 };
      state.realEstate = {
        properties: {},
        crisisMonthsLeft: 0,
        monthlyRentalIncome: 0,
        lastMarketEvent: "Sem eventos recentes.",
        rareAuction: { active: false, propertyId: "", currentBid: 0, monthsLeft: 0 },
      };
      state.farms = {
        regions: {},
        monthlyIncome: 0,
        agroLevel: 0,
        lastEvent: "Clima estavel. Expansao sob controle.",
        climateMultiplier: 1,
      };
      state.vehicles = { ownedCars: [], ownedPlanes: [] };
      state.travel = { totalCarKm: 0, totalFlightHours: 0, logs: [], maintenanceBrlPaid: 0, maintenanceUsdPaid: 0, planeRegionFilter: "all" };
      clearClickCombo();
      if (el.travelPlaneRegion) el.travelPlaneRegion.value = "all";
      localStorage.removeItem("the_last_chance_avatar");
      localStorage.removeItem(SAVE_KEY);
      ensureBusinessState();
      ensureStartupMarketState();
      ensureInvestmentsState();
      ensureRealEstateState();
      ensureFarmState();
      if (el.taxOverlay) el.taxOverlay.classList.remove("active");
      renderCryptoSlots();
      renderVehicles();
      renderTravelSelectors();
      renderTravelDestinations();
      renderTravelLog();
      updateCalendar();
      updateUI();
    });
  }

  function setupMobileZoomLock() {
    let lastTouchEnd = 0;
    document.addEventListener(
      "touchend",
      (event) => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
          event.preventDefault();
        }
        lastTouchEnd = now;
      },
      { passive: false }
    );
  }

  function svgData(svgMarkup) {
    return "data:image/svg+xml;utf8," + encodeURIComponent(svgMarkup);
  }

  function renderBody(color) {
    return svgData(
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'>" +
      "<rect x='72' y='120' width='96' height='96' rx='34' fill='" + color + "'/>" +
      "</svg>"
    );
  }

  function renderHead(color) {
    return svgData(
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'>" +
      "<circle cx='120' cy='95' r='54' fill='" + color + "'/>" +
      "</svg>"
    );
  }

  function renderClothing(color) {
    return svgData(
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'>" +
      "<path d='M66 150 Q120 118 174 150 L168 214 H72 Z' fill='" + color + "'/>" +
      "<rect x='95' y='138' width='50' height='26' rx='8' fill='rgba(255,255,255,0.25)'/>" +
      "</svg>"
    );
  }

  function renderEyes(style, color) {
    let markup = "";
    if (style === "alegre") {
      markup =
        "<circle cx='99' cy='96' r='6' fill='" + color + "'/>" +
        "<circle cx='141' cy='96' r='6' fill='" + color + "'/>" +
        "<path d='M92 112 Q120 126 148 112' stroke='" + color + "' stroke-width='4' fill='none' stroke-linecap='round'/>";
    } else if (style === "focado") {
      markup =
        "<path d='M89 93 L109 89' stroke='" + color + "' stroke-width='4' stroke-linecap='round'/>" +
        "<path d='M131 89 L151 93' stroke='" + color + "' stroke-width='4' stroke-linecap='round'/>" +
        "<ellipse cx='100' cy='98' rx='6' ry='5' fill='" + color + "'/>" +
        "<ellipse cx='140' cy='98' rx='6' ry='5' fill='" + color + "'/>";
    } else {
      markup =
        "<ellipse cx='100' cy='98' rx='7' ry='7' fill='" + color + "'/>" +
        "<ellipse cx='140' cy='98' rx='7' ry='7' fill='" + color + "'/>";
    }
    return svgData("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'>" + markup + "</svg>");
  }

  function renderHair(style, color) {
    let hairPath = "";
    if (style === "moicano") {
      hairPath = "<path d='M112 38 L128 38 L137 76 L103 76 Z' fill='" + color + "'/>";
    } else if (style === "cacheado") {
      hairPath =
        "<circle cx='90' cy='60' r='18' fill='" + color + "'/>" +
        "<circle cx='120' cy='52' r='22' fill='" + color + "'/>" +
        "<circle cx='150' cy='60' r='18' fill='" + color + "'/>";
    } else {
      hairPath = "<path d='M66 82 Q120 26 174 82 Q120 70 66 82 Z' fill='" + color + "'/>";
    }
    return svgData("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'>" + hairPath + "</svg>");
  }

  function renderAccessory(type) {
    let markup = "";
    if (type === "oculos") {
      markup =
        "<rect x='86' y='90' width='24' height='14' rx='3' fill='none' stroke='#111827' stroke-width='3'/>" +
        "<rect x='130' y='90' width='24' height='14' rx='3' fill='none' stroke='#111827' stroke-width='3'/>" +
        "<line x1='110' y1='97' x2='130' y2='97' stroke='#111827' stroke-width='3'/>";
    } else if (type === "bigode") {
      markup = "<path d='M90 122 Q105 112 120 122 Q135 112 150 122 Q135 132 120 124 Q105 132 90 122 Z' fill='#111827'/>";
    } else if (type === "brinco") {
      markup =
        "<circle cx='72' cy='108' r='4' fill='#f59e0b'/>" +
        "<circle cx='168' cy='108' r='4' fill='#f59e0b'/>";
    }
    return svgData("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'>" + markup + "</svg>");
  }

  function renderAvatar() {
    if (!el.bodyLayer) return;
    el.bodyLayer.src = renderBody(avatarState.bodyColor);
    el.headLayer.src = renderHead(avatarState.bodyColor);
    el.clothingLayer.src = renderClothing(avatarState.clothingColor);
    el.eyesLayer.src = renderEyes(avatarState.eyeStyle, avatarState.eyeColor);
    el.hairLayer.src = renderHair(avatarState.hairStyle, avatarState.hairColor);
    el.accessoryLayer.src = renderAccessory(avatarState.accessory);
  }

  function activateSelected(container, value) {
    if (!container) return;
    container.querySelectorAll("button").forEach((button) => {
      button.classList.toggle("active", button.dataset.value === value);
    });
  }

  function createOptionButton(label, value, onPick, previewColor) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "avatar-option";
    button.dataset.value = value;
    button.textContent = label;
    if (previewColor) button.style.setProperty("--swatch", previewColor);
    button.addEventListener("click", () => onPick(value));
    return button;
  }

  function fillOptions() {
    if (!el.bodyOptions) return;

    avatarChoices.bodyColor.forEach((color, index) => {
      el.bodyOptions.appendChild(
        createOptionButton("Tom " + (index + 1), color, (value) => {
          avatarState.bodyColor = value;
          activateSelected(el.bodyOptions, value);
          renderAvatar();
        }, color)
      );
    });

    avatarChoices.clothingColor.forEach((color, index) => {
      el.clothingOptions.appendChild(
        createOptionButton("Roupa " + (index + 1), color, (value) => {
          avatarState.clothingColor = value;
          activateSelected(el.clothingOptions, value);
          renderAvatar();
        }, color)
      );
    });

    avatarChoices.hairStyle.forEach((style) => {
      el.hairStyleOptions.appendChild(
        createOptionButton(style, style, (value) => {
          avatarState.hairStyle = value;
          activateSelected(el.hairStyleOptions, value);
          renderAvatar();
        })
      );
    });

    avatarChoices.hairColor.forEach((color, index) => {
      el.hairColorOptions.appendChild(
        createOptionButton("Cor " + (index + 1), color, (value) => {
          avatarState.hairColor = value;
          activateSelected(el.hairColorOptions, value);
          renderAvatar();
        }, color)
      );
    });

    avatarChoices.eyeStyle.forEach((style) => {
      el.eyeStyleOptions.appendChild(
        createOptionButton(style, style, (value) => {
          avatarState.eyeStyle = value;
          activateSelected(el.eyeStyleOptions, value);
          renderAvatar();
        })
      );
    });

    avatarChoices.eyeColor.forEach((color, index) => {
      el.eyeColorOptions.appendChild(
        createOptionButton("Cor " + (index + 1), color, (value) => {
          avatarState.eyeColor = value;
          activateSelected(el.eyeColorOptions, value);
          renderAvatar();
        }, color)
      );
    });

    avatarChoices.accessory.forEach((item) => {
      el.accessoryOptions.appendChild(
        createOptionButton(item, item, (value) => {
          avatarState.accessory = value;
          activateSelected(el.accessoryOptions, value);
          renderAvatar();
        })
      );
    });

    activateSelected(el.bodyOptions, avatarState.bodyColor);
    activateSelected(el.clothingOptions, avatarState.clothingColor);
    activateSelected(el.hairStyleOptions, avatarState.hairStyle);
    activateSelected(el.hairColorOptions, avatarState.hairColor);
    activateSelected(el.eyeStyleOptions, avatarState.eyeStyle);
    activateSelected(el.eyeColorOptions, avatarState.eyeColor);
    activateSelected(el.accessoryOptions, avatarState.accessory);
  }

  function randomItem(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function setStatus(message) {
    if (el.characterStatus) el.characterStatus.textContent = message;
  }

  function setupCharacterBuilder() {
    if (!el.bodyLayer) return;

    try {
      const saved = localStorage.getItem("the_last_chance_avatar");
      if (saved) {
        const parsed = JSON.parse(saved);
        Object.keys(avatarState).forEach((key) => {
          if (parsed[key]) avatarState[key] = parsed[key];
        });
      }
    } catch (error) {
      setStatus("Não foi possível carregar avatar salvo.");
    }

    fillOptions();
    renderAvatar();

    if (el.randomizeAvatar) {
      el.randomizeAvatar.addEventListener("click", () => {
        avatarState.bodyColor = randomItem(avatarChoices.bodyColor);
        avatarState.clothingColor = randomItem(avatarChoices.clothingColor);
        avatarState.hairStyle = randomItem(avatarChoices.hairStyle);
        avatarState.hairColor = randomItem(avatarChoices.hairColor);
        avatarState.eyeStyle = randomItem(avatarChoices.eyeStyle);
        avatarState.eyeColor = randomItem(avatarChoices.eyeColor);
        avatarState.accessory = randomItem(avatarChoices.accessory);
        activateSelected(el.bodyOptions, avatarState.bodyColor);
        activateSelected(el.clothingOptions, avatarState.clothingColor);
        activateSelected(el.hairStyleOptions, avatarState.hairStyle);
        activateSelected(el.hairColorOptions, avatarState.hairColor);
        activateSelected(el.eyeStyleOptions, avatarState.eyeStyle);
        activateSelected(el.eyeColorOptions, avatarState.eyeColor);
        activateSelected(el.accessoryOptions, avatarState.accessory);
        renderAvatar();
        setStatus("Avatar aleatório gerado.");
      });
    }

    if (el.saveAvatar) {
      el.saveAvatar.addEventListener("click", () => {
        localStorage.setItem("the_last_chance_avatar", JSON.stringify(avatarState));
        setStatus("Avatar salvo com sucesso.");
      });
    }

    if (el.backToGame) {
      el.backToGame.addEventListener("click", () => {
        const gameButton = document.querySelector('.tab-button[data-tab="gameTab"]');
        if (gameButton) gameButton.click();
      });
    }
  }

  loadGameState();
  setupMobileZoomLock();
  setupTabs();
  setupTravelAndVehicleTabs();
  setupGameActions();
  setupCrypto();
  setupVehicles();
  setupTravel();
  setupBusinesses();
  setupInvestments();
  setupFarms();
  setupRealEstate();
  setupStartupMarket();
  setupReset();
  setupCharacterBuilder();
  updateCalendar();
  updateUI();
})();



