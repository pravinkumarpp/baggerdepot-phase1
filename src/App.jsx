import { useState, useEffect, useRef } from "react";
import {
  Search, ShoppingCart, User, ChevronRight, ChevronDown, ChevronLeft,
  Star, Phone, Mail, MapPin, Package, Wrench, RefreshCw, DollarSign,
  Filter, Grid, List, Heart, Eye, ArrowRight, ArrowLeft, Check, X,
  Shield, Truck, Clock, Award, Menu, Plus, Minus, Trash2, Edit,
  BarChart3, Settings, Users, FileText, Tag, Link2, Move, GripVertical,
  AlertCircle, CheckCircle, Archive, Box, Layers, Database, TrendingUp,
  ShoppingBag, Send, MessageSquare, Zap, RotateCcw, BadgeDollarSign
} from "lucide-react";

// ============================================
// DESIGN SYSTEM TOKENS
// ============================================
const DS = {
  navy: "#1F2A37",
  blue: "#1E3A8A",
  blueLight: "#2563EB",
  yellow: "#FBBF24",
  yellowHover: "#F59E0B",
  dark: "#111827",
  gray50: "#F9FAFB",
  gray100: "#F3F4F6",
  gray200: "#E5E7EB",
  gray300: "#D1D5DB",
  gray400: "#9CA3AF",
  gray500: "#6B7280",
  gray600: "#4B5563",
  gray700: "#374151",
  gray800: "#1F2937",
  white: "#FFFFFF",
  red: "#DC2626",
  green: "#059669",
  greenLight: "#D1FAE5",
};

// ============================================
// MOCK DATA
// ============================================
const BRANDS = ["St. Regis", "Stone Container", "Black Diamond", "MHE", "Durant", "H.L. Stoker", "PSI", "Chantland", "Taylor Products"];

const CATEGORIES = [
  { name: "Bag Sealers", icon: "seal", count: 24 },
  { name: "Bag Sewers", icon: "sew", count: 18 },
  { name: "Stretch Wrappers", icon: "wrap", count: 15 },
  { name: "Used Baggers", icon: "used", count: 31 },
];

const PRODUCTS = [
  { id: 1, name: "Taylor Products Model L-100 Valve Bag Filler", brand: "Taylor Products", category: "Bag Sealers", condition: "New", price: 12500, sku: "TP-L100-VBF", image: "valve-filler", badge: null, rating: 4.8, reviews: 12 },
  { id: 2, name: "Chantland 4200 Open Mouth Bagger", brand: "Chantland", category: "Bag Sewers", condition: "New", price: 8900, sku: "CH-4200-OMB", image: "open-mouth", badge: null, rating: 4.5, reviews: 8 },
  { id: 3, name: "St. Regis 800 Packer System", brand: "St. Regis", category: "Used Baggers", condition: "Used", price: 4200, sku: "SR-800-PKR-U", image: "packer", badge: "USED", rating: 4.2, reviews: 5 },
  { id: 4, name: "PSI Stretch Wrapper SW-200", brand: "PSI", category: "Stretch Wrappers", condition: "New", price: 6700, sku: "PSI-SW200", image: "stretch-wrap", badge: null, rating: 4.6, reviews: 15 },
  { id: 5, name: "Black Diamond BD-500 Heat Sealer", brand: "Black Diamond", category: "Bag Sealers", condition: "New", price: 3200, sku: "BD-500-HS", image: "heat-sealer", badge: null, rating: 4.7, reviews: 22 },
  { id: 6, name: "MHE Industrial Bag Closer", brand: "MHE", category: "Bag Sewers", condition: "Used", price: 1800, sku: "MHE-IBC-U", image: "bag-closer", badge: "USED", rating: 4.0, reviews: 3 },
  { id: 7, name: "Durant Conveyor Belt System CB-300", brand: "Durant", category: "Stretch Wrappers", condition: "New", price: 15800, sku: "DUR-CB300", image: "conveyor", badge: null, rating: 4.9, reviews: 7 },
  { id: 8, name: "H.L. Stoker Bulk Bag Filling Station", brand: "H.L. Stoker", category: "Used Baggers", condition: "Used", price: 5500, sku: "HLS-BBFS-U", image: "bulk-fill", badge: "USED", rating: 4.3, reviews: 9 },
];

const PARTS = [
  { id: 101, name: "Valve Spout Assembly", sku: "PT-VSA-100", price: 245, compatible: [1, 7] },
  { id: 102, name: "Sealing Element Kit", sku: "PT-SEK-200", price: 89, compatible: [1, 5] },
  { id: 103, name: "Drive Belt Set (3-Pack)", sku: "PT-DBS-300", price: 125, compatible: [1, 2, 4] },
  { id: 104, name: "Control Panel Board v2.1", sku: "PT-CPB-400", price: 680, compatible: [1, 7] },
  { id: 105, name: "Bag Clamp Mechanism", sku: "PT-BCM-500", price: 310, compatible: [1, 2, 3] },
  { id: 106, name: "Hopper Liner Insert", sku: "PT-HLI-600", price: 175, compatible: [1, 8] },
  { id: 107, name: "Pneumatic Cylinder Kit", sku: "PT-PCK-700", price: 420, compatible: [2, 3, 6] },
  { id: 108, name: "Stretch Film Roller Assembly", sku: "PT-SFR-800", price: 195, compatible: [4] },
];

const SPECS = {
  1: [
    ["Model", "L-100"],
    ["Type", "Valve Bag Filler"],
    ["Capacity", "Up to 25 bags/min"],
    ["Bag Weight Range", "25 - 110 lbs"],
    ["Power", "480V / 3-Phase / 60Hz"],
    ["Air Requirement", "80 PSI @ 15 CFM"],
    ["Dimensions (L×W×H)", '96" × 48" × 84"'],
    ["Weight", "2,400 lbs"],
    ["Material Contact", "304 Stainless Steel"],
    ["Control System", "Allen-Bradley PLC"],
    ["Dust Collection", "Integrated, 99.7% efficiency"],
    ["Warranty", "2 Years Parts & Labor"],
  ],
};

const ORDERS = [
  { id: "ORD-2024-001", customer: "Acme Materials Co.", items: 3, total: 18700, status: "Processing", date: "2024-12-15" },
  { id: "ORD-2024-002", customer: "Midwest Grain Supply", items: 1, total: 4200, status: "Shipped", date: "2024-12-14" },
  { id: "ORD-2024-003", customer: "Pacific Cement LLC", items: 2, total: 25300, status: "Inquiry", date: "2024-12-13" },
  { id: "ORD-2024-004", customer: "Gulf Coast Aggregates", items: 5, total: 8950, status: "Delivered", date: "2024-12-10" },
  { id: "ORD-2024-005", customer: "Northeast Packaging", items: 1, total: 15800, status: "Inquiry", date: "2024-12-09" },
];

// ============================================
// SVG MACHINE ILLUSTRATIONS
// ============================================
function MachineIllustration({ type, size = 200, style = {} }) {
  const w = size;
  const h = size;
  const illustrations = {
    "valve-filler": (
      <svg width={w} height={h} viewBox="0 0 200 200" style={style}>
        <rect x="60" y="20" width="80" height="50" rx="2" fill={DS.gray200} stroke={DS.navy} strokeWidth="1.5"/>
        <rect x="70" y="10" width="60" height="15" rx="2" fill={DS.blue} opacity="0.8"/>
        <rect x="75" y="70" width="50" height="80" rx="1" fill={DS.gray100} stroke={DS.navy} strokeWidth="1.5"/>
        <rect x="85" y="85" width="30" height="20" rx="1" fill={DS.blueLight} opacity="0.3" stroke={DS.blue} strokeWidth="1"/>
        <rect x="90" y="90" width="8" height="4" rx="1" fill={DS.green}/>
        <rect x="102" y="90" width="8" height="4" rx="1" fill={DS.yellow}/>
        <line x1="100" y1="150" x2="100" y2="175" stroke={DS.navy} strokeWidth="3"/>
        <rect x="80" y="170" width="40" height="15" rx="1" fill={DS.yellow} opacity="0.6" stroke={DS.navy} strokeWidth="1"/>
        <rect x="55" y="155" width="10" height="30" rx="1" fill={DS.gray300} stroke={DS.navy} strokeWidth="1"/>
        <rect x="135" y="155" width="10" height="30" rx="1" fill={DS.gray300} stroke={DS.navy} strokeWidth="1"/>
        <line x1="50" y1="185" x2="150" y2="185" stroke={DS.gray400} strokeWidth="2"/>
      </svg>
    ),
    "open-mouth": (
      <svg width={w} height={h} viewBox="0 0 200 200" style={style}>
        <rect x="50" y="30" width="100" height="40" rx="2" fill={DS.gray200} stroke={DS.navy} strokeWidth="1.5"/>
        <rect x="70" y="20" width="60" height="15" rx="2" fill={DS.blue} opacity="0.7"/>
        <rect x="65" y="70" width="70" height="90" rx="2" fill={DS.gray100} stroke={DS.navy} strokeWidth="1.5"/>
        <rect x="75" y="80" width="50" height="30" rx="1" fill="#fff" stroke={DS.gray300} strokeWidth="1"/>
        <circle cx="90" cy="95" r="4" fill={DS.green}/>
        <circle cx="110" cy="95" r="4" fill={DS.red}/>
        <rect x="80" y="120" width="40" height="30" rx="1" fill={DS.yellow} opacity="0.4" stroke={DS.navy} strokeWidth="1"/>
        <line x1="45" y1="160" x2="155" y2="160" stroke={DS.navy} strokeWidth="2"/>
        <rect x="55" y="160" width="8" height="25" rx="2" fill={DS.gray400}/>
        <rect x="137" y="160" width="8" height="25" rx="2" fill={DS.gray400}/>
        <line x1="45" y1="185" x2="155" y2="185" stroke={DS.gray400} strokeWidth="2"/>
      </svg>
    ),
    "packer": (
      <svg width={w} height={h} viewBox="0 0 200 200" style={style}>
        <rect x="40" y="40" width="120" height="30" rx="2" fill={DS.navy} opacity="0.8"/>
        <rect x="50" y="45" width="15" height="8" rx="1" fill={DS.green}/>
        <rect x="70" y="45" width="15" height="8" rx="1" fill={DS.yellow}/>
        <rect x="55" y="70" width="90" height="80" rx="2" fill={DS.gray200} stroke={DS.navy} strokeWidth="1.5"/>
        <rect x="65" y="80" width="70" height="25" rx="1" fill="#fff" stroke={DS.gray300} strokeWidth="1"/>
        <rect x="65" y="115" width="70" height="25" rx="1" fill={DS.yellow} opacity="0.3" stroke={DS.gray300} strokeWidth="1"/>
        <rect x="45" y="150" width="110" height="15" rx="1" fill={DS.gray300} stroke={DS.navy} strokeWidth="1"/>
        <rect x="55" y="165" width="8" height="20" rx="2" fill={DS.gray500}/>
        <rect x="137" y="165" width="8" height="20" rx="2" fill={DS.gray500}/>
        <line x1="40" y1="185" x2="160" y2="185" stroke={DS.gray400} strokeWidth="2"/>
        <rect x="145" y="70" width="20" height="60" rx="1" fill={DS.blue} opacity="0.2" stroke={DS.blue} strokeWidth="1"/>
      </svg>
    ),
    "stretch-wrap": (
      <svg width={w} height={h} viewBox="0 0 200 200" style={style}>
        <ellipse cx="100" cy="170" rx="55" ry="12" fill={DS.gray200} stroke={DS.navy} strokeWidth="1.5"/>
        <rect x="95" y="50" width="10" height="120" rx="2" fill={DS.navy}/>
        <rect x="80" y="40" width="40" height="15" rx="2" fill={DS.blue} opacity="0.8"/>
        <rect x="105" y="80" width="35" height="50" rx="2" fill={DS.gray300} stroke={DS.navy} strokeWidth="1"/>
        <circle cx="122" cy="100" r="8" fill={DS.yellow} opacity="0.6" stroke={DS.navy} strokeWidth="1"/>
        <rect x="70" y="120" width="60" height="45" rx="2" fill={DS.blueLight} opacity="0.15" stroke={DS.blue} strokeWidth="1" strokeDasharray="4 2"/>
        <line x1="45" y1="182" x2="155" y2="182" stroke={DS.gray400} strokeWidth="2"/>
      </svg>
    ),
    "heat-sealer": (
      <svg width={w} height={h} viewBox="0 0 200 200" style={style}>
        <rect x="40" y="100" width="120" height="60" rx="3" fill={DS.gray200} stroke={DS.navy} strokeWidth="1.5"/>
        <rect x="40" y="50" width="120" height="55" rx="3" fill={DS.gray100} stroke={DS.navy} strokeWidth="1.5"/>
        <rect x="55" y="60" width="50" height="20" rx="1" fill="#fff" stroke={DS.gray300} strokeWidth="1"/>
        <rect x="60" y="65" width="15" height="5" rx="1" fill={DS.green}/>
        <rect x="80" y="65" width="15" height="5" rx="1" fill={DS.red}/>
        <rect x="55" y="115" width="90" height="8" rx="1" fill={DS.yellow} opacity="0.8"/>
        <rect x="55" y="135" width="90" height="8" rx="1" fill={DS.yellow} opacity="0.8"/>
        <rect x="50" y="160" width="100" height="10" rx="1" fill={DS.gray300}/>
        <line x1="40" y1="185" x2="160" y2="185" stroke={DS.gray400} strokeWidth="2"/>
      </svg>
    ),
    "bag-closer": (
      <svg width={w} height={h} viewBox="0 0 200 200" style={style}>
        <rect x="60" y="60" width="80" height="80" rx="3" fill={DS.gray200} stroke={DS.navy} strokeWidth="1.5"/>
        <rect x="70" y="70" width="60" height="25" rx="2" fill="#fff" stroke={DS.gray300} strokeWidth="1"/>
        <circle cx="85" cy="82" r="5" fill={DS.blue} opacity="0.6"/>
        <circle cx="115" cy="82" r="5" fill={DS.green}/>
        <rect x="75" y="105" width="50" height="25" rx="1" fill={DS.navy} opacity="0.1" stroke={DS.navy} strokeWidth="1"/>
        <rect x="50" y="140" width="100" height="12" rx="2" fill={DS.gray300} stroke={DS.navy} strokeWidth="1"/>
        <line x1="65" y1="152" x2="65" y2="180" stroke={DS.gray400} strokeWidth="3"/>
        <line x1="135" y1="152" x2="135" y2="180" stroke={DS.gray400} strokeWidth="3"/>
        <line x1="50" y1="185" x2="150" y2="185" stroke={DS.gray400} strokeWidth="2"/>
      </svg>
    ),
    "conveyor": (
      <svg width={w} height={h} viewBox="0 0 200 200" style={style}>
        <rect x="20" y="110" width="160" height="20" rx="2" fill={DS.gray200} stroke={DS.navy} strokeWidth="1.5"/>
        <circle cx="35" cy="135" r="10" fill={DS.gray300} stroke={DS.navy} strokeWidth="1.5"/>
        <circle cx="165" cy="135" r="10" fill={DS.gray300} stroke={DS.navy} strokeWidth="1.5"/>
        <line x1="35" y1="145" x2="35" y2="175" stroke={DS.gray400} strokeWidth="3"/>
        <line x1="165" y1="145" x2="165" y2="175" stroke={DS.gray400} strokeWidth="3"/>
        <rect x="25" y="175" width="20" height="8" rx="2" fill={DS.gray500}/>
        <rect x="155" y="175" width="20" height="8" rx="2" fill={DS.gray500}/>
        <rect x="70" y="70" width="60" height="40" rx="2" fill={DS.blue} opacity="0.2" stroke={DS.blue} strokeWidth="1" strokeDasharray="4 2"/>
        <rect x="130" y="80" width="40" height="30" rx="2" fill={DS.navy} opacity="0.8"/>
        <rect x="135" y="85" width="12" height="8" rx="1" fill={DS.green}/>
        <line x1="20" y1="183" x2="180" y2="183" stroke={DS.gray400} strokeWidth="2"/>
      </svg>
    ),
    "bulk-fill": (
      <svg width={w} height={h} viewBox="0 0 200 200" style={style}>
        <path d="M60 30 L140 30 L150 80 L50 80 Z" fill={DS.gray200} stroke={DS.navy} strokeWidth="1.5"/>
        <rect x="80" y="80" width="40" height="20" rx="1" fill={DS.navy} opacity="0.6"/>
        <rect x="70" y="100" width="60" height="60" rx="2" fill={DS.gray100} stroke={DS.navy} strokeWidth="1.5"/>
        <rect x="78" y="108" width="44" height="20" rx="1" fill="#fff" stroke={DS.gray300} strokeWidth="1"/>
        <circle cx="95" cy="118" r="4" fill={DS.green}/>
        <circle cx="110" cy="118" r="4" fill={DS.yellow}/>
        <rect x="85" y="135" width="30" height="18" rx="1" fill={DS.blue} opacity="0.15" stroke={DS.blue} strokeWidth="1"/>
        <rect x="55" y="160" width="90" height="10" rx="1" fill={DS.gray300} stroke={DS.navy} strokeWidth="1"/>
        <rect x="60" y="170" width="8" height="15" rx="2" fill={DS.gray500}/>
        <rect x="132" y="170" width="8" height="15" rx="2" fill={DS.gray500}/>
        <line x1="50" y1="185" x2="150" y2="185" stroke={DS.gray400} strokeWidth="2"/>
      </svg>
    ),
  };
  return illustrations[type] || illustrations["valve-filler"];
}

