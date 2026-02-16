"use client";

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ShoppingCart, Menu, X, Phone, Mail, Instagram, ChevronRight, Filter, Package, Zap, Battery, Power, Grid3x3 } from 'lucide-react';

// Estilos avanzados integrados
const customStyles = `
@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@700&family=Inter:wght@400;600;800&display=swap');

:root {
  --electric-yellow: #fbbf24;
}

.brand-font {
  font-family: 'Oswald', sans-serif;
  text-transform: uppercase;
  letter-spacing: -0.02em;
}

.yellow-electric-text {
  color: var(--electric-yellow);
  text-shadow: 0 0 20px rgba(251, 191, 36, 0.5);
  font-weight: 800;
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
  100% { transform: translateY(0px); }
}

.animate-float {
  animation: float 5s ease-in-out infinite;
}

@keyframes pulse-blue {
  0%, 100% { color: #60a5fa; text-shadow: 0 0 0px rgba(96, 165, 250, 0); }
  50% { color: #93c5fd; text-shadow: 0 0 15px rgba(147, 197, 253, 0.6); }
}

.animate-suministros {
  animation: pulse-blue 2.5s ease-in-out infinite;
}

.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

@keyframes slide-in {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}
.animate-slide-in {
  animation: slide-in 0.3s ease-out forwards;
}
`;

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  specs: string[];
}

interface CartItem extends Product {
  quantity: number;
}

