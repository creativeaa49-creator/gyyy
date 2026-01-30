
import React, { useState, useEffect, useRef } from 'react';
import { 
  Map as MapIcon, 
  ChevronRight, 
  MessageSquare, 
  Layout, 
  Layers, 
  Send,
  Sparkles,
  CheckCircle2,
  Clock,
  Instagram,
  Twitter,
  Github,
  Ticket as TicketIcon,
  X,
  Maximize2,
  Cpu,
  CreditCard,
  Wallet,
  QrCode,
  Copy,
  MessageCircle,
  Plus,
  Trash2,
  Edit2,
  Lock,
  LogOut,
  Image as ImageIcon,
  Save,
  Gamepad2,
  Upload,
  Globe,
  Loader2,
  Users,
  Search,
  ArrowLeft,
  Activity,
  FileText,
  ChevronDown,
  Code2,
  Palette,
  RefreshCw,
  Database,
  Box
} from 'lucide-react';
import { MapCategory, MapPackage, OrderDetails, Message, View, CatalogItem, Ticket, PortfolioProject, ServiceType } from './types';
import { getGeminiResponse, analyzeMapRequirement, translateContent, translateBatch } from './services/geminiService';

// --- Konstanta Awal (Bahasa Indonesia) ---
const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1466562745754320896/0fzTK7CinuWVgl2GT8wDiruiTYWzinZUh7cYkeyn1pB8DQc8hPEr8aZzvlkF_iCe5Xux";
const DISCORD_INVITE_URL = "https://discord.gg/wD9eTYHT";

const INITIAL_PACKAGES: MapPackage[] = [
  { id: 'starter', name: 'Paket Pemula', price: '', description: 'Cocok untuk obby kecil atau pulau sederhana.', features: ['Ukuran 100x100 Studs', 'Gaya Low-Poly Dasar', '2x Revisi'], recommendedFor: [MapCategory.OBBY] },
  { id: 'pro', name: 'Pro Developer', price: '', description: 'Pilihan terbaik untuk simulator populer.', features: ['Ukuran 400x400 Studs', 'Tekstur Lanjutan', '4x Revisi'], recommendedFor: [MapCategory.SIMULATOR] },
  { id: 'premium', name: 'Enterprise World', price: '', description: 'Dunia skala besar dengan detail tinggi.', features: ['Ukuran 1000x1000+ Studs', 'Realistik PBR', 'Revisi Sepuasnya'], recommendedFor: [MapCategory.REALISTIC] }
];

const INITIAL_PORTFOLIO: PortfolioProject[] = [
  { 
    id: 1, title: 'Kota Cyber Neon', image: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=1200', 
    category: MapCategory.CITY, tags: ['PBR', 'Neon'], description: 'Kota modular dengan tekstur PBR kustom.', stats: { parts: '12,400+', size: '1500x1500', time: '14 Hari' } 
  }
];