function ProductImage({ product, size = 200 }) {
  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <MachineIllustration type={product.image} size={size} />
      {product.badge && (
        <div style={{
          position: "absolute", top: 8, left: 8,
          background: DS.green, color: "#fff",
          fontSize: 10, fontWeight: 700, letterSpacing: "0.05em",
          padding: "3px 8px", textTransform: "uppercase",
        }}>
          {product.badge}
        </div>
      )}
    </div>
  );
}

// ============================================
// SHARED COMPONENTS
// ============================================

function NavBar({ currentPage, setCurrentPage, cartCount = 0 }) {
  const [megaMenuOpen, setMegaMenuOpen] = useState(null);
  const menuTimeout = useRef(null);

  const openMenu = (key) => {
    clearTimeout(menuTimeout.current);
    setMegaMenuOpen(key);
  };
  const closeMenu = () => {
    menuTimeout.current = setTimeout(() => setMegaMenuOpen(null), 150);
  };

  const NAV_CATEGORIES = ["Bag Sealers", "Bag Sewers", "Stretch Wrappers"];

  return (
    <header style={{ background: DS.navy, color: "#fff", position: "sticky", top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", height: 56 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }} onClick={() => setCurrentPage("home")}>
          <Package size={22} color={DS.yellow} />
          <span style={{ fontWeight: 800, fontSize: 17, letterSpacing: "-0.02em" }}>BAGGER DEPOT</span>
        </div>
        <nav style={{ display: "flex", gap: 0, fontSize: 13, fontWeight: 500, letterSpacing: "0.02em", height: 56 }}>
          {/* Home */}
          <span onClick={() => setCurrentPage("home")} style={{
            cursor: "pointer", padding: "0 14px", display: "flex", alignItems: "center",
            borderBottom: currentPage === "home" ? `2px solid ${DS.yellow}` : "2px solid transparent",
            color: currentPage === "home" ? DS.yellow : "#fff", transition: "all 0.2s"
          }}>Home</span>

          {/* Products - Mega Menu */}
          <div
            style={{ position: "relative", display: "flex", alignItems: "center" }}
            onMouseEnter={() => openMenu("products")}
            onMouseLeave={closeMenu}
          >
            <span onClick={() => setCurrentPage("category")} style={{
              cursor: "pointer", padding: "0 14px", display: "flex", alignItems: "center", gap: 4,
              borderBottom: currentPage === "category" ? `2px solid ${DS.yellow}` : "2px solid transparent",
              color: currentPage === "category" ? DS.yellow : "#fff", transition: "all 0.2s"
            }}>Products <ChevronDown size={13} /></span>

            {megaMenuOpen === "products" && (
              <div
                onMouseEnter={() => openMenu("products")}
                onMouseLeave={closeMenu}
                style={{
                  position: "absolute", top: 56, left: -100, background: "#fff", color: DS.dark,
                  boxShadow: "0 12px 40px rgba(0,0,0,0.15)", border: `1px solid ${DS.gray200}`,
                  padding: 32, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32,
                  minWidth: 520, zIndex: 200
                }}
              >
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: DS.gray500, letterSpacing: "0.08em", marginBottom: 12 }}>CATEGORIES</div>
                  {NAV_CATEGORIES.map(cat => (
                    <div key={cat} onClick={() => { setCurrentPage("category"); setMegaMenuOpen(null); }} style={{
                      padding: "8px 12px", cursor: "pointer", fontSize: 13, fontWeight: 600, color: DS.navy,
                      display: "flex", alignItems: "center", gap: 8, transition: "background 0.1s", borderRadius: 4
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = DS.gray50}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                    >
                      <Package size={14} color={DS.blue} /> {cat}
                    </div>
                  ))}
                  <div onClick={() => { setCurrentPage("category"); setMegaMenuOpen(null); }} style={{
                    padding: "8px 12px", cursor: "pointer", fontSize: 13, fontWeight: 600, color: DS.blue,
                    display: "flex", alignItems: "center", gap: 8, marginTop: 8
                  }}>
                    <ArrowRight size={14} /> View All Equipment
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: DS.gray500, letterSpacing: "0.08em", marginBottom: 12 }}>BRANDS</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {BRANDS.map(b => (
                      <div key={b} onClick={() => { setCurrentPage("category"); setMegaMenuOpen(null); }} style={{
                        padding: "6px 12px", cursor: "pointer", fontSize: 13, color: DS.gray700,
                        transition: "background 0.1s", borderRadius: 4
                      }}
                        onMouseEnter={e => e.currentTarget.style.background = DS.gray50}
                        onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                      >
                        {b}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Parts - Mega Menu */}
          <div
            style={{ position: "relative", display: "flex", alignItems: "center" }}
            onMouseEnter={() => openMenu("parts")}
            onMouseLeave={closeMenu}
          >
            <span onClick={() => setCurrentPage("parts")} style={{
              cursor: "pointer", padding: "0 14px", display: "flex", alignItems: "center", gap: 4,
              borderBottom: currentPage === "parts" || currentPage === "partsDetail" ? `2px solid ${DS.yellow}` : "2px solid transparent",
              color: currentPage === "parts" || currentPage === "partsDetail" ? DS.yellow : "#fff", transition: "all 0.2s"
            }}>Parts <ChevronDown size={13} /></span>

            {megaMenuOpen === "parts" && (
              <div
                onMouseEnter={() => openMenu("parts")}
                onMouseLeave={closeMenu}
                style={{
                  position: "absolute", top: 56, left: -60, background: "#fff", color: DS.dark,
                  boxShadow: "0 12px 40px rgba(0,0,0,0.15)", border: `1px solid ${DS.gray200}`,
                  padding: 24, minWidth: 280, zIndex: 200
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 700, color: DS.gray500, letterSpacing: "0.08em", marginBottom: 12 }}>PARTS BY EQUIPMENT</div>
                {PRODUCTS.slice(0, 6).map(p => (
                  <div key={p.id} onClick={() => { setCurrentPage("parts"); setMegaMenuOpen(null); }} style={{
                    padding: "8px 12px", cursor: "pointer", fontSize: 13, color: DS.gray700,
                    display: "flex", alignItems: "center", gap: 8, transition: "background 0.1s", borderRadius: 4
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = DS.gray50}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  >
                    <Wrench size={14} color={DS.blue} />
                    <span style={{ fontWeight: 500 }}>{p.name.length > 35 ? p.name.slice(0, 35) + "…" : p.name}</span>
                  </div>
                ))}
                <div onClick={() => { setCurrentPage("parts"); setMegaMenuOpen(null); }} style={{
                  padding: "8px 12px", cursor: "pointer", fontSize: 13, fontWeight: 600, color: DS.blue,
                  display: "flex", alignItems: "center", gap: 8, marginTop: 8
                }}>
                  <ArrowRight size={14} /> View All Parts
                </div>
              </div>
            )}
          </div>

          {/* Upgrades */}
          <span onClick={() => setCurrentPage("upgrades")} style={{
            cursor: "pointer", padding: "0 14px", display: "flex", alignItems: "center",
            borderBottom: currentPage === "upgrades" ? `2px solid ${DS.yellow}` : "2px solid transparent",
            color: currentPage === "upgrades" ? DS.yellow : "#fff", transition: "all 0.2s"
          }}>Upgrades</span>

          {/* Rebuilds */}
          <span onClick={() => setCurrentPage("rebuilds")} style={{
            cursor: "pointer", padding: "0 14px", display: "flex", alignItems: "center",
            borderBottom: currentPage === "rebuilds" ? `2px solid ${DS.yellow}` : "2px solid transparent",
            color: currentPage === "rebuilds" ? DS.yellow : "#fff", transition: "all 0.2s"
          }}>Rebuilds</span>

          {/* Rentals */}
          <span onClick={() => setCurrentPage("rentals")} style={{
            cursor: "pointer", padding: "0 14px", display: "flex", alignItems: "center",
            borderBottom: currentPage === "rentals" ? `2px solid ${DS.yellow}` : "2px solid transparent",
            color: currentPage === "rentals" ? DS.yellow : "#fff", transition: "all 0.2s"
          }}>Rentals</span>

          {/* Buyback */}
          <span onClick={() => setCurrentPage("buyback")} style={{
            cursor: "pointer", padding: "0 14px", display: "flex", alignItems: "center",
            borderBottom: currentPage === "buyback" ? `2px solid ${DS.yellow}` : "2px solid transparent",
            color: currentPage === "buyback" ? DS.yellow : "#fff", transition: "all 0.2s"
          }}>Buyback</span>
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Search size={18} style={{ cursor: "pointer", opacity: 0.8 }} />
          <Phone size={18} style={{ cursor: "pointer", opacity: 0.8 }} />
          <div style={{ position: "relative", cursor: "pointer" }} onClick={() => setCurrentPage("cart")}>
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span style={{
                position: "absolute", top: -6, right: -8,
                background: DS.yellow, color: DS.dark, fontSize: 10, fontWeight: 800,
                width: 16, height: 16, borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>{cartCount}</span>
            )}
          </div>
          <span onClick={() => setCurrentPage("admin")} style={{
            cursor: "pointer", fontSize: 11, fontWeight: 600,
            background: "rgba(255,255,255,0.1)", padding: "4px 10px",
            border: "1px solid rgba(255,255,255,0.2)"
          }}>ADMIN</span>
        </div>
      </div>
    </header>
  );
}

function Btn({ children, variant = "primary", onClick, style = {}, small = false }) {
  const base = {
    display: "inline-flex", alignItems: "center", gap: 6,
    fontWeight: 700, cursor: "pointer", border: "none",
    fontSize: small ? 12 : 14,
    padding: small ? "6px 14px" : "10px 22px",
    letterSpacing: "0.02em", transition: "all 0.15s",
  };
  const variants = {
    primary: { ...base, background: DS.yellow, color: DS.dark },
    secondary: { ...base, background: "transparent", color: DS.navy, border: `2px solid ${DS.navy}` },
    outline: { ...base, background: "transparent", color: DS.blue, border: `1px solid ${DS.blue}` },
    inquiry: { ...base, background: DS.blue, color: "#fff" },
    danger: { ...base, background: DS.red, color: "#fff" },
    ghost: { ...base, background: "transparent", color: DS.gray600 },
  };
  return <button style={{ ...variants[variant], ...style }} onClick={onClick}>{children}</button>;
}

function SectionTitle({ children, sub }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, color: DS.navy, margin: 0, letterSpacing: "-0.02em" }}>{children}</h2>
      {sub && <p style={{ fontSize: 13, color: DS.gray500, margin: "4px 0 0" }}>{sub}</p>}
    </div>
  );
}

function Badge({ children, color = DS.green }) {
  return (
    <span style={{
      display: "inline-block", fontSize: 10, fontWeight: 700,
      letterSpacing: "0.06em", textTransform: "uppercase",
      padding: "2px 8px", background: color, color: "#fff",
    }}>{children}</span>
  );
}

// ============================================
// CONTACT INFO MODAL (first-time Add to Quote)
// ============================================
function ContactModal({ onSubmit, onClose }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", city: "", state: "", country: "" });

  const handleSubmit = () => {
    if (!form.name || !form.email) return;
    onSubmit(form);
  };

  const inputStyle = { padding: "10px 12px", border: `1px solid ${DS.gray200}`, fontSize: 13, width: "100%", boxSizing: "border-box" };

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0, zIndex: 1000,
      background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center"
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#fff", padding: 32, maxWidth: 480, width: "100%",
        boxShadow: "0 20px 60px rgba(0,0,0,0.2)", position: "relative"
      }}>
        <button onClick={onClose} style={{ position: "absolute", top: 12, right: 12, background: "none", border: "none", cursor: "pointer" }}>
          <X size={20} color={DS.gray400} />
        </button>
        <h3 style={{ fontSize: 18, fontWeight: 800, color: DS.navy, margin: "0 0 4px" }}>Before we add to your quote...</h3>
        <p style={{ fontSize: 13, color: DS.gray500, margin: "0 0 20px" }}>Please provide your contact details so we can prepare your quote. This information is saved for the rest of your session.</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ gridColumn: "1 / -1" }}>
            <label style={{ fontSize: 11, fontWeight: 600, color: DS.gray700, marginBottom: 4, display: "block" }}>Full Name *</label>
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="John Smith" style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: 11, fontWeight: 600, color: DS.gray700, marginBottom: 4, display: "block" }}>Email *</label>
            <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="john@company.com" style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: 11, fontWeight: 600, color: DS.gray700, marginBottom: 4, display: "block" }}>Phone</label>
            <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="(512) 555-1234" style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: 11, fontWeight: 600, color: DS.gray700, marginBottom: 4, display: "block" }}>City</label>
            <input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} placeholder="Austin" style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: 11, fontWeight: 600, color: DS.gray700, marginBottom: 4, display: "block" }}>State</label>
            <input value={form.state} onChange={e => setForm({ ...form, state: e.target.value })} placeholder="TX" style={inputStyle} />
          </div>
          <div style={{ gridColumn: "1 / -1" }}>
            <label style={{ fontSize: 11, fontWeight: 600, color: DS.gray700, marginBottom: 4, display: "block" }}>Country</label>
            <input value={form.country} onChange={e => setForm({ ...form, country: e.target.value })} placeholder="United States" style={inputStyle} />
          </div>
        </div>
        <Btn onClick={handleSubmit} style={{ width: "100%", justifyContent: "center", marginTop: 20 }}>
          <Check size={16} /> Save & Add to Quote
        </Btn>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer style={{ background: DS.navy, color: "rgba(255,255,255,0.7)", padding: "48px 24px 24px", marginTop: 64 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <Package size={20} color={DS.yellow} />
            <span style={{ fontWeight: 800, fontSize: 16, color: "#fff" }}>BAGGER DEPOT</span>
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.6, maxWidth: 300 }}>
            Your trusted source for industrial bagging equipment, parts, and services. New & used machines from leading manufacturers.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
            <Phone size={14} /> <span style={{ fontSize: 12 }}>512-352-3694</span>
          </div>
        </div>
        <div>
          <h4 style={{ color: "#fff", fontSize: 13, fontWeight: 700, marginBottom: 12, letterSpacing: "0.04em" }}>EQUIPMENT</h4>
          {["Bag Sealers", "Bag Sewers", "Stretch Wrappers", "Used Baggers", "Spare Parts"].map(i => (
            <p key={i} style={{ fontSize: 12, margin: "6px 0", cursor: "pointer" }}>{i}</p>
          ))}
        </div>
        <div>
          <h4 style={{ color: "#fff", fontSize: 13, fontWeight: 700, marginBottom: 12, letterSpacing: "0.04em" }}>SERVICES</h4>
          {["Bagging Rentals", "Bagger Rebuilds", "Equipment Buyback", "Upgrades", "Parts Lookup", "Support"].map(i => (
            <p key={i} style={{ fontSize: 12, margin: "6px 0", cursor: "pointer" }}>{i}</p>
          ))}
        </div>
        <div>
          <h4 style={{ color: "#fff", fontSize: 13, fontWeight: 700, marginBottom: 12, letterSpacing: "0.04em" }}>BRANDS WE CARRY</h4>
          {BRANDS.slice(0, 6).map(b => (
            <p key={b} style={{ fontSize: 12, margin: "6px 0" }}>{b}</p>
          ))}
        </div>
      </div>
      <div style={{ maxWidth: 1280, margin: "32px auto 0", paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", justifyContent: "space-between", fontSize: 11, opacity: 0.5 }}>
        <span>&copy; 2026 BaggerDepot.com — A Choice Bagging Equipment Company</span>
        <span>Terms &middot; Privacy &middot; Shipping Policy</span>
      </div>
    </footer>
  );
}