const PRODUCTS: Product[] = [
  { id: 1, name: "Regulador de voltaje u-1.200", category: "Reguladores", price: 66.421, description: "", specs: [], image: "/kokyimg/img1.jpeg" },
  { id: 2, name: "Regulador de voltaje 2000", category: "Reguladores", price: 106.042, description: "", specs: [], image: "/kokyimg/img2.jpeg" },
  { id: 3, name: "Regulador de voltaje 6 tomas 1-74", category: "Reguladores", price: 62.911, description: "", specs: [], image: "/kokyimg/img3.jpeg" },
  { id: 4, name: "Regulador de voltaje unitec", category: "Reguladores", price: 109.552, description: "", specs: [], image: "/kokyimg/img4.jpeg" },
  { id: 5, name: "UPS Interactiva 2500 LED/2000VA UNITEC", category: "UPS Interactiva", price: 611.695, description: "", specs: [], image: "/kokyimg/ups1.jpeg" },
  { id: 6, name: "UPS Interactiva 2500 LED/2000VA", category: "UPS Interactiva", price: 123.123, description: "", specs: [], image: "/kokyimg/ups2.jpeg" },
  { id: 7, name: "UPS Interactiva 850 LED/600VA UNITEC", category: "UPS Interactiva", price: 207.207, description: "", specs: [], image: "/kokyimg/ups3.jpeg" },
  { id: 8, name: "UPS Interactiva 650 LED /400VA UNITEC", category: "UPS Interactiva", price: 171.387, description: "", specs: [], image: "/kokyimg/ups4.jpeg" },
  { id: 9, name: "UPS interactiva 1200 LED /800VA UNITEC", category: "UPS Interactiva", price: 239.639, description: "", specs: [], image: "/kokyimg/ups5.jpeg" },
  { id: 10, name: "UPS Online torre un 900 3KVA", category: "UPS Online", price: 2432633, description: "", specs: [], image: "/kokyimg/upso1.jpeg" },
  { id: 11, name: "UPS Online torre un 900 2KVA", category: "UPS Online", price: 123, description: "", specs: [], image: "/kokyimg/upso2.jpeg" },
  { id: 12, name: "UPS Online torre un 900c 3KVA", category: "UPS Online", price: 123, description: "", specs: [], image: "/kokyimg/upso3.jpeg" },
  { id: 13, name: "UPS Online torre un 900 1KVA", category: "UPS Online", price: 123, description: "", specs: [], image: "/kokyimg/upso4.jpeg" },
  { id: 14, name: "UPS Online torre un 900 10KVA", category: "UPS Online", price: 123, description: "", specs: [], image: "/kokyimg/upso5.jpeg" },
  { id: 15, name: "UPS Online torre un 900 6KVA", category: "UPS Online", price: 6246533, description: "", specs: [], image: "/kokyimg/upso6.jpeg" },
  { id: 16, name: "UPS Online trifasica torre 30KVA", category: "UPS Online", price: 26184816, description: "", specs: [], image: "/kokyimg/upso7.jpeg" },
  { id: 17, name: "Fuente de poder ATX - 750W", category: "Fuentes de Poder", price: 57.105, description: "", specs: [], image: "/kokyimg/fuente1.jpeg" },
  { id: 18, name: "Fuente de poder negra ATX - 750W", category: "Fuentes de Poder", price: 61.621, description: "", specs: [], image: "/kokyimg/fuente2.jpeg" },
  { id: 19, name: "Batería LP12-35", category: "Baterías", price: 123, description: "", specs: [], image: "/kokyimg/bat1.jpeg" },
  { id: 20, name: "Batería LP12-9", category: "Baterías", price: 123, description: "", specs: [], image: "/kokyimg/bat2.jpeg" },
  { id: 21, name: "Batería LP12-7.5", category: "Baterías", price: 123, description: "", specs: [], image: "/kokyimg/bat3.jpeg" },
  { id: 22, name: "Batería LP12-18", category: "Baterías", price: 123, description: "", specs: [], image: "/kokyimg/bat4.jpeg" },
  { id: 23, name: "Batería sellada 4V - 4 AH", category: "Baterías", price: 18.272, description: "", specs: [], image: "/kokyimg2/batuno.jpeg" },
  { id: 24, name: "Batería sellada 6v - 1,2 AH", category: "Baterías", price: 57.908, description: "", specs: [], image: "/kokyimg2/batdos.jpeg" },
  { id: 25, name: "Batería sellada 6v - 4 AH", category: "Baterías", price: 26.134, description: "", specs: [], image: "/kokyimg2/battres.jpeg" },
  { id: 26, name: "Batería sellada 6v-7 AH", category: "Baterías", price: 37.253, description: "", specs: [], image: "/kokyimg2/batcuatro.jpeg" },
  { id: 27, name: "Batería sellada 6v-12 AH", category: "Baterías", price: 57.908, description: "", specs: [], image: "/kokyimg2/bat5.jpeg" },
  { id: 28, name: "Batería sellada 12v -2,3 AH", category: "Baterías", price: 48.651, description: "", specs: [], image: "/kokyimg2/bat6.jpeg" },
  { id: 29, name: "Batería sellada 12v -4 AH", category: "Baterías", price: 44180, description: "", specs: [], image: "/kokyimg2/bat7.jpeg" },
  { id: 30, name: "Batería sellada 12v - 5 AH", category: "Baterías", price: 56490, description: "", specs: [], image: "/kokyimg2/bat8.jpeg" },
  { id: 31, name: "Batería sellada 12v-7,5 AH", category: "Baterías", price: 56.522, description: "", specs: [], image: "/kokyimg2/bat9.jpeg" },
  { id: 32, name: "Batería sellada 12v - 9 AH", category: "Baterías", price: 78.855, description: "", specs: [], image: "/kokyimg2/bat10.jpeg" },
  { id: 34, name: "Batería sellada 12v - 12 AH", category: "Baterías", price: 109.296, description: "", specs: [], image: "/kokyimg2/bat11.jpeg" },
  { id: 35, name: "Batería sellada 12v - 18 AH", category: "Baterías", price: 159.213, description: "", specs: [], image: "/kokyimg2/bat12.jpeg" },
  { id: 36, name: "Batería sellada 12v - 26 AH", category: "Baterías", price: 243.036, description: "", specs: [], image: "/kokyimg2/bat13.jpeg" },
  { id: 37, name: "Batería sellada 12v - 35 AH", category: "Baterías", price: 295.165, description: "", specs: [], image: "/kokyimg2/bat14.jpeg" },
  { id: 38, name: "Batería sellada 12v - 40 AH", category: "Baterías", price: 373.476, description: "", specs: [], image: "/kokyimg2/bat15.jpeg" },
  { id: 39, name: "Batería sellada 12v - 55 AH", category: "Baterías", price: 566.423, description: "", specs: [], image: "/kokyimg2/bat16.jpeg" },
  { id: 40, name: "Batería sellada 12v - 65 AH", category: "Baterías", price: 607.474, description: "", specs: [], image: "/kokyimg2/bat17.jpeg" },
  { id: 41, name: "Batería sellada 12v - 80 AH", category: "Baterías", price: 716.921, description: "", specs: [], image: "/kokyimg2/bat18.jpeg" },
  { id: 42, name: "Batería sellada 12v - 90 AH", category: "Baterías", price: 792.550, description: "", specs: [], image: "/kokyimg2/bat19.jpeg" },
  { id: 43, name: "Batería sellada 12v - 100 AH", category: "Baterías", price: 819.664, description: "", specs: [], image: "/kokyimg2/bat20.jpeg" },
  { id: 44, name: "Batería sellada 12v - 120 AH", category: "Baterías", price: 981.920, description: "", specs: [], image: "/kokyimg2/bat21.jpeg" },
  { id: 45, name: "Batería sellada 12v -150 AH", category: "Baterías", price: 1190362, description: "", specs: [], image: "/kokyimg2/bat22.jpeg" },
  { id: 46, name: "Batería sellada 12V - 200 AH", category: "Baterías", price: 1573.572, description: "", specs: [], image: "/kokyimg2/bat23.jpeg" },
  { id: 47, name: "Batería kaise ", category: "Baterías", price: 78.302, description: "", specs: [], image: "/kokyimg2/bat24.jpeg" },
  { id: 48, name: "Batería kaise", category: "Baterías", price: 56.644, description: "", specs: [], image: "/kokyimg2/bat25.jpeg" },
  { id: 49, name: "Batería kaise ", category: "Baterías", price: 114.062, description: "", specs: [], image: "/kokyimg2/bat26.jpeg" },
  { id: 50, name: "Cabina fenix 8 ", category: "Audio", price: 594.063, description: "", specs: [], image: "/kokyimg2/aud1.jpeg" },
  { id: 51, name: "Cabina fenix 10", category: "Audio", price: 656.501, description: "", specs: [], image: "/kokyimg2/aud2.jpeg" },
  { id: 52, name: "Cabina recargable 8", category: "Audio", price: 422.626, description: "", specs: [], image: "/kokyimg2/aud3.jpeg" },
  { id: 53, name: "Cabina fenix 15", category: "Audio", price: 1189188, description: "", specs: [], image: "/kokyimg2/aud4.jpeg" },
  { id: 54, name: "Cabina wooden 10", category: "Audio", price: 1182750, description: "", specs: [], image: "/kokyimg2/aud5.jpeg" },
  { id: 55, name: "Cabina wooden 12", category: "Audio", price: 1364063, description: "", specs: [], image: "/kokyimg2/aud6.jpeg" },
  { id: 56, name: "Cabina activa 15", category: "Audio", price: 1094624, description: "", specs: [], image: "/kokyimg2/aud7.jpeg" },
  { id: 57, name: "Regulador de voltaje 1200VA", category: "Reguladores", price: 76.124, description: "", specs: [], image: "/kokyimg2/reguladornuevo.jpeg" },
  { id: 58, name: "Regulador de voltaje powest 2200", category: "Reguladores", price: 100.131, description: "", specs: [], image: "/kokyimg2/reguladornuevo1.jpeg" },
  { id: 59, name: "Regulador powest nicomar PRO PC 1000 Va 8 tomas", category: "Reguladores", price: 59.185, description: "", specs: [], image: "/kokyimg2/reguladornuevo2.jpeg" },
  { id: 60, name: "UPS Interactiva powest micronet 500-750 VA", category: "UPS Interactiva", price: 204551, description: "", specs: [], image: "/kokyimg2/nuevaups.jpeg" },
  { id: 61, name: "UPS Interactiva powest micronet 500-2000 vac", category: "UPS Interactiva", price: 164259, description: "", specs: [], image: "/kokyimg2/nuevaups2.jpeg" },
  { id: 62, name: "UPS Interactiva powest micronet 1000-2000 VA", category: "UPS Interactiva", price: 397616, description: "", specs: [], image: "/kokyimg2/nuevaups3.jpeg" },





  








];