const INITIAL_CATALOG: CatalogItem[] = [
  { id: 'c1', name: 'Paket Pohon Low Poly', image: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&q=80&w=400', category: 'Aset', description: '20+ variasi pohon buatan tangan yang unik.' }
];

const DEFAULT_UI_STRINGS = {
  navHome: 'Beranda',
  navPortfolio: 'Portofolio',
  navCatalog: 'Katalog',
  navTickets: 'Cek Pesanan',
  navDiscord: 'Discord',
  btnOrder: 'Pesan Sekarang',
  heroTitle1: 'Membangun',
  heroTitle2: 'Dunia Impian',
  heroSub: 'Lingkungan Roblox mendetail dan optimal yang disesuaikan untuk gameplay Anda.',
  btnHeroOrder: 'Mulai Pesan',
  sectionPackages: 'Paket Pilihan',
  btnPackageSelect: 'Pilih Paket',
  sectionCheckout: 'Detail Pesanan',
  formName: 'Nama Lengkap',
  formRoblox: 'Username Roblox',
  formDesc: 'Deskripsi Proyek',
  btnNextPayment: 'Lanjut Konfirmasi',
  sectionAssetCatalog: 'Katalog Aset',
  assetCatalogSub: 'Klik gambar untuk melihat detail lebih lanjut.',
  sectionTicketTracker: 'Pelacakan Pesanan',
  ticketTrackerSub: 'Masukkan ID tiket Anda untuk melihat progres pengerjaan developer.',
  btnCheckProgress: 'Cek Progres',
  sectionDiscord: 'Gabung Community',
  discordSub: 'Terhubung dengan developer, dapatkan update cepat, dan intip progres proyek Anda.',
  btnJoinServer: 'Gabung Server',
  footerSlogan: 'Solusi Pengembangan Roblox Profesional & Terukur. Mewujudkan Visi Gameplay Anda Menjadi Realitas Digital Berkualitas Tinggi.',
  orderSuccess: 'Pesanan Berhasil!',
  orderSuccessSub: 'Permintaan Anda telah kami terima. Silakan bergabung ke Discord untuk detail pengerjaan.',
  ticketIdGen: 'ID Tiket Anda',
  orderAnother: 'Pesan Lagi',
};

const LANGUAGES = [
  { name: 'Indonesia', code: 'id' },
  { name: 'English', code: 'en' },
  { name: 'Japanese', code: 'ja' }
];

// --- Sub-Components ---

const Navbar: React.FC<{ 
  currentView: View, 
  setView: (v: View) => void,
  isTranslating: boolean,
  onLanguageSelect: (name: string) => void,
  uiText: typeof DEFAULT_UI_STRINGS
}> = ({ currentView, setView, isTranslating, onLanguageSelect, uiText }) => {
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4 flex items-center justify-between animate-in fade-in slide-in-from-top-4 duration-700">
      <div className="flex items-center gap-4">
        <button onClick={() => setView('home')} className="flex items-center gap-2 group">
          <div className="bg-red-600 p-2 rounded-lg group-hover:scale-110 transition-transform"><Gamepad2 className="text-white w-6 h-6" /></div>
          <span className="text-2xl font-black tracking-tighter uppercase font-jakarta text-white">SENYOSTUDIO</span>
        </button>

        <div className="relative ml-2">
          <button 
            onClick={() => setLangMenuOpen(!langMenuOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-slate-400 hover:text-white"
          >
            <Globe className="w-4 h-4" />
            <ChevronDown className={`w-3 h-3 transition-transform ${langMenuOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {langMenuOpen && (
            <div className="absolute top-full mt-2 left-0 glass p-2 rounded-2xl w-48 shadow-2xl border-white/10 animate-in zoom-in-95">
              <div className="grid grid-cols-1 gap-1">
                {LANGUAGES.map((lang) => (
                  <button 
                    key={lang.code}
                    disabled={isTranslating}
                    onClick={() => { onLanguageSelect(lang.name); setLangMenuOpen(false); }}
                    className="w-full text-left px-4 py-2 rounded-xl hover:bg-blue-600/20 text-xs font-bold text-slate-300 hover:text-white transition-colors flex items-center justify-between group"
                  >
                    {lang.name}
                    {isTranslating ? <Loader2 className="w-3 h-3 animate-spin" /> : <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all"/>}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="hidden md:flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-slate-400">
        <button onClick={() => setView('home')} className={`${currentView === 'home' ? 'text-blue-500' : 'hover:text-white'} transition-colors`}>{uiText.navHome}</button>
        <button onClick={() => setView('portfolio')} className={`${currentView === 'portfolio' ? 'text-blue-500' : 'hover:text-white'} transition-colors`}>{uiText.navPortfolio}</button>
        <button onClick={() => setView('catalog')} className={`${currentView === 'catalog' ? 'text-blue-500' : 'hover:text-white'} transition-colors`}>{uiText.navCatalog}</button>
        <button onClick={() => setView('tickets')} className={`${currentView === 'tickets' ? 'text-blue-500' : 'hover:text-white'} transition-colors`}>{uiText.navTickets}</button>
        <button onClick={() => setView('discord')} className={`${currentView === 'discord' ? 'text-blue-500' : 'hover:text-white'} transition-colors`}>{uiText.navDiscord}</button>
        <button onClick={() => { setView('home'); setTimeout(() => document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' }), 100); }} className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-full font-bold shadow-lg shadow-blue-600/20">{uiText.btnOrder}</button>
      </div>
    </nav>
  );
};

// --- Roblox Background Component with Particles ---
const RobloxBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
    }> = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    const init = () => {
      particles = [];
      const count = Math.floor((canvas.width * canvas.height) / 15000);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 2 + 1,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            ctx.lineWidth = 1 - dist / 150;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });
      requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    animate();

    return () => window.removeEventListener('resize', resize);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none">
      <canvas ref={canvasRef} className="absolute inset-0 opacity-40" />
      
      {/* Stud Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1.5px, transparent 1.5px)', backgroundSize: '60px 60px' }}></div>
      
      {/* Floating Elements (Studio Style) */}
      <div className="absolute top-[15%] left-[8%] w-20 h-20 bg-blue-500/5 border border-blue-500/10 rounded-2xl animate-float backdrop-blur-[2px]"></div>
      <div className="absolute top-[50%] right-[10%] w-32 h-32 bg-red-500/5 border border-red-500/10 rounded-3xl animate-float-delayed backdrop-blur-[2px]"></div>
      <div className="absolute bottom-[15%] left-[20%] w-16 h-16 bg-white/5 border border-white/10 rounded-xl animate-float shadow-2xl"></div>
      
      {/* Blurred Roblox Characters (Atmospheric) */}
      <img 
        src="https://images.unsplash.com/photo-1614680376593-902f74cf0d41?auto=format&fit=crop&q=80&w=800" 
        className="absolute top-[-5%] right-[-5%] w-[40rem] h-[40rem] opacity-[0.03] grayscale blur-3xl animate-slow-spin pointer-events-none" 
        alt="" 
      />
      <img 
        src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800" 
        className="absolute bottom-[-10%] left-[-10%] w-[35rem] h-[35rem] opacity-[0.02] grayscale blur-2xl animate-float-delayed pointer-events-none" 
        alt="" 
      />
      
      {/* Aesthetic Light Glows */}
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[150px]"></div>
      <div className="absolute bottom-[10%] right-[20%] w-[600px] h-[600px] bg-red-600/5 rounded-full blur-[180px]"></div>
    </div>
  );
};

// --- Komponen Utama ---

export default function App() {
  const [view, setView] = useState<View>('home');
  const [lastQueue, setLastQueue] = useState(0);
  
  const [packages, setPackages] = useState<MapPackage[]>(INITIAL_PACKAGES);
  const [portfolio, setPortfolio] = useState<PortfolioProject[]>(INITIAL_PORTFOLIO);
  const [catalog, setCatalog] = useState<CatalogItem[]>(INITIAL_CATALOG);
  const [uiText, setUiText] = useState(DEFAULT_UI_STRINGS);
  
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  const [orderStatus, setOrderStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [orderStep, setOrderStep] = useState(1);
  const [isTranslatingPage, setIsTranslatingPage] = useState(false);

  // GitHub Sync State
  const [githubConfig, setGithubConfig] = useState({ token: '', repo: '', branch: 'main' });
  const [isGithubSyncing, setIsGithubSyncing] = useState(false);
  
  const [orderDetails, setOrderDetails] = useState<OrderDetails>({
    customerName: '', robloxId: '', discordId: '', mapType: MapCategory.SIMULATOR, packageId: '', budget: 100, description: '', serviceType: 'Building'
  });

  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [selectedAsset, setSelectedAsset] = useState<CatalogItem | null>(null);
  const [editingPortfolio, setEditingPortfolio] = useState<PortfolioProject | null>(null);
  const [editingCatalog, setEditingCatalog] = useState<CatalogItem | null>(null);
  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null);
  const [ticketSearch, setTicketSearch] = useState('');
  const [foundTicket, setFoundTicket] = useState<Ticket | null>(null);

  // Scroll Reveal Observer
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.reveal');
    elements.forEach(el => observer.observe(el));

    return () => elements.forEach(el => observer.unobserve(el));
  }, [view, isAdminAuthenticated, tickets, portfolio, catalog]);

  useEffect(() => { window.scrollTo(0, 0); }, [view]);

  const handleLanguageSelect = async (langName: string) => {
    setIsTranslatingPage(true);
    try {
      const translatedUI = await translateBatch(uiText, langName);
      setUiText(translatedUI);
      const translatedPackages = await translateBatch(packages, langName);
      setPackages(translatedPackages);
      const translatedPortfolio = await translateBatch(portfolio, langName);
      setPortfolio(translatedPortfolio);
      const translatedCatalog = await translateBatch(catalog, langName);
      setCatalog(translatedCatalog);
    } catch (e) {
      console.error("Translation failed", e);
    } finally {
      setIsTranslatingPage(false);
    }
  };

  const handleDescriptionBlur = async () => {
    if (!orderDetails.description.trim() || orderDetails.description.length < 20) return;
    setIsAnalyzing(true);
    const result = await analyzeMapRequirement(orderDetails.description);
    if (result) setAnalysis(result);
    setIsAnalyzing(false);
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) callback(event.target.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const sendToDiscordWebhook = async (ticketId: string, details: OrderDetails) => {
    const color = details.serviceType === 'Building' ? 3447003 : details.serviceType === 'Scripting' ? 10181046 : 15158332;
    
    const embed = {
      title: "🚀 Pesanan Baru Masuk!",
      description: `Seseorang baru saja melakukan pemesanan melalui website **SENYOSTUDIO**.`,
      color: color,
      fields: [
        { name: "🆔 ID Tiket", value: `\`${ticketId}\``, inline: true },
        { name: "👤 Nama Pelanggan", value: details.customerName, inline: true },
        { name: "🎮 Roblox ID", value: details.robloxId || "-", inline: true },
        { name: "🛠️ Layanan", value: details.serviceType, inline: true },
        { name: "📦 Paket", value: details.packageId || "Custom/None", inline: true },
        { name: "📝 Deskripsi Proyek", value: details.description },
      ],
      footer: { text: "SENYOSTUDIO Orders System • " + new Date().toLocaleString() },
      thumbnail: { url: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?auto=format&fit=crop&q=80&w=200" }
    };

    try {
      await fetch(DISCORD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ embeds: [embed] })
      });
    } catch (err) {
      console.error("Gagal mengirim notifikasi Discord:", err);
    }
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOrderStatus('submitting');
    
    setTimeout(async () => { 
      const nextQueue = lastQueue + 1;
      const ticketId = `SENYO-${nextQueue}`;
      
      const newTicket: Ticket = {
        id: ticketId,
        customerName: orderDetails.customerName,
        projectName: `[${orderDetails.serviceType}] ${orderDetails.description.substring(0, 30)}...`,
        status: 'Queue',
        date: new Date().toLocaleDateString(),
        progress: 0,
        devNote: `Pesanan untuk ${orderDetails.serviceType} telah dikonfirmasi.`
      };

      await sendToDiscordWebhook(ticketId, orderDetails);

      setLastQueue(nextQueue);
      setTickets([newTicket, ...tickets]);
      setOrderDetails(prev => ({...prev, queueNumber: nextQueue}));
      setOrderStatus('success'); 
    }, 2000);
  };

  const findTicket = () => {
    const t = tickets.find(x => x.id.toUpperCase() === ticketSearch.toUpperCase());
    setFoundTicket(t || null);
    if (!t) alert('Tiket tidak ditemukan!');
  };

  const syncToGithub = async () => {
    if (!githubConfig.token || !githubConfig.repo) {
      alert('Harap isi Token dan Repo di bagian Pengaturan GitHub.');
      return;
    }

    setIsGithubSyncing(true);
    const dataToSave = {
      tickets,
      portfolio,
      catalog,
      lastQueue,
      updatedAt: new Date().toISOString()
    };

    const content = btoa(JSON.stringify(dataToSave, null, 2));
    const path = 'data.json';
    const url = `https://api.github.com/repos/${githubConfig.repo}/contents/${path}`;

    try {
      const getRes = await fetch(url, {
        headers: { 'Authorization': `token ${githubConfig.token}` }
      });
      let sha = '';
      if (getRes.ok) {
        const fileData = await getRes.json();
        sha = fileData.sha;
      }

      const putRes = await fetch(url, {
        method: 'PUT',
        headers: {
          'Authorization': `token ${githubConfig.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: 'Update backup data from SENYOSTUDIO CMS',
          content: content,
          branch: githubConfig.branch,
          sha: sha || undefined
        })
      });

      if (putRes.ok) {
        alert('Data berhasil disinkronkan ke GitHub!');
      } else {
        const errData = await putRes.json();
        alert(`Gagal: ${errData.message}`);
      }
    } catch (err) {
      console.error(err);
      alert('Terjadi kesalahan jaringan saat mencoba sinkronisasi.');
    } finally {
      setIsGithubSyncing(false);
    }
  };

  const renderView = () => {
    const viewClass = "view-enter";
    switch(view) {
      case 'portfolio': return (
        <div className={`pt-32 px-6 max-w-7xl mx-auto min-h-screen ${viewClass} relative z-10`}>
          <h2 className="text-6xl font-black mb-10 uppercase tracking-tighter text-white">Portofolio</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolio.map((item, idx) => (
              <div key={item.id} onClick={() => setSelectedProject(item)} className={`group cursor-pointer reveal active stagger-${(idx % 4) + 1}`}>
                <div className="aspect-[4/3] rounded-[2.5rem] overflow-hidden mb-6 border border-white/5 relative shadow-xl">
                  <img src={item.image} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 flex items-end p-8 opacity-0 group-hover:opacity-100 transition-all">
                    <span className="text-white font-bold uppercase text-[10px] tracking-widest flex items-center gap-2">Lihat Proyek <Maximize2 className="w-3 h-3"/></span>
                  </div>
                </div>
                <h3 className="text-2xl font-black text-white group-hover:text-blue-400 uppercase transition-colors">{item.title}</h3>
                <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{item.category}</span>
              </div>
            ))}
          </div>
          {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
        </div>
      );
      case 'catalog': return (
        <div className={`pt-32 px-6 max-w-7xl mx-auto min-h-screen ${viewClass} relative z-10`}>
          <h2 className="text-5xl font-black mb-4 uppercase text-white tracking-tighter">Katalog Aset</h2>
          <p className="text-slate-400 mb-12 uppercase tracking-widest text-[10px] font-bold">{uiText.assetCatalogSub}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {catalog.map((item, idx) => (
              <div key={item.id} onClick={() => setSelectedAsset(item)} className={`glass rounded-3xl overflow-hidden border-white/5 group cursor-pointer hover:border-white/20 transition-all reveal active stagger-${(idx % 4) + 1}`}>
                <div className="aspect-square overflow-hidden"><img src={item.image} className="w-full h-full object-cover transition-transform group-hover:scale-110" /></div>
                <div className="p-6">
                  <span className="text-[10px] text-blue-400 font-black uppercase mb-1 block">{item.category}</span>
                  <h3 className="text-lg font-bold text-slate-100 uppercase transition-colors group-hover:text-blue-400">{item.name}</h3>
                </div>
              </div>
            ))}
          </div>
          {selectedAsset && <AssetModal asset={selectedAsset} onClose={() => setSelectedAsset(null)} />}
        </div>
      );
      case 'tickets': return (
        <div className={`pt-40 px-6 min-h-screen max-w-2xl mx-auto text-center ${viewClass} relative z-10`}>
          <h2 className="text-5xl font-black mb-4 uppercase text-white tracking-tighter">{uiText.sectionTicketTracker}</h2>
          <p className="text-slate-500 mb-12 uppercase text-[10px] font-black tracking-widest">{uiText.ticketTrackerSub}</p>
          <div className="glass p-8 rounded-[2.5rem] border-white/5 shadow-2xl flex flex-col gap-4">
            <div className="flex gap-2">
              <input value={ticketSearch} onChange={e => setTicketSearch(e.target.value)} placeholder="Contoh: SENYO-1" className="flex-1 bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white font-mono uppercase tracking-widest outline-none focus:border-blue-500 transition-all" />
              <button onClick={findTicket} className="bg-blue-600 p-4 rounded-2xl text-white hover:bg-blue-500 transition-all"><Search className="w-6 h-6"/></button>
            </div>
            {foundTicket && (
              <div className="mt-8 text-left space-y-8 animate-in fade-in slide-in-from-top-4">
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <div>
                    <h3 className="text-2xl font-black text-white">{foundTicket.id}</h3>
                    <p className="text-xs text-slate-500">{foundTicket.customerName} - {foundTicket.date}</p>
                  </div>
                  <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    foundTicket.status === 'Completed' ? 'bg-green-500/20 text-green-500' : 
                    foundTicket.status === 'Belum DP' ? 'bg-orange-500/20 text-orange-500' :
                    foundTicket.status === 'Belum Lunas' ? 'bg-red-500/20 text-red-500' : 'bg-blue-500/20 text-blue-500'
                  }`}>{foundTicket.status}</div>
                </div>
                <div>
                   <div className="flex justify-between text-[10px] font-black uppercase text-slate-500 mb-2">
                     <span>Progres</span>
                     <span>{foundTicket.progress}%</span>
                   </div>
                   <div className="h-3 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
                     <div className="h-full bg-blue-600 transition-all duration-1000" style={{ width: `${foundTicket.progress}%` }}></div>
                   </div>
                </div>
                <div className="bg-blue-600/10 border border-blue-500/20 rounded-2xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                  <h4 className="text-[9px] font-black uppercase text-blue-400 mb-2">Catatan Developer:</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">{foundTicket.devNote || "Sedang meninjau permintaan..."}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      );
      case 'discord': return (
        <div className={`pt-40 px-6 min-h-screen flex items-center justify-center ${viewClass} relative z-10`}>
          <div className="glass p-12 md:p-20 rounded-[4rem] text-center border-white/5 max-w-3xl w-full relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#5865F2]/10 rounded-full blur-[80px]"></div>
            <MessageCircle className="w-16 h-16 text-[#5865F2] mx-auto mb-10 animate-bounce" />
            <h2 className="text-5xl font-black mb-8 uppercase text-white tracking-tighter">Gabung Community</h2>
            <p className="text-slate-400 text-xl mb-12 font-medium">{uiText.discordSub}</p>
            <a href={DISCORD_INVITE_URL} target="_blank" className="bg-[#5865F2] text-white px-12 py-5 rounded-3xl font-black text-xl flex items-center gap-4 mx-auto w-fit uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-xl shadow-[#5865F2]/20">{uiText.btnJoinServer} <Users className="w-6 h-6"/></a>
          </div>
        </div>
      );
      case 'admin': {
        if (!isAdminAuthenticated) {
          return (
            <div className={`pt-40 flex flex-col items-center px-6 min-h-[60vh] ${viewClass} relative z-10`}>
              <div className="glass p-10 rounded-[2.5rem] w-full max-w-md text-center shadow-2xl border-white/5">
                <Lock className="w-12 h-12 text-blue-500 mx-auto mb-6" />
                <h2 className="text-3xl font-black mb-6 uppercase text-white tracking-tighter">Akses Admin</h2>
                <input 
                  type="password" 
                  placeholder="PIN" 
                  maxLength={4} 
                  className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-center text-3xl tracking-[0.5em] mb-6 text-white outline-none focus:border-blue-500 transition-all" 
                  onChange={(e) => {
                    if (e.target.value === '1234') {
                      setIsAdminAuthenticated(true);
                    }
                  }} 
                />
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Gunakan PIN: 1234</p>
              </div>
            </div>
          );
        }
        return (
          <div className={`pt-32 px-6 max-w-7xl mx-auto min-h-screen pb-40 ${viewClass} relative z-10`}>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4 reveal active">
              <div>
                <h2 className="text-4xl font-black uppercase text-white tracking-tighter">Admin <span className="text-blue-500">Dashboard</span></h2>
                <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">Kelola Seluruh Data Studio Anda</p>
              </div>
              <div className="flex gap-4">
                <button onClick={() => setIsAdminAuthenticated(false)} className="text-slate-400 bg-white/5 px-4 py-2 rounded-xl transition-all hover:text-white border border-white/5 text-[10px] font-black uppercase"><LogOut className="w-4 h-4 inline mr-2"/> Logout</button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
               {/* Tiket */}
               <div className="glass p-8 rounded-[2rem] flex flex-col gap-6 shadow-2xl border-white/5 reveal active stagger-1">
                 <h3 className="text-xl font-bold text-slate-100 flex items-center gap-3"><Activity className="w-5 h-5 text-green-500"/> Kelola Tiket</h3>
                 <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scroll">
                   {tickets.length === 0 && <p className="text-xs text-slate-500 italic text-center py-10">Belum ada pesanan aktif.</p>}
                   {tickets.map(t => (
                     <div key={t.id} className="bg-slate-900/50 p-4 rounded-xl border border-white/5 hover:border-blue-500/30 transition-all">
                       <div className="flex justify-between mb-2"><span className="font-bold text-white text-sm">{t.id}</span><span className={`text-[9px] font-black uppercase ${t.status === 'Completed' ? 'text-green-500' : t.status === 'Belum DP' ? 'text-orange-500' : t.status === 'Belum Lunas' ? 'text-red-500' : 'text-blue-400'}`}>{t.status}</span></div>
                       <p className="text-[10px] text-slate-500 mb-4 truncate">{t.customerName}</p>
                       <div className="flex gap-2">
                         <button onClick={() => setEditingTicket(t)} className="flex-1 py-2 bg-blue-600/10 text-blue-400 border border-blue-500/20 rounded-lg text-[9px] font-black uppercase hover:bg-blue-600/20">Edit</button>
                         <button onClick={() => setTickets(tickets.filter(x => x.id !== t.id))} className="p-2 bg-red-600/10 text-red-400 border border-red-500/20 rounded-lg hover:bg-red-600/20"><Trash2 className="w-3 h-3"/></button>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>

               {/* Portofolio */}
               <div className="glass p-8 rounded-[2rem] flex flex-col gap-6 shadow-2xl border-white/5 reveal active stagger-2">
                 <div className="flex justify-between items-center">
                   <h3 className="text-xl font-bold text-slate-100 flex items-center gap-3"><ImageIcon className="w-5 h-5 text-blue-500"/> Portofolio</h3>
                   <button onClick={() => setEditingPortfolio({ id: Date.now(), title: '', image: '', category: MapCategory.SIMULATOR, tags: [], description: '', stats: { parts: '0', size: '100x100', time: '1 Day' } })} className="bg-blue-600 p-2 rounded-lg text-white hover:scale-110 transition-transform"><Plus className="w-4 h-4"/></button>
                 </div>
                 <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scroll">
                   {portfolio.map(p => (
                     <div key={p.id} className="flex items-center gap-4 bg-slate-900/50 p-3 rounded-xl border border-white/5 hover:border-blue-500/30 transition-all">
                        <img src={p.image} className="w-10 h-10 rounded-lg object-cover" />
                        <div className="flex-1 truncate text-sm font-bold text-white">{p.title}</div>
                        <div className="flex gap-2">
                          <button onClick={() => setEditingPortfolio(p)} className="p-2 text-blue-400 hover:scale-125 transition-transform"><Edit2 className="w-3 h-3"/></button>
                          <button onClick={() => setPortfolio(portfolio.filter(x => x.id !== p.id))} className="p-2 text-red-400 hover:scale-125 transition-transform"><Trash2 className="w-3 h-3"/></button>
                        </div>
                     </div>
                   ))}
                 </div>
               </div>

               {/* Katalog */}
               <div className="glass p-8 rounded-[2rem] flex flex-col gap-6 shadow-2xl border-white/5 reveal active stagger-3">
                 <div className="flex justify-between items-center">
                   <h3 className="text-xl font-bold text-slate-100 flex items-center gap-3"><Layout className="w-5 h-5 text-red-500"/> Katalog</h3>
                   <button onClick={() => setEditingCatalog({ id: `c${Date.now()}`, name: '', image: '', category: 'Assets', description: '' })} className="bg-red-600 p-2 rounded-lg text-white hover:scale-110 transition-transform"><Plus className="w-4 h-4"/></button>
                 </div>
                 <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scroll">
                   {catalog.map(c => (
                     <div key={c.id} className="flex items-center gap-4 bg-slate-900/50 p-3 rounded-xl border border-white/5 hover:border-red-500/30 transition-all">
                        <img src={c.image} className="w-10 h-10 rounded-lg object-cover" />
                        <div className="flex-1 truncate text-sm font-bold text-white">{c.name}</div>
                        <div className="flex gap-2">
                          <button onClick={() => setEditingCatalog(c)} className="p-2 text-blue-400 hover:scale-125 transition-transform"><Edit2 className="w-3 h-3"/></button>
                          <button onClick={() => setCatalog(catalog.filter(x => x.id !== c.id))} className="p-2 text-red-400 hover:scale-125 transition-transform"><Trash2 className="w-3 h-3"/></button>
                        </div>
                     </div>
                   ))}
                 </div>
               </div>
            </div>

            {/* GitHub Sync Section */}
            <div className="glass p-10 rounded-[3rem] border-white/10 reveal active stagger-4">
               <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                  <div className="max-w-md">
                     <h3 className="text-2xl font-black text-white flex items-center gap-3 uppercase tracking-tighter"><Github className="w-6 h-6 text-slate-300"/> Sinkronisasi GitHub</h3>
                     <p className="text-slate-400 text-sm mt-2 font-medium">Cadangkan seluruh data studio Anda secara permanen ke repositori GitHub untuk keamanan ekstra dan persistensi data.</p>
                  </div>
                  <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <label className="text-[9px] font-black text-slate-500 uppercase px-1">GitHub PAT (Token)</label>
                        <input type="password" placeholder="ghp_xxxxxxxxxxxx" className="w-full bg-slate-900 border border-white/5 rounded-xl px-4 py-3 text-white text-xs" value={githubConfig.token} onChange={e => setGithubConfig({...githubConfig, token: e.target.value})} />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[9px] font-black text-slate-500 uppercase px-1">Repositori (owner/repo)</label>
                        <input placeholder="username/senyostudio-data" className="w-full bg-slate-900 border border-white/5 rounded-xl px-4 py-3 text-white text-xs" value={githubConfig.repo} onChange={e => setGithubConfig({...githubConfig, repo: e.target.value})} />
                     </div>
                  </div>
                  <button 
                    disabled={isGithubSyncing}
                    onClick={syncToGithub} 
                    className="bg-white text-black px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-blue-400 hover:text-white transition-all flex items-center gap-3 shrink-0 disabled:opacity-50"
                  >
                    {isGithubSyncing ? <RefreshCw className="w-4 h-4 animate-spin"/> : <RefreshCw className="w-4 h-4"/>}
                    Simpan ke GitHub
                  </button>
               </div>
            </div>

            {/* Modals Admin Edit */}
            {editingTicket && (
              <div className="fixed inset-0 z-[600] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
                <div className="glass w-full max-w-lg rounded-[2.5rem] p-10 border-white/5 animate-in zoom-in-95">
                  <div className="flex justify-between mb-8"><h3 className="text-2xl font-black text-white uppercase tracking-tighter">Edit Tiket {editingTicket.id}</h3><button onClick={() => setEditingTicket(null)}><X className="text-slate-500"/></button></div>
                  <div className="space-y-6">
                    <div>
                      <label className="text-[10px] font-black uppercase text-slate-500 block mb-2">Status Pekerjaan</label>
                      <select className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500" value={editingTicket.status} onChange={e => setEditingTicket({...editingTicket, status: e.target.value as any})}>
                        {['Queue', 'In Progress', 'Belum Lunas', 'Belum DP', 'Completed'].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] font-black uppercase text-slate-500 block mb-2">Progres Pengerjaan (%)</label>
                      <input type="range" min="0" max="100" className="w-full accent-blue-500" value={editingTicket.progress} onChange={e => setEditingTicket({...editingTicket, progress: parseInt(e.target.value)})} />
                      <div className="text-center text-blue-500 font-bold mt-2 font-mono">{editingTicket.progress}%</div>
                    </div>
                    <div>
                      <label className="text-[10px] font-black uppercase text-slate-500 block mb-2">Catatan Developer</label>
                      <textarea className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white h-24 outline-none focus:border-blue-500" value={editingTicket.devNote} onChange={e => setEditingTicket({...editingTicket, devNote: e.target.value})} placeholder="Apa yang sedang dikerjakan?" />
                    </div>
                    <button onClick={() => { setTickets(tickets.map(t => t.id === editingTicket.id ? editingTicket : t)); setEditingTicket(null); }} className="w-full py-4 bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-blue-600/20 uppercase tracking-widest hover:scale-105 active:scale-95 transition-all">Simpan Perubahan</button>
                  </div>
                </div>
              </div>
            )}

            {editingPortfolio && (
              <div className="fixed inset-0 z-[600] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
                <div className="glass w-full max-w-2xl rounded-[2.5rem] p-10 border-white/5 animate-in zoom-in-95 overflow-y-auto max-h-[90vh] custom-scroll">
                  <div className="flex justify-between mb-8"><h3 className="text-2xl font-black text-white uppercase tracking-tighter">Editor Portofolio</h3><button onClick={() => setEditingPortfolio(null)}><X className="text-slate-500"/></button></div>
                  <div className="space-y-6">
                    <input className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white" value={editingPortfolio.title} onChange={e => setEditingPortfolio({...editingPortfolio, title: e.target.value})} placeholder="Judul Proyek" />
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-slate-900 rounded-xl overflow-hidden shrink-0 border border-white/10">{editingPortfolio.image && <img src={editingPortfolio.image} className="w-full h-full object-cover"/>}</div>
                      <label className="flex-1 cursor-pointer bg-white/5 border border-white/10 rounded-xl py-4 text-center text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-colors"><Upload className="w-4 h-4 inline mr-2"/> Upload Gambar<input type="file" className="hidden" accept="image/*" onChange={e => handleImageFileChange(e, (url) => setEditingPortfolio({...editingPortfolio, image: url}))}/></label>
                    </div>
                    <textarea className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white h-32" value={editingPortfolio.description} onChange={e => setEditingPortfolio({...editingPortfolio, description: e.target.value})} placeholder="Deskripsi Proyek" />
                    <button onClick={() => {
                      const exists = portfolio.find(x => x.id === editingPortfolio.id);
                      if (exists) setPortfolio(portfolio.map(x => x.id === editingPortfolio.id ? editingPortfolio : x));
                      else setPortfolio([editingPortfolio, ...portfolio]);
                      setEditingPortfolio(null);
                    }} className="w-full py-4 bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-blue-600/20 uppercase tracking-widest hover:scale-105 active:scale-95 transition-all">Simpan Proyek</button>
                  </div>
                </div>
              </div>
            )}

            {editingCatalog && (
               <div className="fixed inset-0 z-[600] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
                 <div className="glass w-full max-w-xl rounded-[2.5rem] p-10 border-white/5 animate-in zoom-in-95">
                    <div className="flex justify-between mb-8"><h3 className="text-2xl font-black text-white uppercase tracking-tighter">Editor Katalog</h3><button onClick={() => setEditingCatalog(null)}><X className="text-slate-500"/></button></div>
                    <div className="space-y-6">
                       <input className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white" value={editingCatalog.name} onChange={e => setEditingCatalog({...editingCatalog, name: e.target.value})} placeholder="Nama Aset" />
                       <div className="flex items-center gap-4">
                         <div className="w-16 h-16 bg-slate-900 rounded-xl overflow-hidden shrink-0 border border-white/10">{editingCatalog.image && <img src={editingCatalog.image} className="w-full h-full object-cover"/>}</div>
                         <label className="flex-1 cursor-pointer bg-white/5 border border-white/10 rounded-xl py-4 text-center text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-colors"><Upload className="w-4 h-4 inline mr-2"/> Upload File<input type="file" className="hidden" accept="image/*" onChange={e => handleImageFileChange(e, (url) => setEditingCatalog({...editingCatalog, image: url}))}/></label>
                       </div>
                       <textarea className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white h-24" value={editingCatalog.description} onChange={e => setEditingCatalog({...editingCatalog, description: e.target.value})} placeholder="Deskripsi Aset" />
                       <button onClick={() => {
                          const exists = catalog.find(x => x.id === editingCatalog.id);
                          if (exists) setCatalog(catalog.map(x => x.id === editingCatalog.id ? editingCatalog : x));
                          else setCatalog([editingCatalog, ...catalog]);
                          setEditingCatalog(null);
                       }} className="w-full py-4 bg-red-600 text-white font-black rounded-2xl shadow-xl shadow-red-600/20 uppercase tracking-widest hover:scale-105 active:scale-95 transition-all">Simpan Aset</button>
                    </div>
                 </div>
               </div>
            )}
          </div>
        );
      }
      default: return (
        <div className={viewClass}>
          <HomeView 
            orderDetails={orderDetails} setOrderDetails={setOrderDetails} handleDescriptionBlur={handleDescriptionBlur} 
            isAnalyzing={isAnalyzing} analysis={analysis} orderStatus={orderStatus} 
            handleOrderSubmit={handleOrderSubmit} setOrderStatus={setOrderStatus} 
            orderStep={orderStep} setOrderStep={setOrderStep}
            uiText={uiText} packages={packages}
          />
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-500/30 overflow-x-hidden relative">
      <RobloxBackground />
      <Navbar 
        currentView={view} 
        setView={setView} 
        isTranslating={isTranslatingPage} 
        onLanguageSelect={handleLanguageSelect}
        uiText={uiText}
      />
      <div className={`transition-all duration-700 relative z-10 ${isTranslatingPage ? 'opacity-40 blur-sm scale-[0.98]' : ''}`}>
        {renderView()}
      </div>
      <footer className="py-20 px-6 border-t border-white/5 mt-20 bg-slate-950 relative overflow-hidden z-10">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
           <div>
              <button onClick={() => setView('home')} className="flex items-center gap-2 mb-4 group transition-opacity hover:opacity-80">
                <Gamepad2 className="text-red-600 w-8 h-8 group-hover:scale-110 transition-transform"/>
                <span className="text-2xl font-black uppercase text-white tracking-tighter">SENYOSTUDIO</span>
              </button>
              <p className="text-slate-500 text-sm max-w-sm font-medium leading-relaxed">{uiText.footerSlogan}</p>
           </div>
           <div className="flex flex-wrap items-center justify-center gap-8 text-slate-400 text-[10px] font-black uppercase tracking-widest">
            <button onClick={() => setView('home')} className="hover:text-white transition-colors">Beranda</button>
            <button onClick={() => setView('portfolio')} className="hover:text-white transition-colors">Portofolio</button>
            <button onClick={() => setView('catalog')} className="hover:text-white transition-colors">Katalog</button>
            <button onClick={() => setView('tickets')} className="hover:text-white transition-colors">Cek Tiket</button>
            <button 
              onClick={() => {
                setIsAdminAuthenticated(false); 
                setView('admin');
              }} 
              className={`px-4 py-2 rounded-lg transition-all border border-white/5 ${view === 'admin' ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-500/20' : 'bg-white/5 hover:bg-white/10 hover:text-white'}`}
            >
              Admin
            </button>
          </div>
          <div className="flex items-center gap-6 text-slate-500">
            <Twitter className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
            <Instagram className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
            <Github className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] font-black uppercase tracking-[0.2em] text-slate-600">
          <div>© 2024-2025 SENYOSTUDIO - Professional Roblox Development</div>
          <div>All Assets Copyrighted</div>
        </div>
      </footer>
    </div>
  );
}

// --- HomeView ---
const HomeView: React.FC<{
  orderDetails: OrderDetails;
  setOrderDetails: React.Dispatch<React.SetStateAction<OrderDetails>>;
  handleDescriptionBlur: () => void;
  isAnalyzing: boolean;
  analysis: any;
  orderStatus: 'idle' | 'submitting' | 'success';
  handleOrderSubmit: (e: React.FormEvent) => void;
  setOrderStatus: React.Dispatch<React.SetStateAction<'idle' | 'submitting' | 'success'>>;
  orderStep: number;
  setOrderStep: React.Dispatch<React.SetStateAction<number>>;
  uiText: typeof DEFAULT_UI_STRINGS;
  packages: MapPackage[];
}> = ({ orderDetails, setOrderDetails, handleDescriptionBlur, isAnalyzing, analysis, orderStatus, handleOrderSubmit, setOrderStatus, orderStep, setOrderStep, uiText, packages }) => {
  
  const services = [
    { id: 'Building', name: 'Jasa Building', desc: 'Pembuatan peta, tekstur PBR, dan optimasi lingkungan.', icon: <Layers className="w-8 h-8 text-blue-500" /> },
    { id: 'Scripting', name: 'Jasa Scripting', desc: 'Sistem permainan kustom, koding Luau, dan data store.', icon: <Code2 className="w-8 h-8 text-purple-500" /> },
    { id: 'GUI Design', name: 'Jasa Design GUI', desc: 'Antarmuka modern, desain UX, dan ikon kustom.', icon: <Palette className="w-8 h-8 text-red-500" /> },
    { id: 'Paket Lengkap', name: 'Paket Lengkap', desc: 'Solusi All-in-One: Building + Scripting + UI dalam satu paket hemat.', icon: <Box className="w-8 h-8 text-yellow-500" /> }
  ];

  return (
    <div className="flex flex-col relative z-10">
       <section className="pt-48 pb-32 px-6 text-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none"></div>
          <h1 className="text-7xl md:text-9xl font-black mb-8 uppercase text-white tracking-tighter animate-in slide-in-from-bottom-10 duration-1000">
            {uiText.heroTitle1} <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-red-500">{uiText.heroTitle2}</span>
          </h1>
          <h2 className="text-2xl font-black text-slate-500 uppercase tracking-[0.4em] mb-4">Luxurious Studio Solutions</h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-medium">{uiText.heroSub}</p>
          <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-600/20">{uiText.btnHeroOrder}</button>
       </section>

       {/* Layanan Section */}
       <section id="services" className="py-32 px-6 bg-slate-900/5">
         <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-5xl font-black mb-16 uppercase text-white reveal active">Layanan Kami</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((svc, idx) => (
                <div 
                  key={svc.id} 
                  onClick={() => { 
                    setOrderDetails(prev => ({...prev, serviceType: svc.id as ServiceType})); 
                    if (svc.id === 'Paket Lengkap') {
                      document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      setOrderDetails(prev => ({...prev, packageId: ''}));
                      document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="glass p-10 rounded-[3rem] border border-white/5 hover:border-blue-500/40 transition-all group cursor-pointer reveal active text-left relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">{svc.icon}</div>
                  <div className="bg-slate-950 p-4 rounded-2xl w-fit mb-8 group-hover:scale-110 transition-transform shadow-lg">{svc.icon}</div>
                  <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tight">{svc.name}</h3>
                  <p className="text-slate-400 text-sm font-medium mb-10 leading-relaxed">{svc.desc}</p>
                  <div className="flex items-center gap-2 text-blue-500 font-black text-[10px] uppercase group-hover:gap-4 transition-all">Pesan Sekarang <ChevronRight className="w-4 h-4"/></div>
                </div>
              ))}
            </div>
         </div>
       </section>

       {/* Paket Pilihan Section (Hanya relevan untuk Paket Lengkap) */}
       <section id="packages" className={`py-32 px-6 bg-slate-900/10 transition-all duration-500 ${orderDetails.serviceType === 'Paket Lengkap' ? 'opacity-100 scale-100' : 'opacity-40 grayscale pointer-events-none'}`}>
         <div className="max-w-7xl mx-auto text-center">
           <div className="mb-12">
             <h2 className="text-5xl font-black mb-4 uppercase text-white reveal active">{uiText.sectionPackages}</h2>
             <p className="text-yellow-500 font-black uppercase text-[10px] tracking-widest">Khusus Untuk Layanan Paket Lengkap</p>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {packages.map((pkg, idx) => (
               <div key={pkg.id} className={`glass p-10 rounded-[2.5rem] flex flex-col transition-all hover:border-blue-500/50 reveal active stagger-${idx + 1} ${pkg.id === 'pro' ? 'border-blue-500/30 bg-blue-600/5 scale-105 shadow-2xl' : 'border-white/5'}`}>
                 <h3 className="text-2xl font-black mb-4 uppercase text-white tracking-tight">{pkg.name}</h3>
                 <p className="text-slate-400 text-sm mb-10 font-medium leading-relaxed">{pkg.description}</p>
                 <div className="space-y-4 mb-12 flex-1 text-left">
                   {pkg.features.map((f, i) => (
                     <div key={i} className="flex items-center gap-3 text-xs font-bold text-slate-300"><CheckCircle2 className="w-4 h-4 text-blue-500" /> {f}</div>
                   ))}
                 </div>
                 <button onClick={() => { setOrderDetails(prev => ({...prev, packageId: pkg.id})); document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' }); }} className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-[0.98] ${pkg.id === 'pro' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-slate-800 text-slate-300'}`}>{uiText.btnPackageSelect}</button>
               </div>
             ))}
           </div>
         </div>
       </section>

       <section id="order" className="py-32 px-6">
         <div className="max-w-4xl mx-auto glass p-8 md:p-16 rounded-[3.5rem] border-white/10 shadow-3xl reveal active">
            {orderStatus === 'success' ? (
              <div className="text-center py-10 animate-in zoom-in-95">
                 <div className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 border border-green-500/30"><CheckCircle2 className="w-12 h-12"/></div>
                 <h2 className="text-4xl font-black mb-4 uppercase text-white tracking-tighter">{uiText.orderSuccess}</h2>
                 <p className="text-slate-400 mb-10 font-medium">{uiText.orderSuccessSub}</p>
                 <div className="bg-slate-900/80 rounded-[2.5rem] p-10 mb-10 border-white/5 shadow-inner">
                    <div className="text-[10px] uppercase font-black tracking-widest text-slate-500 mb-2">{uiText.ticketIdGen}</div>
                    <div className="text-6xl font-black text-white font-mono uppercase tracking-tighter">SENYO-{orderDetails.queueNumber}</div>
                 </div>
                 <div className="flex flex-col gap-4 items-center">
                    <a href={DISCORD_INVITE_URL} target="_blank" className="bg-[#5865F2] text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#5865F2]/20 flex items-center gap-3">Join Discord <Users className="w-5 h-5"/></a>
                    <button onClick={() => { setOrderStatus('idle'); setOrderStep(1); }} className="text-slate-500 font-black uppercase text-[10px] tracking-widest hover:text-white underline decoration-2">{uiText.orderAnother}</button>
                 </div>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); if(orderStep === 1) setOrderStep(2); else handleOrderSubmit(e); }}>
                 <div className="mb-16">
                    <h2 className="text-4xl font-black mb-2 uppercase text-white tracking-tighter">{uiText.sectionCheckout}</h2>
                    <div className="flex items-center gap-2 mt-2">
                       <span className="text-[10px] font-black uppercase text-blue-500 bg-blue-600/10 px-3 py-1 rounded-full border border-blue-500/20">{orderDetails.serviceType}</span>
                       {orderDetails.packageId && <span className="text-[10px] font-black uppercase text-purple-500 bg-purple-600/10 px-3 py-1 rounded-full border border-purple-500/20">{orderDetails.packageId}</span>}
                    </div>
                    <div className="flex gap-3 mt-6">
                      {[1, 2].map(s => <div key={s} className={`h-2 w-16 rounded-full transition-all duration-500 ${orderStep >= s ? 'bg-blue-600 shadow-lg shadow-blue-500/40' : 'bg-slate-800'}`} />)}
                    </div>
                 </div>
                 {orderStep === 1 ? (
                   <div className="space-y-8 animate-in slide-in-from-right-10 duration-500">
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-slate-500 px-1">{uiText.formName}</label>
                          <input required placeholder="Nama Anda" className="w-full bg-slate-900 border border-white/10 rounded-2xl px-7 py-5 text-white outline-none focus:border-blue-500 transition-all" value={orderDetails.customerName} onChange={e => setOrderDetails({...orderDetails, customerName: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-slate-500 px-1">{uiText.formRoblox}</label>
                          <input required placeholder="Username" className="w-full bg-slate-900 border border-white/10 rounded-2xl px-7 py-5 text-white outline-none focus:border-blue-500 transition-all" value={orderDetails.robloxId} onChange={e => setOrderDetails({...orderDetails, robloxId: e.target.value})} />
                        </div>
                      </div>
                      <div className="space-y-2 relative">
                        <label className="text-[10px] font-black uppercase text-slate-500 px-1">{uiText.formDesc}</label>
                        <textarea required className="w-full bg-slate-900 border border-white/10 rounded-3xl px-7 py-6 h-48 text-white focus:border-blue-500 transition-all outline-none" placeholder={`Jelaskan kebutuhan ${orderDetails.serviceType} Anda...`} value={orderDetails.description} onChange={e => setOrderDetails({...orderDetails, description: e.target.value})} onBlur={handleDescriptionBlur} />
                        {isAnalyzing && <div className="absolute bottom-4 right-4 text-blue-400 text-[10px] font-black uppercase tracking-widest animate-pulse"><Sparkles className="w-3 h-3 inline mr-1"/> Analisis AI...</div>}
                      </div>
                      <button type="submit" className="w-full py-5 bg-blue-600 text-white font-black rounded-2xl uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-blue-600/20">{uiText.btnNextPayment}</button>
                   </div>
                 ) : (
                   <div className="space-y-8 animate-in slide-in-from-right-10 duration-500 text-center relative z-20">
                      <div className="p-10 rounded-3xl bg-blue-600/10 border border-blue-500/20">
                         <MessageCircle className="w-16 h-16 text-blue-500 mx-auto mb-6" />
                         <h3 className="text-2xl font-black text-white uppercase mb-4">Konfirmasi Akhir</h3>
                         <p className="text-slate-400 font-medium mb-8">Data Anda akan dikirim ke tim developer kami. Harap bergabung ke Discord setelah mengirim formulir ini untuk konsultasi pengerjaan.</p>
                         <div className="space-y-3 text-left bg-slate-950 p-6 rounded-2xl border border-white/5 mb-8">
                            <div className="flex justify-between text-[10px] font-black uppercase"><span className="text-slate-500">Layanan</span><span className="text-white">{orderDetails.serviceType}</span></div>
                            {orderDetails.packageId && <div className="flex justify-between text-[10px] font-black uppercase"><span className="text-slate-500">Paket</span><span className="text-white">{orderDetails.packageId}</span></div>}
                            <div className="flex justify-between text-[10px] font-black uppercase"><span className="text-slate-500">Customer</span><span className="text-white">{orderDetails.customerName}</span></div>
                         </div>
                      </div>
                      <div className="flex flex-col gap-6">
                        <button type="submit" disabled={orderStatus === 'submitting'} className="w-full py-6 bg-blue-600 text-white font-black rounded-2xl uppercase tracking-widest flex items-center justify-center gap-4 transition-all active:scale-95 disabled:opacity-50 shadow-xl shadow-blue-600/20">
                          {orderStatus === 'submitting' ? <Loader2 className="animate-spin w-6 h-6"/> : "Kirim & Join Discord"}
                        </button>
                        <button 
                          type="button" 
                          onClick={(e) => { e.preventDefault(); e.stopPropagation(); setOrderStep(1); }} 
                          className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors cursor-pointer relative z-30 py-2"
                        >
                          Kembali Edit Data
                        </button>
                      </div>
                   </div>
                 )}
              </form>
            )}
         </div>
       </section>
    </div>
  );
};

// --- Modals ---
function ProjectModal({ project, onClose }: { project: PortfolioProject, onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative glass w-full max-w-5xl rounded-[3rem] overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 border-white/5 shadow-3xl">
        <button onClick={onClose} className="absolute top-6 right-6 z-10 bg-slate-900/80 hover:bg-slate-800 p-3 rounded-full text-white transition-all"><X/></button>
        <div className="md:w-1/2 h-64 md:h-auto overflow-hidden"><img src={project.image} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" /></div>
        <div className="flex-1 p-8 md:p-14 overflow-y-auto">
          <span className="text-[10px] bg-blue-600/10 text-blue-400 px-4 py-1.5 rounded-full uppercase font-black tracking-widest">{project.category}</span>
          <h2 className="text-5xl font-black my-8 uppercase text-white tracking-tighter">{project.title}</h2>
          <div className="grid grid-cols-3 gap-6 mb-10 text-xs">
            <div><div className="text-slate-500 uppercase font-black tracking-widest mb-1">Parts</div><div className="font-bold text-white">{project.stats.parts}</div></div>
            <div><div className="text-slate-500 uppercase font-black tracking-widest mb-1">Ukuran</div><div className="font-bold text-white">{project.stats.size}</div></div>
            <div><div className="text-slate-500 uppercase font-black tracking-widest mb-1">Waktu</div><div className="font-bold text-white">{project.stats.time}</div></div>
          </div>
          <p className="text-slate-400 leading-relaxed font-medium">{project.description}</p>
        </div>
      </div>
    </div>
  );
}

function AssetModal({ asset, onClose }: { asset: CatalogItem, onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative glass w-full max-w-2xl rounded-[3rem] overflow-hidden animate-in zoom-in-95 border-white/5 shadow-3xl">
        <button onClick={onClose} className="absolute top-6 right-6 z-10 bg-slate-900/80 p-3 rounded-full text-white transition-all"><X/></button>
        <img src={asset.image} className="w-full h-64 object-cover" />
        <div className="p-10">
          <span className="text-[10px] text-red-400 bg-red-600/10 px-4 py-1.5 rounded-full uppercase font-black tracking-widest">{asset.category}</span>
          <h2 className="text-3xl font-black my-6 uppercase text-white tracking-tight">{asset.name}</h2>
          <p className="text-slate-400 font-medium leading-relaxed mb-8">{asset.description}</p>
        </div>
      </div>
    </div>
  );
}