// ============================================
// HOMEPAGE
// ============================================
function HomePage({ setCurrentPage, setSelectedProduct, addToQuote, setPartsProduct }) {
  return (
    <div>
      {/* HERO */}
      <section style={{
        background: `linear-gradient(135deg, ${DS.navy} 0%, ${DS.blue} 100%)`,
        color: "#fff", padding: "64px 24px", position: "relative", overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: 0, right: 0, bottom: 0, width: "50%",
          background: "rgba(255,255,255,0.03)",
          clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)"
        }} />
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center", position: "relative" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: DS.yellow, marginBottom: 12 }}>INDUSTRIAL BAGGING EQUIPMENT & PARTS</div>
            <h1 style={{ fontSize: 42, fontWeight: 900, lineHeight: 1.1, margin: "0 0 16px", letterSpacing: "-0.03em" }}>
              Buy, Rent, Rebuild<br />
              <span style={{ color: DS.yellow }}>& Sell Back</span>
            </h1>
            <p style={{ fontSize: 15, opacity: 0.8, lineHeight: 1.6, maxWidth: 440, margin: "0 0 28px" }}>
              New & used bagging machines, sealers, stretch wrappers, and genuine replacement parts from brands you trust.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              <Btn onClick={() => setCurrentPage("category")}>Shop Equipment <ArrowRight size={16} /></Btn>
              <Btn variant="secondary" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.4)" }}>
                Request a Quote
              </Btn>
            </div>
            <div style={{ display: "flex", gap: 24, marginTop: 32, fontSize: 12, opacity: 0.7 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Truck size={14} /> Free Freight on $10K+</span>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Shield size={14} /> 2-Year Warranty</span>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Award size={14} /> 45+ Years Experience</span>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div style={{ background: "rgba(255,255,255,0.08)", padding: 24, border: "1px solid rgba(255,255,255,0.1)" }}>
              <MachineIllustration type="bulk-fill" size={280} style={{ opacity: 0.9 }} />
            </div>
          </div>
        </div>
      </section>

      {/* QUICK LINKS BAR */}
      <section style={{ background: DS.gray50, borderBottom: `1px solid ${DS.gray200}` }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0 }}>
          {[
            { icon: <ShoppingBag size={20} />, label: "Buy Equipment", sub: "New & Used", page: "category" },
            { icon: <Clock size={20} />, label: "Bagging Rentals", sub: "Short & Long Term", page: "rentals" },
            { icon: <Wrench size={20} />, label: "Bagger Rebuilds", sub: "Like-New Performance", page: "rebuilds" },
            { icon: <BadgeDollarSign size={20} />, label: "Equipment Buyback", sub: "We Buy Used", page: "buyback" },
          ].map((item, i) => (
            <div key={i} onClick={() => setCurrentPage(item.page)} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "20px 24px",
              cursor: "pointer", borderRight: i < 3 ? `1px solid ${DS.gray200}` : "none",
              transition: "background 0.15s"
            }}>
              <div style={{ color: DS.blue }}>{item.icon}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: DS.navy }}>{item.label}</div>
                <div style={{ fontSize: 11, color: DS.gray500 }}>{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "48px 24px" }}>
        <SectionTitle sub="Browse our full selection of industrial bagging equipment">Shop by Category</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {CATEGORIES.map((cat, i) => (
            <div key={i} onClick={() => setCurrentPage("category")} style={{
              background: "#fff", border: `1px solid ${DS.gray200}`, padding: 24,
              cursor: "pointer", transition: "all 0.15s", textAlign: "center"
            }}>
              <div style={{ marginBottom: 12 }}>
                <MachineIllustration type={["heat-sealer", "bag-closer", "stretch-wrap", "packer"][i]} size={100} />
              </div>
              <div style={{ fontWeight: 700, fontSize: 14, color: DS.navy }}>{cat.name}</div>
              <div style={{ fontSize: 12, color: DS.gray500, marginTop: 4 }}>{cat.count} Products</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section style={{ background: DS.gray50, padding: "48px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <SectionTitle sub="Top-selling machines and equipment">Featured Products</SectionTitle>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {PRODUCTS.slice(0, 4).map(p => (
              <div key={p.id} style={{
                background: "#fff", border: `1px solid ${DS.gray200}`,
                transition: "all 0.15s"
              }}>
                <div onClick={() => { setSelectedProduct(p); setCurrentPage("pdp"); }} style={{ padding: 16, display: "flex", justifyContent: "center", borderBottom: `1px solid ${DS.gray100}`, position: "relative", cursor: "pointer" }}>
                  <ProductImage product={p} size={160} />
                </div>
                <div style={{ padding: "12px 16px 16px" }}>
                  <div style={{ fontSize: 11, color: DS.gray500, marginBottom: 4 }}>{p.brand}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: DS.navy, lineHeight: 1.3, minHeight: 36 }}>{p.name}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, margin: "8px 0" }}>
                    {[...Array(5)].map((_, i) => <Star key={i} size={12} fill={i < Math.floor(p.rating) ? DS.yellow : "none"} color={i < Math.floor(p.rating) ? DS.yellow : DS.gray300} />)}
                    <span style={{ fontSize: 11, color: DS.gray500, marginLeft: 4 }}>({p.reviews})</span>
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: DS.navy, margin: "8px 0" }}>${p.price.toLocaleString()}</div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <Btn small onClick={() => addToQuote(p)} style={{ flex: 1, justifyContent: "center", fontSize: 11 }}>
                      <Send size={12} /> Add to Quote
                    </Btn>
                    <Btn small variant="outline" onClick={() => { setPartsProduct(p); setCurrentPage("partsDetail"); }} style={{ justifyContent: "center", fontSize: 11 }}>
                      <Wrench size={12} /> View Parts
                    </Btn>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section style={{ padding: "40px 24px", borderTop: `1px solid ${DS.gray200}` }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: DS.gray500, letterSpacing: "0.08em", marginBottom: 20 }}>TRUSTED BRANDS WE CARRY</div>
          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 32 }}>
            {BRANDS.map(b => (
              <div key={b} style={{
                fontSize: 14, fontWeight: 800, color: DS.navy, opacity: 0.5,
                letterSpacing: "0.02em", padding: "8px 0"
              }}>{b.toUpperCase()}</div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ background: DS.blue, color: "#fff", padding: "40px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <h3 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 8px" }}>Need Help Finding the Right Equipment?</h3>
          <p style={{ fontSize: 14, opacity: 0.8, margin: "0 0 20px" }}>Our team has 45+ years of experience in bagging equipment. We'll help you find the perfect machine.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <Btn><Phone size={16} /> Call 512-352-3694</Btn>
            <Btn variant="secondary" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.4)" }}>
              <Mail size={16} /> Email Us
            </Btn>
          </div>
        </div>
      </section>
    </div>
  );
}