const CATEGORIES = [
  { id: "Todo", name: "Todos los Productos", icon: Grid3x3 },
  { id: "Reguladores", name: "Reguladores", icon: Zap },
  { id: "UPS Interactiva", name: "UPS Interactiva", icon: Power },
  { id: "UPS Online", name: "UPS Online", icon: Package },
  { id: "Fuentes de Poder", name: "Fuentes de Poder", icon: Battery },
  { id: "Baterías", name: "Baterías", icon: Battery },
  { id: "Audio", name: "Audio", icon: Battery }
];

const HERO_IMAGES = [
  "kokyy.png",
  "koky2.png",
  "koky3.png",
  "koky4.png"
];

export default function KokiSuministros() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Todo");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentHeroImage, setCurrentHeroImage] = useState(0);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "Todo") return PRODUCTS;
    return PRODUCTS.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0), [cart]);
  const cartItemsCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + delta;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id: number) => setCart(prev => prev.filter(item => item.id !== id));

  const sendWhatsAppQuote = () => {
    const message = `*COTIZACIÓN - KOKI SUMINISTROS*\n\n` +
      cart.map(item => `• ${item.name}\n Cantidad: ${item.quantity}\n Subtotal: $${(item.price * item.quantity).toLocaleString('es-CO')}`).join('\n\n') +
      `\n\n*TOTAL: $${cartTotal.toLocaleString('es-CO')} COP*\n\n` +
      `Por favor envíeme la cotización formal.`;
    window.open(`https://wa.me/573001234567?text=${encodeURIComponent(message)}`, '_blank');
  };

  useEffect(() => {
    const interval = setInterval(() => setCurrentHeroImage(prev => (prev + 1) % HERO_IMAGES.length), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-sans selection:bg-blue-200">
      <style>{customStyles}</style>

      {/* Header Premium */}
      <header className="bg-slate-950 text-white sticky top-0 z-50 border-b border-white/10 shadow-2xl">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-12">
            <div className="flex flex-col leading-none">
              <span className="brand-font text-3xl font-bold tracking-tighter">KOKI</span>
              <span className="brand-font text-blue-400 text-sm font-bold tracking-widest animate-suministros">SUMINISTROS</span>
            </div>
            <nav className="hidden md:flex space-x-8 font-semibold text-sm uppercase tracking-wider">
              <a href="#productos" className="hover:text-yellow-400 transition-colors">Productos</a>
              <a href="#categorias" className="hover:text-yellow-400 transition-colors">Categorías</a>
              <a href="#contacto" className="hover:text-yellow-400 transition-colors">Contacto</a>
            </nav>
          </div>
          
          <div className="flex items-center space-x-6">
            <button onClick={() => setIsCartOpen(true)} className="relative group">
              <div className="absolute -inset-2 bg-blue-500/20 rounded-full blur opacity-0 group-hover:opacity-100 transition"></div>
              <ShoppingCart className="w-7 h-7 relative group-hover:text-blue-400 transition" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-slate-900 text-[10px] font-black rounded-full w-5 h-5 flex items-center justify-center border-2 border-slate-950">
                  {cartItemsCount}
                </span>
              )}
            </button>
            <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section - MÁS LARGA Y GRANDE */}
      <section className="relative h-[90vh] min-h-[700px] overflow-hidden bg-slate-900">
        {HERO_IMAGES.map((image, index) => (
          <div key={index} className={`absolute inset-0 transition-opacity duration-1000 ${index === currentHeroImage ? 'opacity-40' : 'opacity-0'}`}>
            <img src={image} alt="Industrial" className="w-full h-full object-cover scale-110" />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        <div className="container mx-auto px-4 h-full flex flex-col justify-center relative z-10">
          <div className="max-w-5xl space-y-8">
            <h2 className="brand-font text-7xl md:text-9xl text-white font-bold leading-[0.85] tracking-tight">
              PROTECCIÓN <br />
              <span className="yellow-electric-text">DE EQUIPOS</span>
            </h2>
            <p className="text-2xl md:text-3xl text-slate-300 max-w-3xl font-medium leading-relaxed">
              Suministros eléctricos de alta gama para proyectos que no pueden permitirse fallar. Innovación y respaldo total.
            </p>
            <div className="flex flex-wrap gap-6 pt-6">
              <a href="#productos" className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 px-12 py-5 rounded-none brand-font text-2xl transition-all hover:scale-105 flex items-center group shadow-2xl">
                Explorar Catálogo <ChevronRight className="ml-2 group-hover:translate-x-2 transition-transform" />
              </a>
              <a href="https://wa.me/573001234567" className="border-2 border-white/40 hover:border-white text-white px-12 py-5 rounded-none brand-font text-2xl transition-all glass-card shadow-2xl">
                Asesoría Técnica
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter Sticky */}
      <section id="categorias" className="bg-white border-b sticky top-20 z-40 shadow-sm overflow-hidden">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4 overflow-x-auto no-scrollbar pb-2">
            <Filter className="w-5 h-5 text-slate-400 flex-shrink-0" />
            {CATEGORIES.map(cat => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center space-x-2 px-6 py-2 rounded-full whitespace-nowrap transition-all font-bold text-xs uppercase tracking-tighter ${
                    selectedCategory === cat.id ? 'bg-slate-900 text-white shadow-lg scale-105' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Grid - OPTIMIZADO PARA IMÁGENES CON INFORMACIÓN */}
      <section id="productos" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-12 border-l-4 border-yellow-400 pl-6">
            <div>
              <h3 className="brand-font text-4xl text-slate-900">{selectedCategory === "Todo" ? "Catálogo General" : selectedCategory}</h3>
              <p className="text-slate-500 font-semibold">{filteredProducts.length} Equipos disponibles</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
              <div key={product.id} className="group bg-white border border-slate-200 hover:border-blue-500/50 transition-all duration-300 flex flex-col shadow-sm hover:shadow-2xl overflow-hidden">
                
                {/* CONTENEDOR DE IMAGEN: Aspecto 4/5 para mayor altura y sin padding para maximizar info */}
                <div className="relative aspect-[4/5] overflow-hidden bg-white flex items-center justify-center">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105" 
                  />
                  <div className="absolute top-0 right-0 bg-slate-900/90 text-white text-[10px] font-bold px-3 py-1.5 backdrop-blur-sm m-2">
                    {product.category}
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow border-t border-slate-50">
                  <h4 className="brand-font text-xl text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{product.name}</h4>
                  <p className="text-sm text-slate-500 mb-4 line-clamp-2 leading-relaxed font-medium">{product.description}</p>
                  
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {product.specs.slice(0, 3).map((spec, idx) => (
                      <span key={idx} className="text-[10px] font-bold bg-blue-50 text-blue-700 px-2 py-1 rounded-sm uppercase border border-blue-100">
                        {spec}
                      </span>
                    ))}
                  </div>
                  
                  <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Precio COP</p>
                      <p className="text-2xl font-black text-slate-900">${product.price.toLocaleString('es-CO')}</p>
                    </div>
                    <button
                      onClick={() => addToCart(product)}
                      className="bg-slate-900 hover:bg-blue-600 text-white p-3 transition-colors shadow-lg active:scale-90"
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity" onClick={() => setIsCartOpen(false)} />
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in">
            <div className="bg-slate-950 text-white p-6 flex items-center justify-between">
              <div>
                <h3 className="brand-font text-2xl">Tu Cotización</h3>
                <p className="text-blue-400 text-xs font-bold">{cartItemsCount} productos seleccionados</p>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition"><X /></button>
            </div>
            
            <div className="flex-grow overflow-y-auto p-6 space-y-4 no-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                  <Package className="w-20 h-20 opacity-20" />
                  <p className="brand-font text-xl">Carrito vacío</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4 p-4 bg-slate-50 border border-slate-100 relative group">
                    <div className="w-20 h-20 flex-shrink-0 bg-white border p-1">
                      <img src={item.image} className="w-full h-full object-contain" alt={item.name} />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-bold text-slate-900 text-sm leading-tight pr-6">{item.name}</h4>
                      <p className="text-blue-600 font-black text-lg mt-1">${(item.price * item.quantity).toLocaleString('es-CO')}</p>
                      <div className="flex items-center space-x-4 mt-3">
                        <div className="flex items-center bg-white border border-slate-200">
                          <button onClick={() => updateQuantity(item.id, -1)} className="px-3 py-1 hover:bg-slate-100">-</button>
                          <span className="px-3 font-bold text-sm">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="px-3 py-1 hover:bg-slate-100">+</button>
                        </div>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition"><X className="w-4 h-4" /></button>
                  </div>
                ))
              )}
            </div>
            
            {cart.length > 0 && (
              <div className="p-6 bg-white border-t-2 border-slate-100 space-y-4">
                <div className="flex justify-between items-end">
                  <span className="brand-font text-slate-500 text-xl">Subtotal Estimado</span>
                  <span className="text-3xl font-black text-slate-900">${cartTotal.toLocaleString('es-CO')}</span>
                </div>
                <button
                  onClick={sendWhatsAppQuote}
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-5 brand-font text-xl flex items-center justify-center space-x-3 shadow-xl transition-all active:scale-95"
                >
                  <Phone className="w-6 h-6" />
                  <span>Enviar a WhatsApp</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer Industrial */}
      <footer id="contacto" className="bg-slate-950 text-slate-400 py-20 border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <div className="flex flex-col leading-none">
                <span className="brand-font text-4xl text-white font-bold tracking-tighter">KOKI</span>
                <span className="brand-font text-blue-400 text-lg font-bold tracking-[0.2em]">SUMINISTROS</span>
              </div>
              <p className="max-w-md text-lg leading-relaxed">
                Especialistas en infraestructura eléctrica crítica. Proveemos soluciones robustas para la industria colombiana con estándares internacionales.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="p-3 bg-white/5 hover:bg-blue-600 text-white transition-all rounded-none"><Instagram /></a>
                <a href="#" className="p-3 bg-white/5 hover:bg-blue-600 text-white transition-all rounded-none"><Mail /></a>
              </div>
            </div>
            
            <div className="space-y-6">
              <h4 className="brand-font text-xl text-white tracking-widest">Contacto Directo</h4>
              <ul className="space-y-4 font-semibold">
                <li className="flex items-center space-x-3 hover:text-white transition cursor-pointer">
                  <Phone className="w-5 h-5 text-blue-500" />
                  <span>+57 300 123 4567</span>
                </li>
                <li className="flex items-center space-x-3 hover:text-white transition cursor-pointer">
                  <Mail className="w-5 h-5 text-blue-500" />
                  <span>orveji12@gmaill.com</span>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="brand-font text-xl text-white tracking-widest">Sede Central</h4>
              <p className="font-semibold leading-loose">
                Zona Industrial Yumbo<br />
                Cali, Valle del Cauca<br />
                Colombia
              </p>
            </div>
          </div>
          
          <div className="border-t border-white/5 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-widest">
            <p>© 2026 KOKI Suministros - High Performance Power</p>
            <p className="text-blue-500">Diseño e Ingeniería Eléctrica</p>
          </div>
        </div>
      </footer>
    </div>
  );
}