// ============================================
// PRODUCT DETAIL PAGE
// ============================================
function ProductDetailPage({ product, setCurrentPage, addToQuote }) {
  const [activeTab, setActiveTab] = useState("description");
  const [selectedView, setSelectedView] = useState(0);
  const p = product || PRODUCTS[0];
  const compatParts = PARTS.filter(pt => pt.compatible.includes(p.id));
  const relatedProducts = PRODUCTS.filter(rp => rp.id !== p.id).slice(0, 4);
  const specs = SPECS[p.id] || SPECS[1];

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "24px" }}>
      {/* Breadcrumb */}
      <div style={{ fontSize: 12, color: DS.gray500, marginBottom: 20, display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ cursor: "pointer" }} onClick={() => setCurrentPage("home")}>Home</span>
        <ChevronRight size={12} />
        <span style={{ cursor: "pointer" }} onClick={() => setCurrentPage("category")}>{p.category}</span>
        <ChevronRight size={12} />
        <span style={{ color: DS.navy, fontWeight: 600 }}>{p.name}</span>
      </div>

      {/* MAIN PRODUCT SECTION */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginBottom: 48 }}>
        {/* Gallery */}
        <div>
          <div style={{
            background: DS.gray50, border: `1px solid ${DS.gray200}`,
            display: "flex", justifyContent: "center", alignItems: "center",
            padding: 32, minHeight: 360, position: "relative"
          }}>
            <MachineIllustration type={p.image} size={300} />
            {p.badge && (
              <div style={{ position: "absolute", top: 12, left: 12 }}>
                <Badge color={DS.green}>{p.badge}</Badge>
              </div>
            )}
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            {["Front", "Side", "Back", "Detail"].map((view, i) => (
              <div key={i} onClick={() => setSelectedView(i)} style={{
                flex: 1, padding: 8, background: DS.gray50,
                border: `2px solid ${selectedView === i ? DS.blue : DS.gray200}`,
                cursor: "pointer", textAlign: "center", fontSize: 10, color: DS.gray500,
                transition: "all 0.15s"
              }}>
                <MachineIllustration type={p.image} size={60} />
                <div style={{ marginTop: 4 }}>{view} View</div>
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div style={{ fontSize: 12, color: DS.gray500, marginBottom: 4 }}>{p.brand} &middot; SKU: {p.sku}</div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: DS.navy, margin: "0 0 8px", lineHeight: 1.2, letterSpacing: "-0.02em" }}>{p.name}</h1>

          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <div style={{ display: "flex", gap: 2 }}>
              {[...Array(5)].map((_, i) => <Star key={i} size={14} fill={i < Math.floor(p.rating) ? DS.yellow : "none"} color={i < Math.floor(p.rating) ? DS.yellow : DS.gray300} />)}
            </div>
            <span style={{ fontSize: 13, color: DS.gray600 }}>{p.rating} ({p.reviews} reviews)</span>
          </div>

          {p.condition === "Used" && (
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: DS.greenLight, padding: "6px 12px", marginBottom: 16 }}>
              <Shield size={14} color={DS.green} />
              <span style={{ fontSize: 12, fontWeight: 700, color: DS.green }}>USED</span>
              <span style={{ fontSize: 11, color: DS.gray600 }}>&mdash; Inspected, Tested & Warrantied</span>
            </div>
          )}

          <div style={{ fontSize: 32, fontWeight: 900, color: DS.navy, margin: "12px 0" }}>
            ${p.price.toLocaleString()}
            <span style={{ fontSize: 13, fontWeight: 400, color: DS.gray500, marginLeft: 8 }}>USD</span>
          </div>

          <p style={{ fontSize: 14, color: DS.gray600, lineHeight: 1.7, margin: "0 0 20px" }}>
            The {p.name} is a high-performance industrial {p.category.toLowerCase().replace('s','')} designed for demanding production environments. Engineered for reliability, this unit delivers consistent throughput with minimal downtime. Built with heavy-gauge steel construction and precision components.
          </p>

          {/* SINGLE CTA: Add to Quote */}
          <Btn onClick={() => addToQuote(p)} style={{ width: "100%", justifyContent: "center" }}>
            <Send size={16} /> Add to Quote
          </Btn>

          <Btn variant="outline" style={{ width: "100%", justifyContent: "center", marginTop: 10 }}>
            <MessageSquare size={16} /> Have Questions? Contact Us
          </Btn>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 20 }}>
            {[
              { icon: <Truck size={14} />, text: "Ships within 5–10 business days" },
              { icon: <Shield size={14} />, text: "2-Year Parts & Labor Warranty" },
              { icon: <RefreshCw size={14} />, text: "30-Day Return Policy" },
              { icon: <Phone size={14} />, text: "Expert Tech Support" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: DS.gray600 }}>
                <span style={{ color: DS.blue }}>{item.icon}</span> {item.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TABS */}
      <div style={{ borderBottom: `2px solid ${DS.gray200}`, display: "flex", gap: 0, marginBottom: 24 }}>
        {["description", "specifications", "reviews"].map(tab => (
          <div key={tab} onClick={() => setActiveTab(tab)} style={{
            padding: "12px 24px", cursor: "pointer", fontSize: 13, fontWeight: 700,
            color: activeTab === tab ? DS.navy : DS.gray500,
            borderBottom: activeTab === tab ? `2px solid ${DS.blue}` : "2px solid transparent",
            marginBottom: -2, letterSpacing: "0.02em", textTransform: "uppercase",
            transition: "all 0.15s"
          }}>{tab}</div>
        ))}
      </div>

      {activeTab === "description" && (
        <div style={{ fontSize: 14, color: DS.gray700, lineHeight: 1.8, maxWidth: 800, marginBottom: 48 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: DS.navy, marginBottom: 12 }}>Machine Description</h3>
          <p>The {p.name} represents the pinnacle of {p.brand}'s engineering excellence in the {p.category.toLowerCase()} category. Designed for high-throughput industrial operations, this machine delivers consistent, reliable performance in the most demanding environments.</p>
          <p style={{ marginTop: 12 }}>Key features include an Allen-Bradley PLC control system for precise operation, integrated dust collection achieving 99.7% efficiency, and 304 stainless steel material contact surfaces for superior hygiene and durability.</p>
          <p style={{ marginTop: 12 }}>This unit is compatible with a wide range of bag sizes and materials, making it versatile enough to handle various product types from fine powders to coarse aggregates.</p>
        </div>
      )}

      {activeTab === "specifications" && (
        <div style={{ marginBottom: 48 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: DS.navy, marginBottom: 16 }}>Technical Specifications</h3>
          <table style={{ width: "100%", maxWidth: 700, borderCollapse: "collapse" }}>
            <tbody>
              {specs.map(([label, value], i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${DS.gray200}` }}>
                  <td style={{ padding: "10px 16px", fontSize: 13, fontWeight: 600, color: DS.navy, background: i % 2 === 0 ? DS.gray50 : "#fff", width: "40%" }}>{label}</td>
                  <td style={{ padding: "10px 16px", fontSize: 13, color: DS.gray700, background: i % 2 === 0 ? DS.gray50 : "#fff" }}>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "reviews" && (
        <div style={{ marginBottom: 48, maxWidth: 700 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: DS.navy, marginBottom: 16 }}>Customer Reviews</h3>
          {[
            { author: "Mike T. — Acme Materials", rating: 5, text: "This machine has been running non-stop for 6 months with zero issues. Throughput matches spec exactly. Excellent build quality.", date: "Nov 2024" },
            { author: "Sarah K. — Midwest Grain", rating: 4, text: "Solid machine, great value. PLC controls are intuitive. Only minor gripe is the manual could be more detailed. Support team was very responsive.", date: "Oct 2024" },
            { author: "Dave R. — Pacific Cement", rating: 5, text: "Second unit we've purchased. Consistent performance, and the integrated dust collection is a game changer for our facility.", date: "Sep 2024" },
          ].map((r, i) => (
            <div key={i} style={{ padding: "16px 0", borderBottom: `1px solid ${DS.gray200}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <div style={{ display: "flex", gap: 2 }}>
                  {[...Array(5)].map((_, j) => <Star key={j} size={12} fill={j < r.rating ? DS.yellow : "none"} color={j < r.rating ? DS.yellow : DS.gray300} />)}
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: DS.navy }}>{r.author}</span>
                <span style={{ fontSize: 11, color: DS.gray400 }}>{r.date}</span>
              </div>
              <p style={{ fontSize: 13, color: DS.gray700, lineHeight: 1.6, margin: 0 }}>{r.text}</p>
            </div>
          ))}
        </div>
      )}

      {/* COMPATIBLE REPLACEMENT PARTS */}
      <section style={{ background: DS.gray50, border: `1px solid ${DS.gray200}`, padding: 32, marginBottom: 48 }}>
        <SectionTitle sub={`Genuine replacement parts compatible with ${p.name}`}>Compatible Replacement Parts</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {compatParts.map(part => (
            <div key={part.id} style={{ background: "#fff", border: `1px solid ${DS.gray200}`, padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 12, background: DS.gray50, padding: 12 }}>
                <svg width="80" height="80" viewBox="0 0 80 80">
                  <rect x="10" y="10" width="60" height="60" rx="4" fill={DS.gray200} stroke={DS.navy} strokeWidth="1"/>
                  <circle cx="40" cy="35" r="12" fill={DS.blue} opacity="0.2" stroke={DS.blue} strokeWidth="1"/>
                  <rect x="25" y="52" width="30" height="8" rx="2" fill={DS.gray400}/>
                </svg>
              </div>
              <div style={{ fontSize: 10, color: DS.gray400, marginBottom: 2 }}>SKU: {part.sku}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: DS.navy, marginBottom: 6, lineHeight: 1.3 }}>{part.name}</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 16, fontWeight: 800, color: DS.navy }}>${part.price}</span>
                <Btn small>Add to Cart</Btn>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RELATED */}
      <section style={{ marginBottom: 48 }}>
        <SectionTitle sub="Similar equipment you may be interested in">You Might Also Like</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {relatedProducts.map(rp => (
            <div key={rp.id} onClick={() => { }} style={{
              background: "#fff", border: `1px solid ${DS.gray200}`, cursor: "pointer"
            }}>
              <div style={{ padding: 12, display: "flex", justifyContent: "center", borderBottom: `1px solid ${DS.gray100}`, position: "relative" }}>
                <ProductImage product={rp} size={120} />
              </div>
              <div style={{ padding: "10px 12px 14px" }}>
                <div style={{ fontSize: 10, color: DS.gray500 }}>{rp.brand}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: DS.navy, lineHeight: 1.3, minHeight: 30 }}>{rp.name}</div>
                <div style={{ fontSize: 15, fontWeight: 800, color: DS.navy, marginTop: 6 }}>${rp.price.toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}


// ============================================
// CATEGORY PAGE
// ============================================
function CategoryPage({ setCurrentPage, setSelectedProduct, addToQuote, setPartsProduct }) {
  const [condition, setCondition] = useState("All");
  const [brand, setBrand] = useState("All");
  const [category, setCategory] = useState("All");

  const filtered = PRODUCTS.filter(p => {
    if (condition !== "All" && p.condition !== condition) return false;
    if (brand !== "All" && p.brand !== brand) return false;
    if (category !== "All" && p.category !== category) return false;
    return true;
  });

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "24px" }}>
      <div style={{ fontSize: 12, color: DS.gray500, marginBottom: 16, display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ cursor: "pointer" }} onClick={() => setCurrentPage("home")}>Home</span>
        <ChevronRight size={12} />
        <span style={{ fontWeight: 600, color: DS.navy }}>All Equipment</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 24 }}>
        {/* Sidebar Filters */}
        <aside style={{ background: "#fff", border: `1px solid ${DS.gray200}`, padding: 20, alignSelf: "start" }}>
          <h3 style={{ fontSize: 14, fontWeight: 800, color: DS.navy, margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}>
            <Filter size={16} /> Filters
          </h3>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: DS.gray700, marginBottom: 8, letterSpacing: "0.04em" }}>CATEGORY</div>
            {["All", ...CATEGORIES.map(c => c.name)].map(c => (
              <label key={c} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: DS.gray700, padding: "4px 0", cursor: "pointer" }}>
                <input type="radio" name="cat" checked={category === c} onChange={() => setCategory(c)} style={{ accentColor: DS.blue }} />
                {c}
              </label>
            ))}
          </div>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: DS.gray700, marginBottom: 8, letterSpacing: "0.04em" }}>CONDITION</div>
            {["All", "New", "Used"].map(c => (
              <label key={c} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: DS.gray700, padding: "4px 0", cursor: "pointer" }}>
                <input type="radio" name="cond" checked={condition === c} onChange={() => setCondition(c)} style={{ accentColor: DS.blue }} />
                {c}
              </label>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: DS.gray700, marginBottom: 8, letterSpacing: "0.04em" }}>BRAND</div>
            {["All", ...BRANDS.slice(0, 7)].map(b => (
              <label key={b} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: DS.gray700, padding: "4px 0", cursor: "pointer" }}>
                <input type="radio" name="brand" checked={brand === b} onChange={() => setBrand(b)} style={{ accentColor: DS.blue }} />
                {b}
              </label>
            ))}
          </div>
        </aside>

        {/* Product Grid */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <span style={{ fontSize: 13, color: DS.gray500 }}>{filtered.length} products found</span>
            <select style={{ fontSize: 12, padding: "6px 12px", border: `1px solid ${DS.gray200}`, color: DS.gray700 }}>
              <option>Sort by: Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest First</option>
            </select>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {filtered.map(p => (
              <div key={p.id} style={{ background: "#fff", border: `1px solid ${DS.gray200}`, transition: "all 0.15s" }}>
                <div onClick={() => { setSelectedProduct(p); setCurrentPage("pdp"); }}
                  style={{ padding: 16, display: "flex", justifyContent: "center", borderBottom: `1px solid ${DS.gray100}`, cursor: "pointer", position: "relative" }}>
                  <ProductImage product={p} size={150} />
                </div>
                <div style={{ padding: "12px 16px 16px" }}>
                  <div style={{ fontSize: 11, color: DS.gray500 }}>{p.brand} &middot; {p.condition}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: DS.navy, lineHeight: 1.3, minHeight: 36, marginTop: 4 }}>{p.name}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, margin: "6px 0" }}>
                    {[...Array(5)].map((_, i) => <Star key={i} size={11} fill={i < Math.floor(p.rating) ? DS.yellow : "none"} color={i < Math.floor(p.rating) ? DS.yellow : DS.gray300} />)}
                    <span style={{ fontSize: 10, color: DS.gray400 }}>({p.reviews})</span>
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: DS.navy, margin: "8px 0" }}>${p.price.toLocaleString()}</div>

                  <div style={{ display: "flex", gap: 6 }}>
                    <Btn small onClick={() => addToQuote(p)} style={{ flex: 1, justifyContent: "center", fontSize: 11 }}>
                      <Send size={12} /> Add to Quote
                    </Btn>
                    <Btn small variant="outline" onClick={() => { setPartsProduct(p); setCurrentPage("partsDetail"); }} style={{ justifyContent: "center", fontSize: 11 }}>
                      <Wrench size={12} /> View Parts
                    </Btn>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


// ============================================
// PARTS LISTING PAGE
// ============================================
function PartsPage({ setCurrentPage, setPartsProduct }) {
  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "24px" }}>
      <div style={{ fontSize: 12, color: DS.gray500, marginBottom: 16, display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ cursor: "pointer" }} onClick={() => setCurrentPage("home")}>Home</span>
        <ChevronRight size={12} />
        <span style={{ fontWeight: 600, color: DS.navy }}>Parts</span>
      </div>

      <SectionTitle sub="Find genuine replacement parts by selecting your equipment">Replacement Parts</SectionTitle>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
        {PRODUCTS.map(p => {
          const partCount = PARTS.filter(pt => pt.compatible.includes(p.id)).length;
          return (
            <div key={p.id} style={{
              background: "#fff", border: `1px solid ${DS.gray200}`, transition: "all 0.15s",
              cursor: "pointer"
            }} onClick={() => { setPartsProduct(p); setCurrentPage("partsDetail"); }}>
              <div style={{ padding: 20, display: "flex", justifyContent: "center", borderBottom: `1px solid ${DS.gray100}` }}>
                <MachineIllustration type={p.image} size={140} />
              </div>
              <div style={{ padding: "16px 20px" }}>
                <div style={{ fontSize: 11, color: DS.gray500, marginBottom: 4 }}>{p.brand}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: DS.navy, lineHeight: 1.3, marginBottom: 8 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: DS.gray500, marginBottom: 12 }}>{partCount} replacement part{partCount !== 1 ? "s" : ""} available</div>
                <Btn small style={{ width: "100%", justifyContent: "center" }}>
                  <Wrench size={14} /> View Parts
                </Btn>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


// ============================================
// PARTS DETAIL PAGE (for a specific machine)
// ============================================
function PartsDetailPage({ machine, setCurrentPage, addPartToCart }) {
  const p = machine || PRODUCTS[0];
  const compatParts = PARTS.filter(pt => pt.compatible.includes(p.id));

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "24px" }}>
      {/* Breadcrumb */}
      <div style={{ fontSize: 12, color: DS.gray500, marginBottom: 20, display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ cursor: "pointer" }} onClick={() => setCurrentPage("home")}>Home</span>
        <ChevronRight size={12} />
        <span style={{ cursor: "pointer" }} onClick={() => setCurrentPage("parts")}>Parts</span>
        <ChevronRight size={12} />
        <span style={{ color: DS.navy, fontWeight: 600 }}>{p.name}</span>
      </div>

      {/* Machine Header - informational only, no CTA for the machine itself */}
      <div style={{
        background: DS.gray50, border: `1px solid ${DS.gray200}`, padding: 24,
        display: "flex", gap: 24, alignItems: "center", marginBottom: 32
      }}>
        <div style={{ background: "#fff", border: `1px solid ${DS.gray200}`, padding: 16, flexShrink: 0 }}>
          <MachineIllustration type={p.image} size={120} />
        </div>
        <div>
          <div style={{ fontSize: 11, color: DS.gray500, marginBottom: 4 }}>{p.brand} &middot; SKU: {p.sku}</div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: DS.navy, margin: "0 0 6px", letterSpacing: "-0.02em" }}>
            Replacement Parts for {p.name}
          </h1>
          <p style={{ fontSize: 13, color: DS.gray600, margin: 0, lineHeight: 1.6 }}>
            Browse all genuine replacement parts compatible with this machine. All parts are verified for fit and performance.
          </p>
        </div>
      </div>

      {/* Parts Grid */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: DS.navy }}>{compatParts.length} Parts Available</span>
        <select style={{ fontSize: 12, padding: "6px 12px", border: `1px solid ${DS.gray200}`, color: DS.gray700 }}>
          <option>Sort by: Name</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>

      {compatParts.length === 0 ? (
        <div style={{ textAlign: "center", padding: 48, color: DS.gray500 }}>
          <Wrench size={48} color={DS.gray300} />
          <p style={{ marginTop: 12, fontSize: 15 }}>No replacement parts found for this equipment.</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {compatParts.map(part => (
            <div key={part.id} style={{ background: "#fff", border: `1px solid ${DS.gray200}`, padding: 20, transition: "all 0.15s" }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 16, background: DS.gray50, padding: 16 }}>
                <svg width="100" height="100" viewBox="0 0 100 100">
                  <rect x="10" y="10" width="80" height="80" rx="6" fill={DS.gray200} stroke={DS.navy} strokeWidth="1"/>
                  <circle cx="50" cy="42" r="16" fill={DS.blue} opacity="0.2" stroke={DS.blue} strokeWidth="1"/>
                  <rect x="30" y="65" width="40" height="10" rx="3" fill={DS.gray400}/>
                </svg>
              </div>
              <div style={{ fontSize: 10, color: DS.gray400, marginBottom: 4 }}>SKU: {part.sku}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: DS.navy, marginBottom: 4, lineHeight: 1.3 }}>{part.name}</div>
              <div style={{ fontSize: 12, color: DS.gray500, marginBottom: 12 }}>
                Fits: {PRODUCTS.filter(pr => part.compatible.includes(pr.id)).map(pr => pr.brand).join(", ")}
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 20, fontWeight: 900, color: DS.navy }}>${part.price}</span>
                <Btn small onClick={() => addPartToCart(part)}>
                  <ShoppingCart size={12} /> Add to Cart
                </Btn>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


// ============================================
// CART PAGE (Split: Quote Requests + Parts)
// ============================================
function CartPage({ quoteItems, partsItems, removeQuoteItem, removePartItem, setCurrentPage, contactInfo }) {
  const quoteTotal = quoteItems.reduce((s, item) => s + item.price, 0);
  const partsTotal = partsItems.reduce((s, item) => s + item.price * (item.qty || 1), 0);
  const totalItems = quoteItems.length + partsItems.length;

  if (totalItems === 0) {
    return (
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "64px 24px", textAlign: "center" }}>
        <ShoppingCart size={48} color={DS.gray300} />
        <h2 style={{ fontSize: 22, fontWeight: 700, color: DS.navy, marginTop: 16 }}>Your cart is empty</h2>
        <p style={{ color: DS.gray500, fontSize: 14 }}>Browse our equipment catalog to find what you need.</p>
        <Btn onClick={() => setCurrentPage("category")} style={{ marginTop: 16 }}>Shop Equipment</Btn>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "24px" }}>
      <h1 style={{ fontSize: 24, fontWeight: 800, color: DS.navy, marginBottom: 24 }}>Your Cart</h1>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 32 }}>
        <div>
          {/* Quote Requests Section */}
          {quoteItems.length > 0 && (
            <div style={{ marginBottom: 32 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                <Send size={18} color={DS.blue} />
                <h2 style={{ fontSize: 18, fontWeight: 700, color: DS.navy, margin: 0 }}>Quote Requests</h2>
                <span style={{ fontSize: 12, background: DS.blue, color: "#fff", padding: "2px 8px", fontWeight: 600, marginLeft: 4 }}>{quoteItems.length}</span>
              </div>
              {contactInfo && (
                <div style={{ background: "#EFF6FF", border: `1px solid #BFDBFE`, padding: "10px 16px", marginBottom: 12, display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: DS.blue }}>
                  <User size={14} />
                  <span>Quote for: <strong>{contactInfo.name}</strong> &middot; {contactInfo.email}</span>
                </div>
              )}
              {quoteItems.map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 16, padding: "16px 0", borderBottom: `1px solid ${DS.gray200}` }}>
                  <div style={{ background: DS.gray50, padding: 8, border: `1px solid ${DS.gray200}`, flexShrink: 0 }}>
                    <MachineIllustration type={item.image} size={80} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: DS.navy }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: DS.gray500, marginTop: 2 }}>{item.brand} &middot; SKU: {item.sku}</div>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#EFF6FF", padding: "3px 8px", marginTop: 6, fontSize: 11, color: DS.blue, fontWeight: 600 }}>
                      <Send size={12} /> Quote Request
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: DS.navy, marginTop: 8 }}>${item.price.toLocaleString()}</div>
                  </div>
                  <button onClick={() => removeQuoteItem(i)} style={{ background: "none", border: "none", cursor: "pointer", color: DS.gray400, alignSelf: "flex-start" }}>
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Parts Section */}
          {partsItems.length > 0 && (
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                <Wrench size={18} color={DS.green} />
                <h2 style={{ fontSize: 18, fontWeight: 700, color: DS.navy, margin: 0 }}>Parts</h2>
                <span style={{ fontSize: 12, background: DS.green, color: "#fff", padding: "2px 8px", fontWeight: 600, marginLeft: 4 }}>{partsItems.length}</span>
              </div>
              {partsItems.map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 16, padding: "16px 0", borderBottom: `1px solid ${DS.gray200}` }}>
                  <div style={{ background: DS.gray50, padding: 8, border: `1px solid ${DS.gray200}`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", width: 80, height: 80 }}>
                    <svg width="50" height="50" viewBox="0 0 80 80">
                      <rect x="10" y="10" width="60" height="60" rx="4" fill={DS.gray200} stroke={DS.navy} strokeWidth="1"/>
                      <circle cx="40" cy="35" r="12" fill={DS.blue} opacity="0.2" stroke={DS.blue} strokeWidth="1"/>
                      <rect x="25" y="52" width="30" height="8" rx="2" fill={DS.gray400}/>
                    </svg>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: DS.navy }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: DS.gray500, marginTop: 2 }}>SKU: {item.sku}</div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: DS.navy, marginTop: 8 }}>${item.price}</div>
                  </div>
                  <button onClick={() => removePartItem(i)} style={{ background: "none", border: "none", cursor: "pointer", color: DS.gray400, alignSelf: "flex-start" }}>
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar Summary */}
        <div style={{ background: DS.gray50, border: `1px solid ${DS.gray200}`, padding: 24, alignSelf: "start" }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: DS.navy, margin: "0 0 16px" }}>Order Summary</h3>

          {quoteItems.length > 0 && (
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: DS.gray600, marginBottom: 8 }}>
              <span>Quote Requests ({quoteItems.length})</span><span>${quoteTotal.toLocaleString()}</span>
            </div>
          )}
          {partsItems.length > 0 && (
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: DS.gray600, marginBottom: 8 }}>
              <span>Parts ({partsItems.length})</span><span>${partsTotal.toLocaleString()}</span>
            </div>
          )}

          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: DS.gray600, marginBottom: 8 }}>
            <span>Shipping</span><span>{(quoteTotal + partsTotal) >= 10000 ? <span style={{ color: DS.green, fontWeight: 600 }}>FREE</span> : "Calculated at checkout"}</span>
          </div>

          <div style={{ borderTop: `1px solid ${DS.gray300}`, paddingTop: 12, marginTop: 12, display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 800, color: DS.navy }}>
            <span>Total</span><span>${(quoteTotal + partsTotal).toLocaleString()}</span>
          </div>

          {quoteItems.length > 0 && (
            <Btn variant="inquiry" style={{ width: "100%", justifyContent: "center", marginTop: 16 }}>
              <Send size={14} /> Submit Quote Request
            </Btn>
          )}

          {partsItems.length > 0 && (
            <Btn style={{ width: "100%", justifyContent: "center", marginTop: 8 }}>
              Checkout Parts
            </Btn>
          )}

          <p style={{ fontSize: 11, color: DS.gray500, marginTop: 12, lineHeight: 1.5, textAlign: "center" }}>
            Quote requests will be reviewed by our team. Parts orders require payment at checkout.
          </p>
        </div>
      </div>
    </div>
  );
}


// ============================================
// ADMIN HELPER: Inline Tab Bar
// ============================================
function AdminTabs({ tabs, active, onSelect }) {
  return (
    <div style={{ display: "flex", gap: 0, borderBottom: `2px solid ${DS.gray200}`, marginBottom: 20 }}>
      {tabs.map(t => (
        <div key={t} onClick={() => onSelect(t)} style={{
          padding: "10px 18px", cursor: "pointer", fontSize: 12, fontWeight: 700,
          color: active === t ? DS.navy : DS.gray500,
          borderBottom: active === t ? `2px solid ${DS.blue}` : "2px solid transparent",
          marginBottom: -2, letterSpacing: "0.02em", transition: "all 0.15s",
          whiteSpace: "nowrap"
        }}>{t}</div>
      ))}
    </div>
  );
}

// ============================================
// ADMIN MOCK DATA
// ============================================
const OFFERING_TABS = ["Used Equipment", "New Equipment", "Upgrades", "Rebuilds", "Rentals", "Buyback"];
const CUSTOMER_TABS = ["Parts", ...OFFERING_TABS];

const MOCK_REQUESTS = {
  "Used Equipment": [
    { id: "REQ-001", name: "Mike Torres", email: "mike@acmematerials.com", phone: "(512) 555-1201", company: "Acme Materials Co.", city: "Austin", state: "TX", product: "St. Regis 800 Packer System", date: "2025-03-01", status: "New" },
    { id: "REQ-002", name: "Sarah Kim", email: "skim@midwestgrain.com", phone: "(316) 555-8844", company: "Midwest Grain Supply", city: "Wichita", state: "KS", product: "MHE Industrial Bag Closer", date: "2025-02-28", status: "Flyer Sent" },
    { id: "REQ-003", name: "Dave Reeves", email: "dreeves@paccement.com", phone: "(503) 555-3390", company: "Pacific Cement LLC", city: "Portland", state: "OR", product: "H.L. Stoker Bulk Bag Filling Station", date: "2025-02-25", status: "New" },
  ],
  "New Equipment": [
    { id: "REQ-010", name: "Lisa Tran", email: "ltran@gulfagg.com", phone: "(713) 555-6122", company: "Gulf Coast Aggregates", city: "Houston", state: "TX", product: "Taylor Products Model L-100", date: "2025-03-03", status: "New" },
    { id: "REQ-011", name: "James Morton", email: "jmorton@nepkg.com", phone: "(617) 555-4401", company: "Northeast Packaging", city: "Boston", state: "MA", product: "PSI Stretch Wrapper SW-200", date: "2025-03-01", status: "Quote Sent" },
  ],
  "Upgrades": [
    { id: "REQ-020", name: "Carlos Vega", email: "cvega@sunbelt.com", phone: "(480) 555-7788", company: "Sunbelt Processing", city: "Phoenix", state: "AZ", product: "PLC Modernization — St. Regis 800", date: "2025-02-27", status: "New" },
  ],
  "Rebuilds": [
    { id: "REQ-030", name: "Tom Whalen", email: "twhalen@rockymt.com", phone: "(303) 555-9012", company: "Rocky Mountain Feed", city: "Denver", state: "CO", product: "Rebuild — Chantland 4200 OMB", date: "2025-02-20", status: "Assessment Scheduled" },
  ],
  "Rentals": [
    { id: "REQ-040", name: "Amy Nguyen", email: "anguyen@seasonpak.com", phone: "(916) 555-3344", company: "Season Pack Inc.", city: "Sacramento", state: "CA", product: "Rental — Bag Sealer (3 months)", date: "2025-03-02", status: "New" },
  ],
  "Buyback": [
    { id: "REQ-050", name: "Robert Hale", email: "rhale@centralfeed.com", phone: "(405) 555-2211", company: "Central Feed & Grain", city: "Oklahoma City", state: "OK", product: "Buyback — Durant CB-300 Conveyor", date: "2025-02-18", status: "Evaluation Pending" },
  ],
};

const MOCK_QUOTES = {
  "Used Equipment": [
    { id: "QT-001", requestId: "REQ-001", customer: "Acme Materials Co.", product: "St. Regis 800 Packer System", amount: 4200, sentDate: "2025-03-02", status: "Pending", validUntil: "2025-04-01" },
    { id: "QT-002", requestId: "REQ-002", customer: "Midwest Grain Supply", product: "MHE Industrial Bag Closer", amount: 1800, sentDate: "2025-03-01", status: "Accepted", validUntil: "2025-03-31" },
  ],
  "New Equipment": [
    { id: "QT-010", requestId: "REQ-011", customer: "Northeast Packaging", product: "PSI Stretch Wrapper SW-200", amount: 6700, sentDate: "2025-03-02", status: "Pending", validUntil: "2025-04-01" },
  ],
  "Upgrades": [
    { id: "QT-020", requestId: "REQ-020", customer: "Sunbelt Processing", product: "PLC Modernization — St. Regis 800", amount: 3500, sentDate: "2025-02-28", status: "Pending", validUntil: "2025-03-30" },
  ],
  "Rebuilds": [],
  "Rentals": [],
  "Buyback": [],
};

const MOCK_MACHINE_ORDERS = {
  "Used Equipment": [
    { id: "MO-001", customer: "Midwest Grain Supply", product: "MHE Industrial Bag Closer", quoteId: "QT-002", amount: 1800, invoiceDate: "2025-03-03", status: "Invoice Sent", advancePaid: true },
  ],
  "New Equipment": [],
  "Upgrades": [],
  "Rebuilds": [],
  "Rentals": [],
  "Buyback": [],
};

const MOCK_CUSTOMERS_BY_TYPE = {
  "Parts": [
    { company: "Acme Materials Co.", contact: "mike@acmematerials.com", orders: 8, totalSpent: 2450, lastOrder: "2025-03-05" },
    { company: "Pacific Cement LLC", contact: "dreeves@paccement.com", orders: 3, totalSpent: 890, lastOrder: "2025-02-20" },
  ],
  "Used Equipment": [
    { company: "Midwest Grain Supply", contact: "skim@midwestgrain.com", orders: 2, totalSpent: 6000, lastOrder: "2025-03-03" },
    { company: "Acme Materials Co.", contact: "mike@acmematerials.com", orders: 1, totalSpent: 4200, lastOrder: "2025-03-01" },
  ],
  "New Equipment": [
    { company: "Northeast Packaging", contact: "jmorton@nepkg.com", orders: 1, totalSpent: 15800, lastOrder: "2025-01-15" },
    { company: "Gulf Coast Aggregates", contact: "ltran@gulfagg.com", orders: 3, totalSpent: 28100, lastOrder: "2025-02-10" },
  ],
  "Upgrades": [
    { company: "Sunbelt Processing", contact: "cvega@sunbelt.com", orders: 1, totalSpent: 3500, lastOrder: "2025-02-28" },
  ],
  "Rebuilds": [
    { company: "Rocky Mountain Feed", contact: "twhalen@rockymt.com", orders: 1, totalSpent: 7200, lastOrder: "2024-11-10" },
  ],
  "Rentals": [
    { company: "Season Pack Inc.", contact: "anguyen@seasonpak.com", orders: 2, totalSpent: 4800, lastOrder: "2025-03-02" },
  ],
  "Buyback": [
    { company: "Central Feed & Grain", contact: "rhale@centralfeed.com", orders: 1, totalSpent: 2200, lastOrder: "2025-02-18" },
  ],
};

const MOCK_USED_INVENTORY = [
  { sku: "UE-001", name: "St. Regis 800 Packer System", brand: "St. Regis", city: "Austin", state: "TX", locationType: "Warehouse", status: "In Stock", image: "packer", brochure: true, addedDate: "2025-01-15" },
  { sku: "UE-002", name: "MHE Industrial Bag Closer", brand: "MHE", city: "Dover", state: "DE", locationType: "Seller Location", status: "Shipped", image: "bag-closer", brochure: true, addedDate: "2025-02-01" },
  { sku: "UE-003", name: "H.L. Stoker Bulk Bag Filling Station", brand: "H.L. Stoker", city: "Taylor", state: "TX", locationType: "Warehouse", status: "In Stock", image: "bulk-fill", brochure: true, addedDate: "2025-02-10" },
  { sku: "UE-004", name: "Chantland 3100 Open Mouth Bagger", brand: "Chantland", city: "Chicago", state: "IL", locationType: "Seller Location", status: "Delivered", image: "open-mouth", brochure: false, addedDate: "2024-12-20" },
];


// ============================================
// ADMIN DASHBOARD
// ============================================
function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("catalog");
  const [dragOver, setDragOver] = useState(null);

  // Sub-tabs for various sections
  const [requestsTab, setRequestsTab] = useState("Used Equipment");
  const [usedEquipView, setUsedEquipView] = useState("list");
  const [usedStatusFilter, setUsedStatusFilter] = useState("All");

  const sidebarSections = [
    { header: "ORDERS", items: [
      { key: "partsOrders", icon: <ShoppingBag size={16} />, label: "Parts Orders" },
      { key: "requests", icon: <MessageSquare size={16} />, label: "Requests" },
    ]},
    { header: "STORE", items: [
      { key: "catalog", icon: <Package size={16} />, label: "Catalog" },
      { key: "inventory", icon: <Database size={16} />, label: "Inventory & SKUs" },
      { key: "relationships", icon: <Link2 size={16} />, label: "Product Links" },
      { key: "categories", icon: <Tag size={16} />, label: "Categories & Tags" },
    ]},
  ];

  // Action labels per offering type for request rows
  const requestActions = {
    "Used Equipment": [{ label: "Preview Flyer", icon: <Eye size={13} /> }, { label: "Send Flyer", icon: <Send size={13} /> }],
    "New Equipment": [{ label: "Preview Spec Sheet", icon: <Eye size={13} /> }, { label: "Send Spec Sheet", icon: <Send size={13} /> }],
    "Upgrades": [{ label: "Preview Assessment", icon: <Eye size={13} /> }, { label: "Send Proposal", icon: <Send size={13} /> }],
    "Rebuilds": [{ label: "Schedule Assessment", icon: <Clock size={13} /> }, { label: "Send Estimate", icon: <Send size={13} /> }],
    "Rentals": [{ label: "Check Availability", icon: <Package size={13} /> }, { label: "Send Agreement", icon: <Send size={13} /> }],
    "Buyback": [{ label: "Request Photos", icon: <Eye size={13} /> }, { label: "Send Valuation", icon: <Send size={13} /> }],
  };

  return (
    <div style={{ display: "flex", minHeight: "calc(100vh - 56px)", background: DS.gray100 }}>
      {/* SIDEBAR */}
      <aside style={{ width: 230, background: DS.navy, color: "#fff", padding: "20px 0", flexShrink: 0 }}>
        <div style={{ padding: "0 16px 16px", borderBottom: "1px solid rgba(255,255,255,0.1)", marginBottom: 8 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", color: DS.yellow }}>ADMIN PANEL</div>
          <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>BaggerDepot</div>
        </div>
        {sidebarSections.map((section, si) => (
          <div key={si}>
            {section.header && (
              <div style={{ padding: "16px 16px 6px", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", color: "rgba(255,255,255,0.35)" }}>
                {section.header}
              </div>
            )}
            {section.items.map(item => (
              <div key={item.key} onClick={() => setActiveSection(item.key)} style={{
                display: "flex", alignItems: "center", gap: 10, padding: "10px 16px",
                cursor: "pointer", fontSize: 13, fontWeight: activeSection === item.key ? 600 : 400,
                background: activeSection === item.key ? "rgba(255,255,255,0.1)" : "transparent",
                borderLeft: activeSection === item.key ? `3px solid ${DS.yellow}` : "3px solid transparent",
                color: activeSection === item.key ? "#fff" : "rgba(255,255,255,0.6)",
                transition: "all 0.15s"
              }}>
                {item.icon} {item.label}
              </div>
            ))}
          </div>
        ))}
      </aside>

      <main style={{ flex: 1, padding: 24, overflow: "auto" }}>


        {activeSection === "catalog" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: DS.navy, margin: 0 }}>Catalog Management</h2>
              <Btn small><Plus size={14} /> Add Product</Btn>
            </div>
            <div style={{ background: "#fff", border: `1px solid ${DS.gray200}` }}>
              <div style={{ padding: "12px 16px", borderBottom: `1px solid ${DS.gray200}`, display: "flex", gap: 12 }}>
                <input placeholder="Search products, SKUs..." style={{ flex: 1, padding: "8px 12px", border: `1px solid ${DS.gray200}`, fontSize: 13 }} />
                <select style={{ padding: "8px 12px", border: `1px solid ${DS.gray200}`, fontSize: 12 }}>
                  <option>All Categories</option>
                  {CATEGORIES.map(c => <option key={c.name}>{c.name}</option>)}
                </select>
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: `2px solid ${DS.gray200}`, background: DS.gray50 }}>
                    {["", "Product", "SKU", "Brand", "Category", "Condition", "Price", "Actions"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "10px 12px", color: DS.gray500, fontWeight: 600, fontSize: 11 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PRODUCTS.map(p => (
                    <tr key={p.id} style={{ borderBottom: `1px solid ${DS.gray100}` }}>
                      <td style={{ padding: "8px 12px", width: 50 }}>
                        <div style={{ width: 40, height: 40, background: DS.gray50, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <MachineIllustration type={p.image} size={36} />
                        </div>
                      </td>
                      <td style={{ padding: "8px 12px" }}>
                        <div style={{ fontWeight: 600, color: DS.navy }}>{p.name}</div>
                        {p.badge && <span style={{ fontSize: 9, background: DS.greenLight, color: DS.green, padding: "1px 4px", fontWeight: 600 }}>{p.badge}</span>}
                      </td>
                      <td style={{ padding: "8px 12px", fontFamily: "monospace", fontSize: 12, color: DS.gray600 }}>{p.sku}</td>
                      <td style={{ padding: "8px 12px", color: DS.gray700 }}>{p.brand}</td>
                      <td style={{ padding: "8px 12px" }}><span style={{ fontSize: 11, background: DS.gray100, padding: "2px 6px", color: DS.gray700 }}>{p.category}</span></td>
                      <td style={{ padding: "8px 12px" }}>
                        <span style={{ fontSize: 11, fontWeight: 600, color: p.condition === "New" ? DS.blue : DS.green }}>
                          {p.condition === "Used" ? "Used" : p.condition}
                        </span>
                      </td>
                      <td style={{ padding: "8px 12px", fontWeight: 700, color: DS.navy }}>${p.price.toLocaleString()}</td>
                      <td style={{ padding: "8px 12px" }}>
                        <div style={{ display: "flex", gap: 4 }}>
                          <button style={{ background: "none", border: `1px solid ${DS.gray200}`, padding: 4, cursor: "pointer" }}><Edit size={14} color={DS.gray500} /></button>
                          <button style={{ background: "none", border: `1px solid ${DS.gray200}`, padding: 4, cursor: "pointer" }}><Eye size={14} color={DS.gray500} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Inventory & SKU */}
        {activeSection === "inventory" && (
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: DS.navy, margin: "0 0 20px" }}>Inventory & SKU Management</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
              {[
                { label: "Total SKUs", value: "142", sub: "87 machines · 55 parts" },
                { label: "Low Stock Alerts", value: "3", sub: "Action required" },
                { label: "Out of Stock", value: "1", sub: "PT-CPB-400" },
              ].map((s, i) => (
                <div key={i} style={{ background: "#fff", border: `1px solid ${DS.gray200}`, padding: 20 }}>
                  <div style={{ fontSize: 12, color: DS.gray500 }}>{s.label}</div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: DS.navy }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: DS.gray500 }}>{s.sub}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "#fff", border: `1px solid ${DS.gray200}`, padding: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: DS.navy, margin: "0 0 16px" }}>Inventory Levels</h3>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: `2px solid ${DS.gray200}`, background: DS.gray50 }}>
                    {["SKU", "Product", "Type", "Qty On Hand", "Reorder Point", "Status"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "10px 12px", color: DS.gray500, fontWeight: 600, fontSize: 11 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...PRODUCTS.slice(0, 4), ...PARTS.slice(0, 4)].map((item, i) => {
                    const qty = [3, 7, 1, 12, 25, 8, 0, 15][i];
                    const reorder = [2, 3, 2, 5, 10, 5, 5, 10][i];
                    const status = qty === 0 ? "Out of Stock" : qty <= reorder ? "Low Stock" : "In Stock";
                    return (
                      <tr key={i} style={{ borderBottom: `1px solid ${DS.gray100}` }}>
                        <td style={{ padding: "10px 12px", fontFamily: "monospace", fontSize: 12 }}>{item.sku}</td>
                        <td style={{ padding: "10px 12px", fontWeight: 600, color: DS.navy }}>{item.name}</td>
                        <td style={{ padding: "10px 12px" }}>
                          <span style={{ fontSize: 11, padding: "2px 6px", background: i < 4 ? "#DBEAFE" : "#FEF3C7", color: i < 4 ? DS.blue : "#B45309" }}>
                            {i < 4 ? "Machine" : "Part"}
                          </span>
                        </td>
                        <td style={{ padding: "10px 12px", fontWeight: 700, color: DS.navy }}>{qty}</td>
                        <td style={{ padding: "10px 12px", color: DS.gray500 }}>{reorder}</td>
                        <td style={{ padding: "10px 12px" }}>
                          <span style={{
                            fontSize: 11, fontWeight: 600, padding: "2px 8px",
                            background: status === "In Stock" ? DS.greenLight : status === "Low Stock" ? "#FEF3C7" : "#FEE2E2",
                            color: status === "In Stock" ? DS.green : status === "Low Stock" ? "#B45309" : DS.red,
                          }}>{status}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Product Relationships Manager */}
        {activeSection === "relationships" && (
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: DS.navy, margin: "0 0 8px" }}>Product Relationship Manager</h2>
            <p style={{ fontSize: 13, color: DS.gray500, margin: "0 0 24px" }}>Link replacement parts and related products to machines. Drag parts into the machine's linked section.</p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24 }}>
              {/* Machine cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {PRODUCTS.slice(0, 3).map(machine => {
                  const linked = PARTS.filter(pt => pt.compatible.includes(machine.id));
                  return (
                    <div key={machine.id} style={{ background: "#fff", border: `1px solid ${DS.gray200}` }}
                      onDragOver={(e) => { e.preventDefault(); setDragOver(machine.id); }}
                      onDragLeave={() => setDragOver(null)}
                      onDrop={() => setDragOver(null)}
                    >
                      <div style={{ padding: "12px 16px", borderBottom: `1px solid ${DS.gray200}`, display: "flex", alignItems: "center", gap: 12, background: DS.gray50 }}>
                        <div style={{ width: 40, height: 40, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${DS.gray200}` }}>
                          <MachineIllustration type={machine.image} size={36} />
                        </div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 700, color: DS.navy }}>{machine.name}</div>
                          <div style={{ fontSize: 11, color: DS.gray500 }}>SKU: {machine.sku} &middot; {linked.length} parts linked</div>
                        </div>
                      </div>
                      <div style={{
                        padding: 16, minHeight: 80,
                        background: dragOver === machine.id ? "#EFF6FF" : "#fff",
                        border: dragOver === machine.id ? `2px dashed ${DS.blue}` : "2px dashed transparent",
                        transition: "all 0.15s"
                      }}>
                        <div style={{ fontSize: 11, fontWeight: 600, color: DS.gray500, marginBottom: 8, letterSpacing: "0.04em" }}>LINKED PARTS</div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                          {linked.map(part => (
                            <div key={part.id} style={{
                              display: "flex", alignItems: "center", gap: 6, background: DS.gray50,
                              border: `1px solid ${DS.gray200}`, padding: "6px 10px", fontSize: 12
                            }}>
                              <GripVertical size={12} color={DS.gray400} />
                              <span style={{ fontWeight: 600, color: DS.navy }}>{part.name}</span>
                              <span style={{ color: DS.gray400, fontSize: 10 }}>{part.sku}</span>
                              <X size={12} color={DS.gray400} style={{ cursor: "pointer", marginLeft: 4 }} />
                            </div>
                          ))}
                        </div>
                        {dragOver === machine.id && (
                          <div style={{ fontSize: 12, color: DS.blue, marginTop: 8, fontWeight: 600 }}>
                            Drop part here to link
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Parts sidebar */}
              <div style={{ background: "#fff", border: `1px solid ${DS.gray200}`, alignSelf: "start" }}>
                <div style={{ padding: "12px 16px", borderBottom: `1px solid ${DS.gray200}`, background: DS.gray50 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: DS.navy }}>Available Parts</div>
                  <div style={{ fontSize: 11, color: DS.gray500 }}>Drag to link to a machine</div>
                  <input placeholder="Search parts..." style={{ width: "100%", marginTop: 8, padding: "6px 10px", border: `1px solid ${DS.gray200}`, fontSize: 12 }} />
                </div>
                <div style={{ padding: 8 }}>
                  {PARTS.map(part => (
                    <div key={part.id} draggable style={{
                      display: "flex", alignItems: "center", gap: 8, padding: "8px 10px",
                      borderBottom: `1px solid ${DS.gray100}`, cursor: "grab", fontSize: 12,
                      transition: "background 0.1s"
                    }}>
                      <GripVertical size={14} color={DS.gray400} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, color: DS.navy }}>{part.name}</div>
                        <div style={{ fontSize: 10, color: DS.gray400 }}>{part.sku} &middot; ${part.price}</div>
                      </div>
                      <span style={{ fontSize: 10, color: DS.gray400 }}>{part.compatible.length} linked</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Orders */}
        {/* ====== PARTS ORDERS (was the old Orders section, now only for Parts) ====== */}
        {activeSection === "partsOrders" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: DS.navy, margin: 0 }}>Parts Orders</h2>
              <div style={{ display: "flex", gap: 8 }}>
                {["All", "Processing", "Shipped", "Delivered"].map(s => (
                  <span key={s} style={{
                    fontSize: 11, fontWeight: 600, padding: "4px 12px", cursor: "pointer",
                    background: s === "All" ? DS.navy : "#fff", color: s === "All" ? "#fff" : DS.gray600,
                    border: `1px solid ${DS.gray200}`
                  }}>{s}</span>
                ))}
              </div>
            </div>
            <div style={{ background: "#fff", border: `1px solid ${DS.gray200}` }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: `2px solid ${DS.gray200}`, background: DS.gray50 }}>
                    {["Order ID", "Customer", "Items", "Total", "Status", "Date", "Actions"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "10px 12px", color: DS.gray500, fontWeight: 600, fontSize: 11 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ORDERS.map(o => (
                    <tr key={o.id} style={{ borderBottom: `1px solid ${DS.gray100}` }}>
                      <td style={{ padding: "10px 12px", fontWeight: 600, color: DS.blue }}>{o.id}</td>
                      <td style={{ padding: "10px 12px", color: DS.gray700 }}>{o.customer}</td>
                      <td style={{ padding: "10px 12px", color: DS.gray600 }}>{o.items} items</td>
                      <td style={{ padding: "10px 12px", fontWeight: 700, color: DS.navy }}>${o.total.toLocaleString()}</td>
                      <td style={{ padding: "10px 12px" }}>
                        <span style={{
                          fontSize: 11, fontWeight: 600, padding: "2px 8px",
                          background: o.status === "Delivered" ? DS.greenLight : o.status === "Shipped" ? "#DBEAFE" : "#F3F4F6",
                          color: o.status === "Delivered" ? DS.green : o.status === "Shipped" ? DS.blue : DS.gray600,
                        }}>{o.status}</span>
                      </td>
                      <td style={{ padding: "10px 12px", color: DS.gray500 }}>{o.date}</td>
                      <td style={{ padding: "10px 12px" }}>
                        <div style={{ display: "flex", gap: 4 }}>
                          <button style={{ background: "none", border: `1px solid ${DS.gray200}`, padding: 4, cursor: "pointer" }}><Eye size={14} color={DS.gray500} /></button>
                          <button style={{ background: "none", border: `1px solid ${DS.gray200}`, padding: 4, cursor: "pointer" }}><Truck size={14} color={DS.gray500} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ====== REQUESTS & QUOTES ====== */}
        {activeSection === "requests" && (
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: DS.navy, margin: "0 0 4px" }}>Requests</h2>
            <p style={{ fontSize: 13, color: DS.gray500, margin: "0 0 16px" }}>Manage incoming quote requests across all offerings.</p>

            <AdminTabs tabs={OFFERING_TABS} active={requestsTab} onSelect={setRequestsTab} />
            <div style={{ background: "#fff", border: `1px solid ${DS.gray200}` }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: `2px solid ${DS.gray200}`, background: DS.gray50 }}>
                    {["ID", "Customer", "Contact", "Location", "Product / Service", "Date", "Status"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "10px 12px", color: DS.gray500, fontWeight: 600, fontSize: 11 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(MOCK_REQUESTS[requestsTab] || []).length === 0 ? (
                    <tr><td colSpan={7} style={{ padding: 32, textAlign: "center", color: DS.gray400, fontSize: 13 }}>No requests yet for {requestsTab}.</td></tr>
                  ) : (MOCK_REQUESTS[requestsTab] || []).map(r => (
                    <tr key={r.id} style={{ borderBottom: `1px solid ${DS.gray100}` }}>
                      <td style={{ padding: "10px 12px", fontWeight: 600, color: DS.blue, fontSize: 12 }}>{r.id}</td>
                      <td style={{ padding: "10px 12px" }}>
                        <div style={{ fontWeight: 600, color: DS.navy }}>{r.name}</div>
                        <div style={{ fontSize: 11, color: DS.gray500 }}>{r.company}</div>
                      </td>
                      <td style={{ padding: "10px 12px" }}>
                        <div style={{ fontSize: 12, color: DS.gray600 }}>{r.email}</div>
                        <div style={{ fontSize: 11, color: DS.gray400 }}>{r.phone}</div>
                      </td>
                      <td style={{ padding: "10px 12px", fontSize: 12, color: DS.gray600 }}>{r.city}, {r.state}</td>
                      <td style={{ padding: "10px 12px", fontSize: 12, color: DS.gray700, maxWidth: 180 }}>{r.product}</td>
                      <td style={{ padding: "10px 12px", fontSize: 12, color: DS.gray500 }}>{r.date}</td>
                      <td style={{ padding: "10px 12px" }}>
                        <span style={{
                          fontSize: 10, fontWeight: 600, padding: "2px 8px",
                          background: r.status === "New" ? "#DBEAFE" : r.status === "Flyer Sent" || r.status === "Quote Sent" ? DS.greenLight : "#FEF3C7",
                          color: r.status === "New" ? DS.blue : r.status === "Flyer Sent" || r.status === "Quote Sent" ? DS.green : "#B45309",
                        }}>{r.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}


        {/* ====== STORE: Categories & Tags ====== */}
        {activeSection === "categories" && (
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: DS.navy, margin: "0 0 20px" }}>Categories & Tags</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div style={{ background: "#fff", border: `1px solid ${DS.gray200}`, padding: 20 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: DS.navy, margin: "0 0 16px" }}>Product Categories</h3>
                {CATEGORIES.map((c, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${DS.gray100}` }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: DS.navy }}>{c.name}</div>
                      <div style={{ fontSize: 11, color: DS.gray500 }}>{c.count} products</div>
                    </div>
                    <div style={{ display: "flex", gap: 4 }}>
                      <button style={{ background: "none", border: `1px solid ${DS.gray200}`, padding: 4, cursor: "pointer" }}><Edit size={14} color={DS.gray500} /></button>
                    </div>
                  </div>
                ))}
                <Btn small variant="outline" style={{ marginTop: 12 }}><Plus size={12} /> Add Category</Btn>
              </div>

              <div style={{ background: "#fff", border: `1px solid ${DS.gray200}`, padding: 20 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: DS.navy, margin: "0 0 16px" }}>Brand Tags</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {BRANDS.map(b => (
                    <span key={b} style={{
                      fontSize: 12, padding: "4px 12px", background: DS.gray50,
                      border: `1px solid ${DS.gray200}`, color: DS.gray700,
                      display: "flex", alignItems: "center", gap: 6
                    }}>
                      {b} <X size={12} color={DS.gray400} style={{ cursor: "pointer" }} />
                    </span>
                  ))}
                </div>
                <Btn small variant="outline" style={{ marginTop: 12 }}><Plus size={12} /> Add Brand</Btn>

                <h3 style={{ fontSize: 14, fontWeight: 700, color: DS.navy, margin: "24px 0 16px" }}>Custom Tags</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {["Heavy Duty", "Food Grade", "Dust Collection", "PLC Control", "High Speed", "Stainless Steel"].map(t => (
                    <span key={t} style={{
                      fontSize: 12, padding: "4px 12px", background: "#EFF6FF",
                      border: `1px solid #BFDBFE`, color: DS.blue,
                      display: "flex", alignItems: "center", gap: 6
                    }}>
                      {t} <X size={12} color={DS.blue} style={{ cursor: "pointer", opacity: 0.5 }} />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}


      </main>
    </div>
  );
}


// ============================================
// SERVICE PAGES: Rentals, Rebuilds, Buyback, Upgrades
// ============================================
function ServicePage({ type }) {
  const content = {
    rentals: {
      title: "Bagging Equipment Rentals",
      sub: "Short-term and long-term rental programs for industrial bagging machines",
      desc: "Need bagging equipment for a seasonal run, a trial period, or to bridge the gap while your primary machine is being serviced? BaggerDepot offers flexible rental programs on a wide range of industrial bagging equipment.",
      features: [
        { icon: <Clock size={20} />, title: "Flexible Terms", desc: "Daily, weekly, monthly, and long-term rental options available." },
        { icon: <Truck size={20} />, title: "Delivery & Setup", desc: "We deliver, install, and commission rental equipment at your facility." },
        { icon: <Wrench size={20} />, title: "Full Support", desc: "Maintenance and technical support included with all rental agreements." },
        { icon: <RefreshCw size={20} />, title: "Rent-to-Own", desc: "Apply rental payments toward purchase if you decide to buy." },
      ],
      cta: "Request Rental Quote"
    },
    rebuilds: {
      title: "Bagger ER — Machine Rebuilds & Upgrades",
      sub: "Restore your equipment to like-new condition at a fraction of the cost",
      desc: "Have an old workhorse that just doesn't pack like it used to? Choice Bagging Equipment can take your under-performing or broken-down machine and bring new life to it. Many times we can do this at half the cost of purchasing new comparable equipment.",
      features: [
        { icon: <Award size={20} />, title: "45+ Years Experience", desc: "Rebuilding many brands including St. Regis, Stone Container, Black Diamond, and more." },
        { icon: <DollarSign size={20} />, title: "Save Up to 50%", desc: "Rebuilt machines at half the cost of comparable new equipment." },
        { icon: <Zap size={20} />, title: "Modern Upgrades", desc: "Obsolete parts and components updated with current technology." },
        { icon: <Shield size={20} />, title: "Limited Warranty", desc: "All rebuilt machines come with a limited warranty on all parts." },
      ],
      cta: "Get a Rebuild Quote"
    },
    buyback: {
      title: "Equipment Buyback Program",
      sub: "We buy used bagging equipment — get top dollar for your idle machines",
      desc: "Do you have bagging equipment sitting idle in your facility? Choice Bagging Equipment actively purchases used bagging equipment of all types and conditions. Turn your unused assets into capital and let us handle the logistics.",
      features: [
        { icon: <BadgeDollarSign size={20} />, title: "Competitive Offers", desc: "We provide fair market valuations for all types of bagging equipment." },
        { icon: <Truck size={20} />, title: "We Handle Logistics", desc: "Our team manages dismantling, rigging, and transportation." },
        { icon: <Clock size={20} />, title: "Fast Turnaround", desc: "Get an evaluation and offer within 48 hours of submission." },
        { icon: <CheckCircle size={20} />, title: "Any Condition", desc: "Running, non-running, complete or partial — we buy it all." },
      ],
      cta: "Submit Equipment for Evaluation"
    },
    upgrades: {
      title: "Equipment Upgrades",
      sub: "Modernize your bagging equipment with the latest technology",
      desc: "Keep your existing machines performing at peak efficiency with targeted upgrades. From PLC control system modernization to dust collection improvements, we can upgrade key components to extend the life and capabilities of your current equipment.",
      features: [
        { icon: <Zap size={20} />, title: "PLC Modernization", desc: "Replace outdated controls with modern Allen-Bradley or Siemens PLC systems." },
        { icon: <TrendingUp size={20} />, title: "Throughput Boost", desc: "Increase bags-per-minute with upgraded drive systems and sensors." },
        { icon: <Shield size={20} />, title: "Safety Upgrades", desc: "Bring older machines up to current safety standards and compliance." },
        { icon: <Award size={20} />, title: "Extended Life", desc: "Targeted upgrades can extend machine life by 10+ years." },
      ],
      cta: "Request an Upgrade Assessment"
    },
  };

  const c = content[type];

  return (
    <div>
      <section style={{
        background: `linear-gradient(135deg, ${DS.navy} 0%, ${DS.blue} 100%)`,
        color: "#fff", padding: "56px 24px", textAlign: "center"
      }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h1 style={{ fontSize: 36, fontWeight: 900, margin: "0 0 12px", letterSpacing: "-0.02em" }}>{c.title}</h1>
          <p style={{ fontSize: 15, opacity: 0.8 }}>{c.sub}</p>
        </div>
      </section>

      <section style={{ maxWidth: 900, margin: "0 auto", padding: "48px 24px" }}>
        <p style={{ fontSize: 15, color: DS.gray700, lineHeight: 1.8, marginBottom: 40, textAlign: "center", maxWidth: 700, marginLeft: "auto", marginRight: "auto" }}>{c.desc}</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20, marginBottom: 48 }}>
          {c.features.map((f, i) => (
            <div key={i} style={{ background: "#fff", border: `1px solid ${DS.gray200}`, padding: 24, display: "flex", gap: 16 }}>
              <div style={{ color: DS.blue, flexShrink: 0 }}>{f.icon}</div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: DS.navy, marginBottom: 4 }}>{f.title}</div>
                <div style={{ fontSize: 13, color: DS.gray600, lineHeight: 1.6 }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: DS.gray50, border: `1px solid ${DS.gray200}`, padding: 32, maxWidth: 600, margin: "0 auto" }}>
          <h3 style={{ fontSize: 18, fontWeight: 800, color: DS.navy, margin: "0 0 4px", textAlign: "center" }}>{c.cta}</h3>
          <p style={{ fontSize: 13, color: DS.gray500, textAlign: "center", marginBottom: 20 }}>Fill out the form below and our team will get back to you within 24 hours.</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <input placeholder="First Name" style={{ padding: "10px 12px", border: `1px solid ${DS.gray200}`, fontSize: 13 }} />
            <input placeholder="Last Name" style={{ padding: "10px 12px", border: `1px solid ${DS.gray200}`, fontSize: 13 }} />
            <input placeholder="Email" style={{ padding: "10px 12px", border: `1px solid ${DS.gray200}`, fontSize: 13 }} />
            <input placeholder="Phone" style={{ padding: "10px 12px", border: `1px solid ${DS.gray200}`, fontSize: 13 }} />
            <input placeholder="Company" style={{ padding: "10px 12px", border: `1px solid ${DS.gray200}`, fontSize: 13, gridColumn: "1 / -1" }} />
            <textarea placeholder={type === "buyback" ? "Describe your equipment (brand, model, condition, age)..." : "Tell us about your requirements..."} rows={4} style={{ padding: "10px 12px", border: `1px solid ${DS.gray200}`, fontSize: 13, gridColumn: "1 / -1", resize: "vertical" }} />
          </div>
          <Btn style={{ width: "100%", justifyContent: "center", marginTop: 16 }}><Send size={16} /> {c.cta}</Btn>
        </div>
      </section>
    </div>
  );
}


// ============================================
// MAIN APP
// ============================================
export default function BaggerDepot() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [partsProduct, setPartsProduct] = useState(null);

  // Split cart: quotes vs parts
  const [quoteItems, setQuoteItems] = useState([]);
  const [partsItems, setPartsItems] = useState([]);

  // Contact info for quote (persists for session)
  const [contactInfo, setContactInfo] = useState(null);
  const [showContactModal, setShowContactModal] = useState(false);
  const [pendingQuoteProduct, setPendingQuoteProduct] = useState(null);

  const totalCartCount = quoteItems.length + partsItems.length;

  const addToQuote = (product) => {
    if (!contactInfo) {
      // First time: show modal
      setPendingQuoteProduct(product);
      setShowContactModal(true);
    } else {
      // Already have contact info, just add
      setQuoteItems(prev => [...prev, product]);
    }
  };

  const handleContactSubmit = (info) => {
    setContactInfo(info);
    setShowContactModal(false);
    if (pendingQuoteProduct) {
      setQuoteItems(prev => [...prev, pendingQuoteProduct]);
      setPendingQuoteProduct(null);
    }
  };

  const addPartToCart = (part) => {
    setPartsItems(prev => [...prev, { ...part, qty: 1 }]);
  };

  const removeQuoteItem = (index) => {
    setQuoteItems(prev => prev.filter((_, i) => i !== index));
  };
  const removePartItem = (index) => {
    setPartsItems(prev => prev.filter((_, i) => i !== index));
  };

  const scrollRef = useRef();
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [currentPage]);

  return (
    <div ref={scrollRef} style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif", background: "#fff", color: DS.dark, minHeight: "100vh", overflow: "auto" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input, select, textarea, button { font-family: inherit; }
        ::selection { background: ${DS.yellow}; color: ${DS.dark}; }
        input:focus, select:focus, textarea:focus { outline: 2px solid ${DS.blue}; outline-offset: -1px; }
        tr:hover { background: ${DS.gray50}; }
        [draggable]:hover { background: ${DS.gray50}; }
      `}</style>

      {/* Contact Modal Overlay */}
      {showContactModal && (
        <ContactModal
          onSubmit={handleContactSubmit}
          onClose={() => { setShowContactModal(false); setPendingQuoteProduct(null); }}
        />
      )}

      {currentPage !== "admin" && (
        <NavBar currentPage={currentPage} setCurrentPage={setCurrentPage} cartCount={totalCartCount} />
      )}
      {currentPage === "admin" && (
        <header style={{ background: DS.navy, color: "#fff", height: 56, display: "flex", alignItems: "center", padding: "0 24px", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Package size={22} color={DS.yellow} />
            <span style={{ fontWeight: 800, fontSize: 17 }}>BAGGER DEPOT</span>
            <span style={{ fontSize: 11, background: "rgba(255,255,255,0.1)", padding: "2px 8px", marginLeft: 8 }}>ADMIN</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Btn small variant="ghost" style={{ color: "#fff" }} onClick={() => setCurrentPage("home")}>
              <Eye size={14} /> View Store
            </Btn>
            <div style={{ width: 32, height: 32, background: DS.blue, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, borderRadius: 4 }}>AD</div>
          </div>
        </header>
      )}

      {currentPage === "home" && <HomePage setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} addToQuote={addToQuote} setPartsProduct={setPartsProduct} />}
      {currentPage === "pdp" && <ProductDetailPage product={selectedProduct} setCurrentPage={setCurrentPage} addToQuote={addToQuote} />}
      {currentPage === "category" && <CategoryPage setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} addToQuote={addToQuote} setPartsProduct={setPartsProduct} />}
      {currentPage === "parts" && <PartsPage setCurrentPage={setCurrentPage} setPartsProduct={setPartsProduct} />}
      {currentPage === "partsDetail" && <PartsDetailPage machine={partsProduct} setCurrentPage={setCurrentPage} addPartToCart={addPartToCart} />}
      {currentPage === "cart" && <CartPage quoteItems={quoteItems} partsItems={partsItems} removeQuoteItem={removeQuoteItem} removePartItem={removePartItem} setCurrentPage={setCurrentPage} contactInfo={contactInfo} />}
      {currentPage === "admin" && <AdminDashboard />}
      {currentPage === "rentals" && <ServicePage type="rentals" />}
      {currentPage === "rebuilds" && <ServicePage type="rebuilds" />}
      {currentPage === "buyback" && <ServicePage type="buyback" />}
      {currentPage === "upgrades" && <ServicePage type="upgrades" />}

      {currentPage !== "admin" && <Footer />}
    </div>
  );
}
