import { useEffect, useState, type FormEvent } from 'react';
import {
  BarChart3,
  Bot,
  Check,
  ExternalLink,
  Eye,
  Globe,
  Layers,
  Map as MapIcon,
  MapPin,
  MessageSquare,
  PlayCircle,
  Rocket,
  Smartphone,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { AGENCY_CONTACT, buildWhatsAppUrl } from '../data/agencyData';
import { usePreferences } from '../context/PreferencesContext';
import { navigateTo } from '../types/routes';

type DemoCategory = 'all' | 'website' | 'chatbot' | 'maps' | 'saas';
type DemoModalType = 'website' | 'chatbot' | 'maps' | 'saas' | 'bakeflow' | 'contact' | null;
type BakeryCategory = 'all' | 'cakes' | 'snacks' | 'bakery' | 'beverages' | 'party';

interface BakeryItem {
  id: number;
  name: string;
  category: Exclude<BakeryCategory, 'all'>;
  price: number;
  tag: string;
  desc: string;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
}

interface SaasLogEntry {
  id: string;
  client: string;
  service: string;
  amount: number;
  isNew?: boolean;
}

interface BakeFlowMenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  inStock: boolean;
}

interface BakeFlowOrder {
  id: string;
  customer: string;
  phone: string;
  itemName: string;
  qty: number;
  amount: number;
  note: string;
  status: 'Preparing' | 'Completed';
  time: string;
}

const DEFAULT_BAKEFLOW_MENU: BakeFlowMenuItem[] = [
  { id: 1, name: 'Eggless Fresh Cream Cake (500g)', category: 'Cakes & Combos', price: 350, inStock: true },
  { id: 2, name: 'Cake + Flower Bouquet Combo', category: 'Cakes & Combos', price: 599, inStock: true },
  { id: 3, name: 'Pastry & Chocolate Slice', category: 'Cakes & Combos', price: 60, inStock: true },
  { id: 4, name: 'Classic Veg Pizza', category: 'Fast Food', price: 149, inStock: true },
  { id: 5, name: 'Veg & Non-Veg Momos (Plate)', category: 'Fast Food', price: 80, inStock: true },
  { id: 6, name: 'Non-Veg Wrap & Kathi Rolls', category: 'Fast Food', price: 120, inStock: true },
  { id: 7, name: 'Aloo Tikki / Veg Burger', category: 'Fast Food', price: 60, inStock: true },
  { id: 8, name: 'Healthy Bucket Salad', category: 'Bakery & Salad', price: 120, inStock: true },
  { id: 9, name: 'Biscuits, Cookies & Rusk Toast', category: 'Bakery & Salad', price: 90, inStock: true },
  { id: 10, name: 'Hot / Cold Coffee & Beverages', category: 'Beverages', price: 70, inStock: true },
  { id: 11, name: 'Birthday Balloons & Party Items', category: 'Party & Specials', price: 99, inStock: true },
  { id: 12, name: 'Raksha Bandhan Special Gift Pack', category: 'Party & Specials', price: 250, inStock: false },
];

const DEFAULT_BAKEFLOW_ORDERS: BakeFlowOrder[] = [
  {
    id: 'DK-101',
    customer: 'अमित वर्मा',
    phone: '9876500001',
    itemName: 'Eggless Fresh Cream Cake (500g)',
    qty: 1,
    amount: 350,
    note: 'Happy Birthday Ananya, शाम 6 बजे पिकअप',
    status: 'Preparing',
    time: '10:15 AM',
  },
  {
    id: 'DK-102',
    customer: 'नेहा रावत',
    phone: '9876500002',
    itemName: 'Classic Veg Pizza',
    qty: 2,
    amount: 298,
    note: 'Extra oregano & chilli flakes',
    status: 'Completed',
    time: '11:05 AM',
  },
  {
    id: 'DK-103',
    customer: 'सौरभ जोशी',
    phone: '9876500003',
    itemName: 'Cake + Flower Bouquet Combo',
    qty: 1,
    amount: 599,
    note: 'Anniversary special, Patel Nagar',
    status: 'Preparing',
    time: '12:20 PM',
  },
];

const BAKERY_MENU_ITEMS: BakeryItem[] = [
  {
    id: 1,
    name: 'Eggless Fresh Cream Cake (500g)',
    category: 'cakes',
    price: 350,
    tag: 'Bestseller',
    desc: '100% एगलेस ताज़ा केक (चॉकलेट, पाइनएप्पल, बटरस्कॉच)',
  },
  {
    id: 2,
    name: 'Cake + Flower Bouquet Combo',
    category: 'cakes',
    price: 599,
    tag: 'Gift Special',
    desc: 'बर्थडे और एनिवर्सरी के लिए ताज़ा केक और फूलों का गुलदस्ता',
  },
  {
    id: 3,
    name: 'Pastry & Chocolate Slice',
    category: 'cakes',
    price: 60,
    tag: '₹1-200 Range',
    desc: 'सॉफ्ट चॉकलेट ट्रफल और पाइनएप्पल पेस्ट्री',
  },
  {
    id: 4,
    name: 'Raksha Bandhan Special Gift Pack',
    category: 'cakes',
    price: 250,
    tag: 'Festive',
    desc: 'स्पेशल होममेड चॉकलेट्स, कुकीज़ और फेस्टिव पैक',
  },
  {
    id: 5,
    name: 'Classic Veg Pizza',
    category: 'snacks',
    price: 149,
    tag: 'Hot & Cheesy',
    desc: 'ताज़ी सब्जियों और एक्स्ट्रा चीज़ के साथ क्रिस्पी पिज़्ज़ा',
  },
  {
    id: 6,
    name: 'Aloo Tikki / Veg Burger',
    category: 'snacks',
    price: 60,
    tag: 'Popular',
    desc: 'क्रिस्पी टिक्की, चीज़ स्लाइस और स्पेशल सॉस बर्गर',
  },
  {
    id: 7,
    name: 'Grilled Veg Sandwich',
    category: 'snacks',
    price: 70,
    tag: 'Fresh',
    desc: 'चीज़ और ताज़ी सब्जियों से भरपूर ग्रिल्ड सैंडविच',
  },
  {
    id: 8,
    name: 'Veg & Non-Veg Momos (Plate)',
    category: 'snacks',
    price: 80,
    tag: 'Spicy',
    desc: 'स्टीम्ड और फ्राइड मोमोज़ तीखी लाल चटनी के साथ',
  },
  {
    id: 9,
    name: 'Non-Veg Wrap & Kathi Rolls',
    category: 'snacks',
    price: 120,
    tag: 'Chef Special',
    desc: 'मसालेदार चिकन फिलिंग और सॉफ्ट पराठा रोल',
  },
  {
    id: 10,
    name: 'White / Red Sauce Pasta',
    category: 'snacks',
    price: 110,
    tag: 'Italian',
    desc: 'क्रीमी चीज़ पास्ता हर्ब्स और वेजीज़ के साथ',
  },
  {
    id: 11,
    name: 'Chinese Noodles & Manchurian',
    category: 'snacks',
    price: 100,
    tag: 'Chinese',
    desc: 'गरमा-गरम हक्का नूडल्स और मंचूरियन कॉम्बो',
  },
  {
    id: 12,
    name: 'Crispy French Fries & Starters',
    category: 'snacks',
    price: 70,
    tag: 'Crispy',
    desc: 'पेरी-पेरी और क्लासिक सॉल्टेड फ्रेंच फ्राइज़',
  },
  {
    id: 13,
    name: 'Aloo / Paneer Patty',
    category: 'snacks',
    price: 30,
    tag: 'Evening Snack',
    desc: 'बेकरी की ताज़ा और खस्ता पफ पैटी',
  },
  {
    id: 14,
    name: 'Veg Platter & Non-Veg Combo',
    category: 'snacks',
    price: 199,
    tag: 'Value Combo',
    desc: 'स्नैक्स, फ्राइज़, मोमोज़ और कोल्ड ड्रिंक का फुल कॉम्बो',
  },
  {
    id: 15,
    name: 'Healthy Bucket Salad',
    category: 'bakery',
    price: 120,
    tag: 'Healthy',
    desc: 'ताज़ी हरी सब्जियों, पनीर और ड्रेसिंग के साथ हेल्दी सलाद',
  },
  {
    id: 16,
    name: 'Bakery Biscuits & Cookies (Pack)',
    category: 'bakery',
    price: 90,
    tag: 'Fresh Baked',
    desc: 'जीरा, अजवाइन, काजू और चोको-चिप बेकरी बिस्किट',
  },
  {
    id: 17,
    name: 'Crispy Rusk Toast & Fresh Buns',
    category: 'bakery',
    price: 50,
    tag: 'Daily Needs',
    desc: 'चाय के साथ खाने के लिए ताज़ा टोस्ट, बन्स और चीज़ स्लाइस',
  },
  {
    id: 18,
    name: 'Hot Coffee & Cappuccino',
    category: 'beverages',
    price: 50,
    tag: 'Hot',
    desc: 'गरमा-गरम झागदार कॉफ़ी और हॉट बेवरेजेस',
  },
  {
    id: 19,
    name: 'Cold Coffee & Soft Drinks',
    category: 'beverages',
    price: 70,
    tag: 'Chilled',
    desc: 'चिल्ड कोल्ड कॉफ़ी, शेक्स और सभी सॉफ्ट ड्रिंक्स',
  },
  {
    id: 20,
    name: 'Birthday Balloons & Party Products',
    category: 'party',
    price: 99,
    tag: 'Celebration',
    desc: 'बर्थडे कैंडल्स, स्प्रे, हैप्पी बर्थडे बैनर और गुब्बारे',
  },
  {
    id: 21,
    name: 'Assorted Gift Chocolates Box',
    category: 'party',
    price: 150,
    tag: 'Sweet Gift',
    desc: 'गिफ्ट देने के लिए प्रीमियम चॉकलेट बॉक्स',
  },
];

export function LiveDemosShowcase() {
  const { language } = usePreferences();

  const [activeFilter, setActiveFilter] = useState<DemoCategory>('all');
  const [activeModal, setActiveModal] = useState<DemoModalType>(null);

  // 1. Bakery Demo State
  const [bakeryCategory, setBakeryCategory] = useState<BakeryCategory>('all');
  const [bakeryCart, setBakeryCart] = useState<Record<number, number>>({});
  const [custName, setCustName] = useState('');
  const [custAddr, setCustAddr] = useState('');

  // 2. AI Chatbot Demo State
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'ai',
      text:
        language === 'hi'
          ? 'नमस्ते! मैं आपकी एजेंसी का डेमो AI एजेंट हूँ। आप मुझसे "प्राइस", "वेबसाइट", या "Google मैप" के बारे में पूछ सकते हैं।'
          : 'Hello! I am your live demo AI Agent. Ask me about "Price", "Website", or "Google Maps" SEO.',
    },
  ]);

  // 3. SaaS & Mobile Booking Demo State
  const [saasTab, setSaasTab] = useState<'dashboard' | 'mobileapp'>('dashboard');
  const [saasLeads, setSaasLeads] = useState(24);
  const [saasRevenue, setSaasRevenue] = useState(18500);
  const [saasClientInput, setSaasClientInput] = useState('');
  const [saasServiceVal, setSaasServiceVal] = useState('1500');
  const [saasStatus, setSaasStatus] = useState(
    '✓ ऑटो-इनवॉइस और WhatsApp रिमाइंडर सिस्टम सक्रिय है।'
  );
  const [saasLog, setSaasLog] = useState<SaasLogEntry[]>([
    { id: 'log-1', client: 'Devidass Bakers', service: 'Google Map SEO', amount: 1200 },
    { id: 'log-2', client: 'Sharma Clinic', service: 'AI Chatbot Plan', amount: 2500 },
  ]);
  const [appUserName, setAppUserName] = useState('');
  const [appSlotTime, setAppSlotTime] = useState('आज शाम 5:00 PM — डेमो कॉल');
  const [appBookingMsg, setAppBookingMsg] = useState('');

  // 4. Custom Demo Lead Form State
  const [leadName, setLeadName] = useState('');
  const [leadContact, setLeadContact] = useState('');
  const [leadService, setLeadService] = useState('बिज़नेस वेबसाइट');
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  // 5. BakeFlow SaaS State (Devidass Confectionery & Bakers)
  const [bfMenu, setBfMenu] = useState<BakeFlowMenuItem[]>(() => DEFAULT_BAKEFLOW_MENU);
  const [bfOrders, setBfOrders] = useState<BakeFlowOrder[]>(() => DEFAULT_BAKEFLOW_ORDERS);
  const [bfSection, setBfSection] = useState<'orders' | 'menu-stock' | 'whatsapp-crm'>('orders');
  const [bfOrderFilter, setBfOrderFilter] = useState<'all' | 'Preparing' | 'Completed'>('all');
  const [bfCustName, setBfCustName] = useState('');
  const [bfCustPhone, setBfCustPhone] = useState('');
  const [bfItemId, setBfItemId] = useState<number>(DEFAULT_BAKEFLOW_MENU[0].id);
  const [bfQty, setBfQty] = useState<number>(1);
  const [bfAmount, setBfAmount] = useState<number>(DEFAULT_BAKEFLOW_MENU[0].price);
  const [bfNote, setBfNote] = useState('');
  const [bfWaName, setBfWaName] = useState('');
  const [bfWaPhone, setBfWaPhone] = useState('');
  const [bfWaTemplate, setBfWaTemplate] = useState<'cake_ready' | 'offer' | 'feedback'>('cake_ready');
  const [bfWaMsg, setBfWaMsg] = useState(
    'नमस्ते ग्राहक जी,\nDevidass Confectionery & Bakers (Patel Nagar, Kashipur) से अपडेट: आपका ताज़ा एगलेस केक / ऑर्डर तैयार हो गया है!\nसमय: 8:30 AM – 10:00 PM\nसंपर्क: 099176 19695'
  );

  const syncBfTemplate = (tpl: 'cake_ready' | 'offer' | 'feedback', nameVal: string) => {
    const cleanName = nameVal.trim() || 'ग्राहक';
    if (tpl === 'cake_ready') {
      setBfWaMsg(
        `नमस्ते ${cleanName} जी,\nDevidass Confectionery & Bakers (Patel Nagar, Kashipur) से अपडेट: आपका ताज़ा एगलेस केक / ऑर्डर तैयार हो गया है!\nसमय: 8:30 AM – 10:00 PM\nसंपर्क: 099176 19695`
      );
    } else if (tpl === 'offer') {
      setBfWaMsg(
        `नमस्ते ${cleanName} जी,\nDevidass Confectionery & Bakers में ताज़ा Eggless Cakes, Cake + Flower Bouquet Combo, Pizza, Momos और Party Items उपलब्ध हैं!\nऑर्डर करने के लिए रिप्लाई करें या कॉल करें: 099176 19695`
      );
    } else {
      setBfWaMsg(
        `धन्यवाद ${cleanName} जी!\nDevidass Confectionery & Bakers (Near Nirankari Bhawan, Patel Nagar, Kashipur) पर पधारने के लिए शुक्रिया। आपका अनुभव कैसा रहा?`
      );
    }
  };

  const handleBfCreateOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!bfCustName.trim()) return;
    const itemObj = bfMenu.find((m) => m.id === bfItemId) || bfMenu[0];
    const timeStr = new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });
    const created: BakeFlowOrder = {
      id: `DK-${100 + bfOrders.length + 1}`,
      customer: bfCustName.trim(),
      phone: bfCustPhone.trim() || '9917619695',
      itemName: itemObj.name,
      qty: Math.max(1, bfQty),
      amount: Math.max(1, bfAmount),
      note: bfNote.trim() || 'Counter / Regular Order',
      status: 'Preparing',
      time: timeStr,
    };
    setBfOrders((prev) => [created, ...prev]);
    setBfCustName('');
    setBfCustPhone('');
    setBfNote('');
    setBfQty(1);
    setBfAmount(itemObj.price);
  };

  const buildBfOrderWaHref = (ord: BakeFlowOrder) => {
    const cleanPhone = (ord.phone || '9917619695').replace(/\D/g, '');
    const targetPhone =
      cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone || '919917619695';
    const msg =
      `*Devidass Confectionery & Bakers*\nPatel Nagar, Kashipur\n\n` +
      `नमस्ते *${ord.customer}* जी,\n` +
      `आपके ऑर्डर *#${ord.id}* का विवरण:\n` +
      `• आइटम: ${ord.itemName} (×${ord.qty})\n` +
      `• राशि: *₹${ord.amount}*\n` +
      `• स्थिति: ${ord.status === 'Completed' ? 'तैयार / पूरा हो गया ✅' : 'तैयार किया जा रहा है 🍰'}\n` +
      `• नोट: ${ord.note}\n\n` +
      `धन्यवाद! किसी सहायता के लिए कॉल करें: 099176 19695`;
    return `https://wa.me/${targetPhone}?text=${encodeURIComponent(msg)}`;
  };

  const buildBfCustomWaHref = () => {
    const clean = bfWaPhone.replace(/\D/g, '');
    const target = clean.length === 10 ? `91${clean}` : clean || '919917619695';
    return `https://wa.me/${target}?text=${encodeURIComponent(
      bfWaMsg.trim() || 'नमस्ते Devidass Bakers!'
    )}`;
  };

  const bfTotalRevenue = bfOrders.reduce((s, o) => s + Number(o.amount || 0), 0);
  const bfPendingCount = bfOrders.filter((o) => o.status !== 'Completed').length;
  const bfCompletedCount = bfOrders.filter((o) => o.status === 'Completed').length;

  useEffect(() => {
    if (!activeModal) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeModal]);

  const filterTabs: { id: DemoCategory; label: string }[] = [
    { id: 'all', label: language === 'hi' ? 'सभी डेमो (All)' : 'All Live Demos' },
    { id: 'website', label: language === 'hi' ? 'डेमो वेबसाइट्स' : 'Demo Websites' },
    { id: 'chatbot', label: language === 'hi' ? 'AI चैटबॉट / एजेंट' : 'AI ChatBot / Agent' },
    { id: 'maps', label: language === 'hi' ? 'Google मैप्स SEO' : 'Google Maps SEO' },
    { id: 'saas', label: language === 'hi' ? 'ऐप और SaaS मॉडल' : 'App & SaaS Models' },
  ];

  const bakeryCats: { id: BakeryCategory; label: string }[] = [
    { id: 'all', label: 'सभी (21)' },
    { id: 'cakes', label: '🎂 Cakes' },
    { id: 'snacks', label: '🍔 Snacks & Chinese' },
    { id: 'bakery', label: '🥐 Bakery & Salad' },
    { id: 'beverages', label: '☕ Coffee & Drinks' },
    { id: 'party', label: '🎈 Party & Gifts' },
  ];

  const visibleBakeryItems =
    bakeryCategory === 'all'
      ? BAKERY_MENU_ITEMS
      : BAKERY_MENU_ITEMS.filter((item) => item.category === bakeryCategory);

  const bakeryTotals = Object.entries(bakeryCart).reduce(
    (acc, [idStr, qty]) => {
      const item = BAKERY_MENU_ITEMS.find((m) => m.id === Number(idStr));
      if (item && qty > 0) {
        acc.count += qty;
        acc.total += item.price * qty;
      }
      return acc;
    },
    { count: 0, total: 0 }
  );

  const updateCartQty = (itemId: number, delta: number) => {
    setBakeryCart((prev) => {
      const nextQty = (prev[itemId] || 0) + delta;
      if (nextQty <= 0) {
        const clone = { ...prev };
        delete clone[itemId];
        return clone;
      }
      return { ...prev, [itemId]: nextQty };
    });
  };

  const buildBakeryWhatsAppHref = () => {
    const phone = '919917619695';
    const name = custName.trim() || 'Customer';
    const addr = custAddr.trim() || 'Store Pickup';
    const entries = Object.entries(bakeryCart).filter(([, qty]) => qty > 0);

    let msg = `*नया ऑर्डर - Devidass Confectionery & Bakers*\n👤 *नाम:* ${name}\n📍 *पता/मोड:* ${addr}\n\n`;
    if (entries.length === 0) {
      msg += 'नमस्ते, मुझे केक / बेकरी आइटम्स के बारे में जानकारी और ऑर्डर करना है।';
    } else {
      msg += '*ऑर्डर आइटम्स:*\n';
      let total = 0;
      entries.forEach(([idStr, qty], idx) => {
        const item = BAKERY_MENU_ITEMS.find((m) => m.id === Number(idStr));
        if (!item) return;
        const sub = item.price * qty;
        total += sub;
        msg += `${idx + 1}. ${item.name} (${qty} × ₹${item.price}) = ₹${sub}\n`;
      });
      msg += `\n💰 *कुल अनुमानित बिल: ₹${total}*`;
    }
    return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  };

  const handleSendChat = (overrideText?: string) => {
    const text = (overrideText ?? chatInput).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
    };
    setChatMessages((prev) => [...prev, userMsg]);
    if (!overrideText) setChatInput('');

    const lower = text.toLowerCase();
    let reply =
      'धन्यवाद! हमारी टीम आपके बिज़नेस के लिए कस्टम समाधान तैयार कर सकती है। क्या आप अपना WhatsApp नंबर साझा करना चाहेंगे ताकि हम आपको डेमो लिंक भेज सकें?';

    if (
      lower.includes('price') ||
      lower.includes('प्राइस') ||
      lower.includes('कीमत') ||
      lower.includes('cost')
    ) {
      reply =
        'हमारे बेसिक बिज़नेस पैकेज बहुत किफ़ायती दरों से शुरू होते हैं, जिसमें वेबसाइट + AI चैटबॉट शामिल है। फ्री कोटेशन के लिए "फ्री कस्टम डेमो बुक करें" पर क्लिक करें!';
    } else if (lower.includes('map') || lower.includes('मैप') || lower.includes('seo')) {
      reply =
        'Google मैप्स SEO से हम 30 दिनों के अंदर आपके बिज़नेस को लोकल Top-3 में लाने पर काम करते हैं जिससे डायरेक्ट कस्टमर कॉल्स बढ़ती हैं।';
    } else if (
      lower.includes('वेबसाइट') ||
      lower.includes('website') ||
      lower.includes('बेकरी') ||
      lower.includes('bakery')
    ) {
      reply =
        'हम डिजिटल मेन्यू, WhatsApp ऑर्डर कार्ट और 99/100 स्पीड स्कोर के साथ मोबाइल-फर्स्ट वेबसाइट 5–7 दिनों में लाइव कर देते हैं!';
    }

    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        { id: `ai-${Date.now()}`, sender: 'ai', text: reply },
      ]);
    }, 350);
  };

  const handleAddSaasEntry = () => {
    const clientName = saasClientInput.trim() || `नया क्लाइंट #${saasLeads + 1}`;
    const amount = parseInt(saasServiceVal, 10) || 1500;
    const serviceMap: Record<string, string> = {
      '1500': 'Website AMC',
      '2500': 'AI Chatbot Setup',
      '1200': 'Google Map SEO',
    };
    const serviceLabel = serviceMap[saasServiceVal] || 'Website AMC';

    setSaasLeads((prev) => prev + 1);
    setSaasRevenue((prev) => prev + amount);
    setSaasStatus(
      `🎉 ${clientName} का ऑटो-इनवॉइस (₹${amount.toLocaleString('en-IN')}) जनरेट होकर WhatsApp पर भेज दिया गया है!`
    );
    setSaasLog((prev) => [
      {
        id: `log-${Date.now()}`,
        client: clientName,
        service: serviceLabel,
        amount,
        isNew: true,
      },
      ...prev,
    ]);
    setSaasClientInput('');
  };

  const handleMobileBooking = () => {
    const userName = appUserName.trim() || 'Guest User';
    setAppBookingMsg(`✅ धन्यवाद ${userName}! आपका स्लॉट (${appSlotTime}) बुक हो गया है।`);
  };

  const handleLeadSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadContact.trim()) return;
    setLeadSubmitted(true);
  };

  const openContactModal = () => {
    setLeadSubmitted(false);
    setActiveModal('contact');
  };

  const showCard = (cat: Exclude<DemoCategory, 'all'>) =>
    activeFilter === 'all' || activeFilter === cat;

  return (
    <div id="live-demos" className="mt-16 pt-14 border-t border-neutral-200 dark:border-[#262626]">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-neutral-200 dark:border-[#262626]">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-ink">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {language === 'hi'
                ? 'LIVE WORK & PROTOTYPES · इंटरैक्टिव पोर्टफोलियो'
                : 'LIVE WORK & PROTOTYPES · INTERACTIVE DEMOS'}
            </span>
          </p>
          <h3
            className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5]"
            style={{ textWrap: 'balance' }}
          >
            {language === 'hi' ? (
              <>
                हमारा काम खुद बोलता है —{' '}
                <span className="text-accent-ink">Live Demos आज़माएं</span>
              </>
            ) : (
              <>
                Our Work Speaks for Itself —{' '}
                <span className="text-accent-ink">Try Live Demos</span>
              </>
            )}
          </h3>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
            {language === 'hi'
              ? 'सिर्फ वादे नहीं, असली परिणाम देखें। नीचे दिए गए डेमो पर क्लिक करके वेबसाइट्स, AI चैटबॉट, Google मैप रैंकिंग और SaaS मॉडल को लाइव टेस्ट करें।'
              : 'Click any live prototype below to test interactive client websites, AI lead chatbots, Google Maps Local SEO reports, and SaaS dashboards.'}
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          role="group"
          aria-label="Filter interactive live demos"
          className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-neutral-100 dark:bg-[#161616] border border-neutral-200 dark:border-[#2E2E2E] rounded-control self-start md:self-auto"
        >
          {filterTabs.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                aria-pressed={active}
                className={`px-3 py-1.5 text-xs font-medium rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-accent text-on-accent font-semibold'
                    : 'text-neutral-600 dark:text-[#B8B8B8] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 Interactive Demo Cards */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {/* Card 1: Devidass Bakery Demo Website */}
        {showCard('website') && (
          <article className="group bg-white dark:bg-[#141414] rounded-card border border-neutral-200 dark:border-[#333333] overflow-hidden flex flex-col transition-colors hover:border-accent">
            <div className="relative h-56 bg-gradient-to-br from-blue-600 to-indigo-700 p-5 flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-white/90">
                  DEVIDASSBAKERS.COM · KASHIPUR
                </span>
                <span className="text-[11px] font-mono tabular-nums font-medium px-2.5 py-0.5 rounded bg-black/25 text-white">
                  99/100 Speed Score
                </span>
              </div>
              <div className="bg-white dark:bg-[#0D0D10] rounded-t-xl p-4 shadow-lg transform translate-y-1.5 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex justify-between items-center mb-2.5">
                  <div className="font-bold text-xs text-amber-600 dark:text-amber-400">
                    DEVIDASS BAKERS • KASHIPUR
                  </div>
                  <span className="text-[10px] bg-emerald-600 text-white px-2 py-0.5 rounded font-semibold">
                    WhatsApp Order
                  </span>
                </div>
                <div className="text-sm font-bold text-neutral-900 dark:text-[#F5F5F5] mb-1">
                  ताज़ा एगलेस केक, स्नैक्स और फास्ट फूड
                </div>
                <div className="text-[11px] text-neutral-500 dark:text-[#A3A3A3] mb-3">
                  4.1 Rating (631+) · Patel Nagar, Kashipur
                </div>
                <div className="grid grid-cols-3 gap-2 text-neutral-800 dark:text-neutral-200">
                  <div className="rounded bg-neutral-100 dark:bg-[#1B1B1E] p-1.5 text-[10px] font-medium text-center">
                    ✓ डिजिटल मेन्यू
                  </div>
                  <div className="rounded bg-neutral-100 dark:bg-[#1B1B1E] p-1.5 text-[10px] font-medium text-center">
                    ✓ WhatsApp कार्ट
                  </div>
                  <div className="rounded bg-neutral-100 dark:bg-[#1B1B1E] p-1.5 text-[10px] font-medium text-center">
                    ✓ Google मैप
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
                  <Globe className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'लाइव क्लाइंट वेबसाइट डेमो'
                      : 'Live Client Website Demo'}
                  </span>
                </div>
                <h4 className="font-display text-xl font-bold text-[#0A0A0A] dark:text-[#F5F5F5] mb-2">
                  Devidass Confectionery & Bakers (बेकरी शॉप)
                </h4>
                <p className="text-neutral-600 dark:text-[#B8B8B8] text-sm mb-5 leading-relaxed">
                  {language === 'hi'
                    ? 'डिजिटल मेन्यू, रेट लिस्ट, लोकेशन मैप और सीधे WhatsApp पर ऑर्डर लेने वाले कार्ट सिस्टम के साथ तैयार बेकरी वेबसाइट।'
                    : 'Complete bakery digital menu (21 items), rate list, location map, and instant WhatsApp cart order checkout.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal('website')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-control bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span>
                  {language === 'hi' ? 'इंटरैक्टिव डेमो देखें' : 'Launch Interactive Website Demo'}
                </span>
              </button>
            </div>
          </article>
        )}

        {/* Card 2: AI Chatbot / Agent */}
        {showCard('chatbot') && (
          <article className="group bg-white dark:bg-[#141414] rounded-card border border-neutral-200 dark:border-[#333333] overflow-hidden flex flex-col transition-colors hover:border-accent">
            <div className="relative h-56 bg-gradient-to-br from-emerald-600 to-teal-700 p-5 flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">
                  24/7 Active AI Agent
                </span>
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded bg-black/25 text-white">
                  Auto Lead Capture
                </span>
              </div>
              <div className="bg-white dark:bg-[#0D0D10] rounded-xl p-3.5 shadow-lg space-y-2.5 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold shrink-0">
                    AI
                  </div>
                  <div className="bg-neutral-100 dark:bg-[#1B1B1E] text-neutral-800 dark:text-neutral-200 rounded-lg rounded-tl-none p-2 text-xs">
                    नमस्ते! मैं आपका AI असिस्टेंट हूँ। क्या आप वेबसाइट या मार्केटिंग की कीमत जानना चाहते हैं?
                  </div>
                </div>
                <div className="flex items-start gap-2 justify-end">
                  <div className="bg-emerald-600 text-white rounded-lg rounded-tr-none p-2 text-xs">
                    हाँ, मुझे अपनी शॉप के लिए वेबसाइट बनवानी है।
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-2">
                  <Bot className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'कस्टम AI चैटबॉट और सेल्स एजेंट'
                      : 'Custom AI ChatBot & Sales Agent'}
                  </span>
                </div>
                <h4 className="font-display text-xl font-bold text-[#0A0A0A] dark:text-[#F5F5F5] mb-2">
                  {language === 'hi'
                    ? '24/7 कस्टमर सपोर्ट और लीड बुकिंग बॉट'
                    : '24/7 Customer Support & Lead Booking Bot'}
                </h4>
                <p className="text-neutral-600 dark:text-[#B8B8B8] text-sm mb-5 leading-relaxed">
                  {language === 'hi'
                    ? 'जब आप सो रहे हों तब भी यह AI एजेंट ग्राहकों के सवालों के जवाब देता है और उनका नंबर/अपॉइंटमेंट बुक करता है।'
                    : 'Answers pricing, service, and appointment questions automatically around the clock in Hindi and English.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal('chatbot')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-control bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>
                  {language === 'hi' ? 'AI बॉट से लाइव बात करें' : 'Chat Live With AI Demo Bot'}
                </span>
              </button>
            </div>
          </article>
        )}

        {/* Card 3: Google Maps Ranking (Local SEO) */}
        {showCard('maps') && (
          <article className="group bg-white dark:bg-[#141414] rounded-card border border-neutral-200 dark:border-[#333333] overflow-hidden flex flex-col transition-colors hover:border-accent">
            <div className="relative h-56 bg-gradient-to-br from-amber-500 to-orange-600 p-5 flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Google Local Pack SEO</span>
                </span>
                <span className="text-[11px] font-mono tabular-nums font-medium px-2.5 py-0.5 rounded bg-black/25 text-white">
                  +310% Calls Growth
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 bg-white dark:bg-[#0D0D10] rounded-xl p-3.5 shadow-lg">
                <div className="border-r border-neutral-200 dark:border-[#262626] pr-2">
                  <span className="text-[10px] font-bold uppercase text-red-600 dark:text-red-400 block mb-1">
                    पहले (Before)
                  </span>
                  <div className="font-mono tabular-nums text-lg font-bold text-neutral-700 dark:text-neutral-300">
                    Rank #14
                  </div>
                  <p className="text-[11px] text-neutral-500 dark:text-[#A3A3A3] mt-1">
                    कम रिव्यू और अधूरी प्रोफ़ाइल के कारण कम कॉल्स।
                  </p>
                </div>
                <div className="pl-1">
                  <span className="text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400 block mb-1">
                    बाद में (30 दिन)
                  </span>
                  <div className="font-mono tabular-nums text-lg font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    Rank #1 <TrendingUp className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <p className="text-[11px] text-neutral-500 dark:text-[#A3A3A3] mt-1">
                    Top-3 मैप पैक में रैंकिंग और रोज़ाना नई इंक्वायरी।
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-400 mb-2">
                  <MapIcon className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'Google Business Profile ऑप्टिमाइज़ेशन'
                      : 'Google Business Profile Optimization'}
                  </span>
                </div>
                <h4 className="font-display text-xl font-bold text-[#0A0A0A] dark:text-[#F5F5F5] mb-2">
                  {language === 'hi'
                    ? 'Google मैप पर Top-3 रैंकिंग और लोकल लीड्स'
                    : 'Google Maps Top-3 Ranking & Local Calls'}
                </h4>
                <p className="text-neutral-600 dark:text-[#B8B8B8] text-sm mb-5 leading-relaxed">
                  {language === 'hi'
                    ? 'आपके शहर में जब कोई आपकी सर्विस सर्च करे, तो आपका बिज़नेस सबसे ऊपर दिखे—देखें हमारी ऑडिट और ग्रोथ रिपोर्ट।'
                    : 'See how structured GBP categories, photos, and review velocity move local businesses from #14 to #1 in 30 days.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal('maps')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-control bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <BarChart3 className="w-4 h-4" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? 'Before/After केस स्टडी देखें'
                    : 'Inspect Before/After Report'}
                </span>
              </button>
            </div>
          </article>
        )}

        {/* Card 4: BizFlow CRM & SaaS Model */}
        {showCard('saas') && (
          <article className="group bg-white dark:bg-[#141414] rounded-card border border-neutral-200 dark:border-[#333333] overflow-hidden flex flex-col transition-colors hover:border-accent">
            <div className="relative h-56 bg-gradient-to-br from-purple-600 to-pink-600 p-5 flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Custom SaaS & Mobile Web App</span>
                </span>
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded bg-black/25 text-white">
                  Interactive App
                </span>
              </div>
              <div className="bg-white dark:bg-[#0D0D10] rounded-xl p-3.5 shadow-lg transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex justify-between items-center mb-2.5">
                  <span className="text-xs font-bold text-purple-600 dark:text-purple-400">
                    BIZFLOW CRM & BOOKING APP
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                    Live Sync
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2 rounded-lg bg-neutral-50 dark:bg-[#18181D] border border-neutral-200 dark:border-[#2A2A32]">
                    <div className="text-[10px] text-neutral-500 dark:text-[#A3A3A3]">
                      एक्टिव क्लाइंट्स
                    </div>
                    <div className="font-mono tabular-nums text-sm font-bold text-purple-600 dark:text-purple-400">
                      128
                    </div>
                  </div>
                  <div className="p-2 rounded-lg bg-neutral-50 dark:bg-[#18181D] border border-neutral-200 dark:border-[#2A2A32]">
                    <div className="text-[10px] text-neutral-500 dark:text-[#A3A3A3]">
                      मासिक रेवेन्यू
                    </div>
                    <div className="font-mono tabular-nums text-sm font-bold text-emerald-600 dark:text-emerald-400">
                      ₹1.4L
                    </div>
                  </div>
                  <div className="p-2 rounded-lg bg-neutral-50 dark:bg-[#18181D] border border-neutral-200 dark:border-[#2A2A32]">
                    <div className="text-[10px] text-neutral-500 dark:text-[#A3A3A3]">
                      ऑटो टास्क
                    </div>
                    <div className="font-mono tabular-nums text-sm font-bold text-indigo-600 dark:text-indigo-400">
                      94%
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-purple-700 dark:text-purple-400 mb-2">
                  <Smartphone className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'कस्टम वेब ऐप और SaaS सॉल्यूशन'
                      : 'Custom Web App & SaaS Solution'}
                  </span>
                </div>
                <h4 className="font-display text-xl font-bold text-[#0A0A0A] dark:text-[#F5F5F5] mb-2">
                  {language === 'hi'
                    ? 'बिज़नेस ऑटोमेशन ऐप और SaaS मॉडल'
                    : 'Business Automation App & SaaS Model'}
                </h4>
                <p className="text-neutral-600 dark:text-[#B8B8B8] text-sm mb-5 leading-relaxed">
                  {language === 'hi'
                    ? 'कस्टमर बुकिंग ऐप, CRM डैशबोर्ड, बिलिंग और सब्सक्रिप्शन-आधारित SaaS प्रोडक्ट—लाइव डेटा जोड़कर और बटन दबाकर टेस्ट करें।'
                    : 'Interactive SaaS CRM dashboard and customer slot-booking mobile interface—add live entries and test workflows.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal('saas')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-control bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <PlayCircle className="w-4 h-4" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? 'लाइव ऐप और SaaS आज़माएं'
                    : 'Test Live App & SaaS Dashboard'}
                </span>
              </button>
            </div>
          </article>
        )}

        {/* Card 5: BakeFlow SaaS — Devidass Confectionery & Bakers */}
        {showCard('saas') && (
          <article className="group md:col-span-2 bg-white dark:bg-[#141414] rounded-card border border-neutral-200 dark:border-[#333333] overflow-hidden flex flex-col lg:grid lg:grid-cols-12 transition-colors hover:border-accent">
            <div className="lg:col-span-5 relative min-h-[220px] bg-gradient-to-br from-rose-950 via-amber-900 to-stone-900 p-5 flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-amber-200">
                  BAKEFLOW SAAS · KASHIPUR
                </span>
                <span className="text-[11px] font-mono tabular-nums font-semibold px-2.5 py-0.5 rounded bg-black/30 text-white">
                  ₹799 / माह
                </span>
              </div>
              <div className="mt-4 bg-white dark:bg-[#0D0D10] rounded-xl p-4 shadow-lg space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-700 dark:text-amber-400">
                    Devidass Confectionery &amp; Bakers
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                    3 Live Modules
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2 rounded bg-neutral-100 dark:bg-[#1B1B1E]">
                    <div className="text-[10px] text-neutral-500 dark:text-[#A3A3A3]">
                      बिक्री (Live)
                    </div>
                    <div className="font-mono tabular-nums text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      ₹{bfTotalRevenue.toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div className="p-2 rounded bg-neutral-100 dark:bg-[#1B1B1E]">
                    <div className="text-[10px] text-neutral-500 dark:text-[#A3A3A3]">
                      ऑर्डर्स
                    </div>
                    <div className="font-mono tabular-nums text-xs font-bold text-amber-600 dark:text-amber-400">
                      {bfOrders.length}
                    </div>
                  </div>
                  <div className="p-2 rounded bg-neutral-100 dark:bg-[#1B1B1E]">
                    <div className="text-[10px] text-neutral-500 dark:text-[#A3A3A3]">
                      मेन्यू स्टॉक
                    </div>
                    <div className="font-mono tabular-nums text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      {bfMenu.length} Items
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-400 mb-2">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'बेकरी और केक शॉप SaaS डेमो मॉडल'
                      : 'Bakery & Cake Shop SaaS Demo Model'}
                  </span>
                </div>
                <h4 className="font-display text-xl sm:text-2xl font-bold text-[#0A0A0A] dark:text-[#F5F5F5] mb-2">
                  BakeFlow SaaS — Devidass Confectionery &amp; Bakers
                </h4>
                <p className="text-neutral-600 dark:text-[#B8B8B8] text-sm mb-5 leading-relaxed">
                  {language === 'hi'
                    ? 'ऑर्डर व कस्टम केक बुकिंग मैनेजर, मेन्यू/स्टॉक (In Stock / Sold Out) कंट्रोल और 1-क्लिक WhatsApp बिल व रिमाइंडर—सब एक ही लाइव SaaS डैशबोर्ड में टेस्ट करें।'
                    : 'Test custom cake order tracking, live revenue KPIs, 12-item stock toggles, and 1-click WhatsApp billing receipts in one interactive SaaS console.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigateTo({ page: 'bakery' })}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-control bg-[#128c7e] hover:bg-[#0d7266] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'Devidass Bakery SaaS ऐप खोलें'
                      : 'Open Devidass Bakery SaaS App'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal('bakeflow')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-control bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'BakeFlow SaaS लाइव चलाएं'
                      : 'Launch BakeFlow SaaS Demo'}
                  </span>
                </button>
                <a
                  href="/demos/bakeflow-saas-demo.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-control border border-neutral-300 dark:border-[#3A3A3A] hover:border-accent text-xs sm:text-sm font-semibold text-[#0A0A0A] dark:text-[#F5F5F5] transition-colors"
                >
                  <span>{language === 'hi' ? 'फुल-स्क्रीन खोलें' : 'Open Full-Screen'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        )}
      </div>

      {/* Conversion Banner */}
      <div className="mt-12 rounded-card bg-neutral-900 dark:bg-[#141726] text-white p-6 sm:p-10 border border-neutral-800 dark:border-[#2C314A] flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="max-w-xl text-center lg:text-left">
          <h4
            className="font-display text-xl sm:text-2xl font-bold mb-2"
            style={{ textWrap: 'balance' }}
          >
            {language === 'hi'
              ? 'अपने बिज़नेस के लिए भी ऐसा ही सिस्टम बनवाना चाहते हैं?'
              : 'Want a custom live system like this built for your business?'}
          </h4>
          <p className="text-neutral-300 text-sm sm:text-base">
            {language === 'hi'
              ? 'हमें अपनी ज़रूरत बताएं और 24 घंटे के अंदर अपने बिज़नेस के लिए एक फ्री कस्टम डेमो और रोडमैप प्राप्त करें।'
              : 'Share your goals and receive a custom live prototype and growth roadmap within 24 hours.'}
          </p>
        </div>
        <button
          type="button"
          onClick={openContactModal}
          className="px-6 py-3.5 rounded-control bg-accent hover:bg-accent-hover text-on-accent font-semibold text-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Rocket className="w-4 h-4" aria-hidden="true" />
          <span>
            {language === 'hi' ? 'फ्री कस्टम डेमो बुक करें' : 'Book Free Custom Demo'}
          </span>
        </button>
      </div>

      {/* Interactive Modal */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveModal(null);
          }}
        >
          <div className="bg-white dark:bg-[#121212] text-[#0A0A0A] dark:text-[#F5F5F5] border border-neutral-200 dark:border-[#333333] rounded-card max-w-2xl w-full overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-[#262626]">
              <h4 className="font-display font-bold text-base sm:text-lg pr-4">
                {activeModal === 'website' &&
                  'लाइव वेबसाइट डेमो: Devidass Confectionery & Bakers'}
                {activeModal === 'chatbot' &&
                  'लाइव AI चैटबॉट डेमो (खुद मैसेज भेजकर देखें)'}
                {activeModal === 'maps' &&
                  'Google मैप्स SEO — Before vs After केस स्टडी'}
                {activeModal === 'saas' &&
                  'लाइव App & SaaS मॉडल: BizFlow CRM + Booking App'}
                {activeModal === 'bakeflow' &&
                  'BakeFlow SaaS — Devidass Confectionery & Bakers'}
                {activeModal === 'contact' && 'अपना फ्री डेमो और कोटेशन प्राप्त करें'}
              </h4>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label={language === 'hi' ? 'बंद करें' : 'Close'}
                className="p-1.5 rounded-control hover:bg-neutral-100 dark:hover:bg-[#222222] text-neutral-500 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 max-h-[82vh] overflow-y-auto">
              {/* 1. Bakery Demo Modal */}
              {activeModal === 'website' && (
                <div className="space-y-4 text-left">
                  <div className="rounded-xl bg-gradient-to-br from-rose-950 via-amber-900 to-stone-900 text-white p-5 shadow-md">
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-amber-200 font-semibold">
                          Bakery & Cake Shop · Kashipur
                        </span>
                        <h3 className="text-xl font-bold mt-1">
                          Devidass Confectionery and Bakers
                        </h3>
                      </div>
                      <span className="text-xs font-mono tabular-nums bg-black/30 text-emerald-200 px-2.5 py-1 rounded font-semibold">
                        4.1 Rating (631 Reviews)
                      </span>
                    </div>
                    <p className="text-xs text-amber-100/90 mb-3 leading-relaxed">
                      Near Nirankari Bhawan, Patel Nagar, Kashipur, Uttarakhand 244713 (6X67+5X)
                      <br />
                      सोम – रवि: 8:30 AM – 10:00 PM · ₹1 – ₹200 · 099176 19695
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href="https://www.facebook.com/devidassbakers"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-control transition-colors"
                      >
                        <span>Facebook पेज</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={openContactModal}
                        className="text-xs bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 rounded-control font-medium transition-colors cursor-pointer"
                      >
                        अपने बिज़नेस के लिए ऐसी साइट बनवाएं
                      </button>
                    </div>
                  </div>

                  {/* Category Tabs */}
                  <div className="flex flex-wrap gap-1.5">
                    {bakeryCats.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setBakeryCategory(cat.id)}
                        className={`px-3 py-1.5 rounded-control text-xs font-semibold transition-colors cursor-pointer ${
                          bakeryCategory === cat.id
                            ? 'bg-amber-600 text-white'
                            : 'bg-neutral-100 dark:bg-[#1E1E1E] text-neutral-700 dark:text-[#D4D4D4] hover:bg-neutral-200 dark:hover:bg-[#2A2A2A]'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>

                  {/* Menu Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-60 overflow-y-auto pr-1">
                    {visibleBakeryItems.map((item) => {
                      const qty = bakeryCart[item.id] || 0;
                      return (
                        <div
                          key={item.id}
                          className="p-3 rounded-xl border border-neutral-200 dark:border-[#2E2E2E] bg-neutral-50 dark:bg-[#0D0D0D] flex flex-col justify-between gap-2"
                        >
                          <div>
                            <div className="flex justify-between items-center gap-1 mb-1">
                              <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                                {item.tag}
                              </span>
                              <span className="font-mono tabular-nums font-bold text-sm text-emerald-700 dark:text-emerald-400">
                                ₹{item.price}
                              </span>
                            </div>
                            <div className="font-bold text-xs">{item.name}</div>
                            <div className="text-[11px] text-neutral-500 dark:text-[#A3A3A3] mt-0.5">
                              {item.desc}
                            </div>
                          </div>

                          <div className="pt-1">
                            {qty === 0 ? (
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.id, 1)}
                                className="w-full py-1.5 rounded-control bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold cursor-pointer"
                              >
                                + कार्ट में जोड़ें
                              </button>
                            ) : (
                              <div className="flex items-center justify-between bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700 rounded-control px-2 py-1">
                                <button
                                  type="button"
                                  onClick={() => updateCartQty(item.id, -1)}
                                  className="px-2 font-bold text-emerald-700 dark:text-emerald-300 cursor-pointer"
                                >
                                  -
                                </button>
                                <span className="text-xs font-mono tabular-nums font-bold">
                                  {qty} जोड़ा गया
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateCartQty(item.id, 1)}
                                  className="px-2 font-bold text-emerald-700 dark:text-emerald-300 cursor-pointer"
                                >
                                  +
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* WhatsApp Checkout Box */}
                  <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-900 dark:text-emerald-300">
                        आपका WhatsApp ऑर्डर कार्ट
                      </span>
                      <span className="text-xs font-mono tabular-nums font-bold text-emerald-800 dark:text-emerald-400">
                        {bakeryTotals.count} आइटम · कुल: ₹{bakeryTotals.total}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={custName}
                        onChange={(e) => setCustName(e.target.value)}
                        placeholder="आपका नाम लिखें..."
                        className="px-3 py-2 rounded-control border border-neutral-300 dark:border-[#383838] bg-white dark:bg-[#0A0A0A] text-xs"
                      />
                      <input
                        type="text"
                        value={custAddr}
                        onChange={(e) => setCustAddr(e.target.value)}
                        placeholder="पता या 'Store Pickup'"
                        className="px-3 py-2 rounded-control border border-neutral-300 dark:border-[#383838] bg-white dark:bg-[#0A0A0A] text-xs"
                      />
                    </div>
                    <a
                      href={buildBakeryWhatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-control bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>WhatsApp (+91 99176 19695) पर ऑर्डर भेजें</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}

              {/* 2. AI Chatbot Demo Modal */}
              {activeModal === 'chatbot' && (
                <div className="flex flex-col space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {['प्राइस क्या है?', 'वेबसाइट कितने दिन में बनेगी?', 'Google मैप SEO?'].map(
                      (sample) => (
                        <button
                          key={sample}
                          type="button"
                          onClick={() => handleSendChat(sample)}
                          className="text-xs px-2.5 py-1 rounded-control bg-neutral-100 dark:bg-[#1E1E1E] hover:border-emerald-500 border border-neutral-200 dark:border-[#333333] cursor-pointer"
                        >
                          {sample}
                        </button>
                      )
                    )}
                  </div>

                  <div className="h-64 overflow-y-auto space-y-3 p-3.5 rounded-xl bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#2E2E2E]">
                    {chatMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex items-start gap-2 ${
                          msg.sender === 'user' ? 'justify-end' : ''
                        }`}
                      >
                        {msg.sender === 'ai' && (
                          <span className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                            AI
                          </span>
                        )}
                        <div
                          className={`rounded-xl p-2.5 text-sm max-w-[80%] ${
                            msg.sender === 'user'
                              ? 'bg-emerald-600 text-white'
                              : 'bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#2E2E2E]'
                          }`}
                        >
                          {msg.text}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleSendChat();
                        }
                      }}
                      placeholder="यहाँ अपना सवाल लिखें..."
                      className="flex-1 px-3.5 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A] text-sm focus:outline-none focus:border-emerald-500"
                    />
                    <button
                      type="button"
                      onClick={() => handleSendChat()}
                      className="px-4 py-2 rounded-control bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
                    >
                      भेजें
                    </button>
                  </div>
                </div>
              )}

              {/* 3. Google Maps SEO Case Study Modal */}
              {activeModal === 'maps' && (
                <div className="space-y-4 text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900">
                      <h5 className="font-bold text-red-700 dark:text-red-400 mb-2">
                        ऑप्टिमाइज़ेशन से पहले (Before)
                      </h5>
                      <ul className="space-y-1.5 text-neutral-700 dark:text-neutral-300 text-xs">
                        <li>• लोकल सर्च रैंकिंग: #14 (दूसरे पेज पर)</li>
                        <li>• महीने की कॉल्स: केवल 8–10</li>
                        <li>• कीवर्ड और कैटेगरी: अधूरी सेटिंग्स</li>
                      </ul>
                    </div>
                    <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900">
                      <h5 className="font-bold text-emerald-700 dark:text-emerald-400 mb-2">
                        30 दिन की SEO रणनीति के बाद (After)
                      </h5>
                      <ul className="space-y-1.5 text-neutral-700 dark:text-neutral-300 text-xs">
                        <li>
                          • लोकल सर्च रैंकिंग: <strong>Top #1 (Map Pack)</strong>
                        </li>
                        <li>
                          • महीने की कॉल्स: <strong>45+ डायरेक्ट कस्टमर कॉल्स</strong>
                        </li>
                        <li>• 5-स्टार रिव्यू और लोकल पोस्टिंग ऑटोमेशन</li>
                      </ul>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={openContactModal}
                    className="w-full py-2.5 rounded-control bg-amber-600 hover:bg-amber-700 text-white font-semibold cursor-pointer"
                  >
                    अपने बिज़नेस की फ्री Google मैप ऑडिट पाएं
                  </button>
                </div>
              )}

              {/* 4. SaaS & Mobile Booking App Modal */}
              {activeModal === 'saas' && (
                <div className="space-y-4 text-left">
                  <div className="rounded-xl bg-gradient-to-r from-purple-700 via-indigo-700 to-pink-600 text-white p-4 shadow-md flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-purple-200 font-semibold">
                        Cloud SaaS & Mobile Web App
                      </span>
                      <h4 className="text-lg font-bold mt-0.5">
                        BizFlow — All-in-One Business App
                      </h4>
                      <p className="text-xs text-purple-100">
                        CRM · Appointment Booking · Auto WhatsApp Invoice
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] block text-purple-200">SaaS प्लान मॉडल</span>
                      <span className="font-mono tabular-nums text-sm font-bold bg-black/25 px-2.5 py-1 rounded inline-block mt-0.5">
                        ₹999 / माह (Starter)
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 border-b border-neutral-200 dark:border-[#262626] pb-2">
                    <button
                      type="button"
                      onClick={() => setSaasTab('dashboard')}
                      className={`px-3.5 py-1.5 rounded-control text-xs font-semibold cursor-pointer ${
                        saasTab === 'dashboard'
                          ? 'bg-purple-600 text-white'
                          : 'bg-neutral-100 dark:bg-[#1E1E1E] text-neutral-700 dark:text-[#D4D4D4]'
                      }`}
                    >
                      SaaS Admin डैशबोर्ड
                    </button>
                    <button
                      type="button"
                      onClick={() => setSaasTab('mobileapp')}
                      className={`px-3.5 py-1.5 rounded-control text-xs font-semibold cursor-pointer ${
                        saasTab === 'mobileapp'
                          ? 'bg-purple-600 text-white'
                          : 'bg-neutral-100 dark:bg-[#1E1E1E] text-neutral-700 dark:text-[#D4D4D4]'
                      }`}
                    >
                      कस्टमर बुकिंग ऐप (Mobile UI)
                    </button>
                  </div>

                  {saasTab === 'dashboard' ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-3 text-center">
                        <div className="p-3 rounded-xl bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#2E2E2E]">
                          <div className="text-[11px] text-neutral-500 dark:text-[#A3A3A3]">
                            कुल लीड्स / बुकिंग
                          </div>
                          <div className="font-mono tabular-nums text-2xl font-bold text-purple-600 dark:text-purple-400 mt-0.5">
                            {saasLeads}
                          </div>
                        </div>
                        <div className="p-3 rounded-xl bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#2E2E2E]">
                          <div className="text-[11px] text-neutral-500 dark:text-[#A3A3A3]">
                            कुल रेवेन्यू
                          </div>
                          <div className="font-mono tabular-nums text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                            ₹{saasRevenue.toLocaleString('en-IN')}
                          </div>
                        </div>
                        <div className="p-3 rounded-xl bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#2E2E2E]">
                          <div className="text-[11px] text-neutral-500 dark:text-[#A3A3A3]">
                            ऑटो रिमाइंडर
                          </div>
                          <div className="font-mono tabular-nums text-2xl font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">
                            100%
                          </div>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#2E2E2E] space-y-3">
                        <div className="text-xs font-bold">
                          लाइव टेस्ट करें: नई क्लाइंट बुकिंग / सेल जोड़ें
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <input
                            type="text"
                            value={saasClientInput}
                            onChange={(e) => setSaasClientInput(e.target.value)}
                            placeholder="क्लाइंट का नाम..."
                            className="px-3 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#141414] text-xs"
                          />
                          <select
                            value={saasServiceVal}
                            onChange={(e) => setSaasServiceVal(e.target.value)}
                            className="px-3 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#141414] text-xs"
                          >
                            <option value="1500">Website AMC (₹1,500)</option>
                            <option value="2500">AI Chatbot Setup (₹2,500)</option>
                            <option value="1200">Google Map SEO (₹1,200)</option>
                          </select>
                          <button
                            type="button"
                            onClick={handleAddSaasEntry}
                            className="px-3 py-2 rounded-control bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold cursor-pointer"
                          >
                            + डेटा जोड़ें
                          </button>
                        </div>
                        <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                          {saasStatus}
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <div className="text-[11px] font-semibold text-neutral-500 dark:text-[#A3A3A3]">
                          रीयल-टाइम ट्रांज़ैक्शन लॉग:
                        </div>
                        <div className="space-y-1.5 max-h-28 overflow-y-auto text-xs">
                          {saasLog.map((entry) => (
                            <div
                              key={entry.id}
                              className={`flex justify-between items-center p-2 rounded-control border ${
                                entry.isNew
                                  ? 'bg-purple-50 dark:bg-purple-950/35 border-purple-200 dark:border-purple-800'
                                  : 'bg-white dark:bg-[#0A0A0A] border-neutral-200 dark:border-[#2E2E2E]'
                              }`}
                            >
                              <span>
                                <strong>{entry.client}</strong> — {entry.service}
                              </span>
                              <span className="font-mono tabular-nums font-bold text-emerald-600 dark:text-emerald-400">
                                +₹{entry.amount.toLocaleString('en-IN')} (Paid)
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="max-w-xs mx-auto rounded-3xl border-4 border-neutral-800 bg-white dark:bg-[#0A0A0A] p-4 shadow-xl space-y-3">
                      <div className="flex items-center justify-between border-b border-neutral-200 dark:border-[#262626] pb-2">
                        <span className="text-xs font-bold text-purple-600 dark:text-purple-400">
                          QuickBook App
                        </span>
                        <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                          Android / iOS / Web
                        </span>
                      </div>
                      <p className="text-[11px] text-neutral-500 dark:text-[#A3A3A3]">
                        आपके ग्राहक मोबाइल ऐप से सीधे स्लॉट बुक कर सकते हैं:
                      </p>
                      <div className="space-y-2 text-xs">
                        <input
                          type="text"
                          value={appUserName}
                          onChange={(e) => setAppUserName(e.target.value)}
                          placeholder="आपका नाम"
                          className="w-full px-3 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-neutral-50 dark:bg-[#141414]"
                        />
                        <select
                          value={appSlotTime}
                          onChange={(e) => setAppSlotTime(e.target.value)}
                          className="w-full px-3 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-neutral-50 dark:bg-[#141414]"
                        >
                          <option>आज शाम 5:00 PM — डेमो कॉल</option>
                          <option>कल सुबह 11:00 AM — बिज़नेस ऑडिट</option>
                          <option>कल दोपहर 3:00 PM — ऐप कंसल्टेशन</option>
                        </select>
                        <button
                          type="button"
                          onClick={handleMobileBooking}
                          className="w-full py-2.5 rounded-control bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold cursor-pointer"
                        >
                          स्लॉट कन्फर्म करें
                        </button>
                      </div>
                      {appBookingMsg && (
                        <p className="text-[11px] text-center text-emerald-600 dark:text-emerald-400 font-medium">
                          {appBookingMsg}
                        </p>
                      )}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={openContactModal}
                    className="w-full py-2.5 rounded-control bg-accent hover:bg-accent-hover text-on-accent text-sm font-semibold cursor-pointer"
                  >
                    अपने बिज़नेस के लिए कस्टम App / SaaS बनवाएं
                  </button>
                </div>
              )}

              {/* 4B. BakeFlow SaaS Modal (Devidass Confectionery & Bakers) */}
              {activeModal === 'bakeflow' && (
                <div className="space-y-4 text-left">
                  {/* Banner + Reset */}
                  <div className="rounded-xl bg-gradient-to-r from-rose-950 via-amber-900 to-stone-900 text-white p-4 shadow-md flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-amber-300 font-semibold">
                        Devidass Confectionery &amp; Bakers · Patel Nagar, Kashipur
                      </span>
                      <h4 className="text-base sm:text-lg font-bold mt-0.5">
                        ऑर्डर, कस्टम केक बुकिंग, स्टॉक और WhatsApp बिलिंग
                      </h4>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setBfMenu(DEFAULT_BAKEFLOW_MENU);
                          setBfOrders(DEFAULT_BAKEFLOW_ORDERS);
                          setBfOrderFilter('all');
                        }}
                        className="text-xs px-3 py-1.5 rounded-control bg-white/15 hover:bg-white/25 text-white font-medium cursor-pointer"
                      >
                        डेमो रीसेट करें
                      </button>
                      <a
                        href="/demos/bakeflow-saas-demo.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-control bg-amber-500 text-stone-950 font-semibold"
                      >
                        <span>Full App</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* 4 KPI Strip */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <div className="p-3 rounded-xl bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#2E2E2E]">
                      <div className="text-[11px] text-neutral-500 dark:text-[#A3A3A3]">
                        आज की बिक्री
                      </div>
                      <div className="font-mono tabular-nums text-lg font-bold text-emerald-600 dark:text-emerald-400">
                        ₹{bfTotalRevenue.toLocaleString('en-IN')}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#2E2E2E]">
                      <div className="text-[11px] text-neutral-500 dark:text-[#A3A3A3]">
                        कुल ऑर्डर
                      </div>
                      <div className="font-mono tabular-nums text-lg font-bold">
                        {bfOrders.length}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#2E2E2E]">
                      <div className="text-[11px] text-neutral-500 dark:text-[#A3A3A3]">
                        तैयार हो रहे
                      </div>
                      <div className="font-mono tabular-nums text-lg font-bold text-amber-600 dark:text-amber-400">
                        {bfPendingCount}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#2E2E2E]">
                      <div className="text-[11px] text-neutral-500 dark:text-[#A3A3A3]">
                        पूरे हुए
                      </div>
                      <div className="font-mono tabular-nums text-lg font-bold text-indigo-600 dark:text-indigo-400">
                        {bfCompletedCount}
                      </div>
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="flex flex-wrap gap-2 border-b border-neutral-200 dark:border-[#262626] pb-2.5">
                    {[
                      { id: 'orders', label: 'ऑर्डर व केक बुकिंग' },
                      { id: 'menu-stock', label: 'मेन्यू व स्टॉक कंट्रोल' },
                      { id: 'whatsapp-crm', label: 'WhatsApp बिल व रिमाइंडर' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() =>
                          setBfSection(tab.id as 'orders' | 'menu-stock' | 'whatsapp-crm')
                        }
                        className={`px-3 py-1.5 rounded-control text-xs font-semibold cursor-pointer ${
                          bfSection === tab.id
                            ? 'bg-amber-600 text-white'
                            : 'bg-neutral-100 dark:bg-[#1E1E1E] text-neutral-700 dark:text-[#D4D4D4]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Section 1: Orders */}
                  {bfSection === 'orders' && (
                    <div className="space-y-4">
                      <form
                        onSubmit={handleBfCreateOrder}
                        className="p-3.5 rounded-xl bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#2E2E2E] space-y-2.5"
                      >
                        <div className="text-xs font-bold">
                          नया ऑर्डर / केक बुकिंग जोड़ें
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            required
                            value={bfCustName}
                            onChange={(e) => setBfCustName(e.target.value)}
                            placeholder="ग्राहक का नाम * (जैसे: रोहित नेगी)"
                            className="px-3 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#141414] text-xs"
                          />
                          <input
                            type="text"
                            value={bfCustPhone}
                            onChange={(e) => setBfCustPhone(e.target.value)}
                            placeholder="WhatsApp नंबर (9876543210)"
                            className="px-3 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#141414] text-xs"
                          />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                          <select
                            value={bfItemId}
                            onChange={(e) => {
                              const nextId = Number(e.target.value);
                              setBfItemId(nextId);
                              const found = bfMenu.find((m) => m.id === nextId);
                              if (found) setBfAmount(found.price * Math.max(1, bfQty));
                            }}
                            className="sm:col-span-6 px-3 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#141414] text-xs"
                          >
                            {bfMenu.map((m) => (
                              <option key={m.id} value={m.id}>
                                {m.name} — ₹{m.price}
                              </option>
                            ))}
                          </select>
                          <input
                            type="number"
                            min={1}
                            value={bfQty}
                            onChange={(e) => {
                              const q = Math.max(1, Number(e.target.value || 1));
                              setBfQty(q);
                              const found = bfMenu.find((m) => m.id === bfItemId);
                              if (found) setBfAmount(found.price * q);
                            }}
                            className="sm:col-span-3 px-3 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#141414] text-xs"
                            aria-label="मात्रा"
                          />
                          <input
                            type="number"
                            min={1}
                            value={bfAmount}
                            onChange={(e) => setBfAmount(Number(e.target.value || 0))}
                            className="sm:col-span-3 px-3 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#141414] text-xs font-bold text-emerald-700 dark:text-emerald-400"
                            aria-label="कुल राशि"
                          />
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="text"
                            value={bfNote}
                            onChange={(e) => setBfNote(e.target.value)}
                            placeholder="केक मैसेज / पिकअप समय (जैसे: Happy Birthday Papa, 6 PM)"
                            className="flex-1 px-3 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#141414] text-xs"
                          />
                          <button
                            type="submit"
                            className="px-4 py-2 rounded-control bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
                          >
                            + ऑर्डर सेव करें
                          </button>
                        </div>
                      </form>

                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold">लाइव ऑर्डर लिस्ट</span>
                        <div className="flex gap-1.5">
                          {(
                            [
                              { id: 'all', label: 'सभी' },
                              { id: 'Preparing', label: 'तैयार हो रहा' },
                              { id: 'Completed', label: 'पूरा हुआ' },
                            ] as const
                          ).map((f) => (
                            <button
                              key={f.id}
                              type="button"
                              onClick={() => setBfOrderFilter(f.id)}
                              className={`px-2.5 py-1 rounded-control text-[11px] font-semibold cursor-pointer ${
                                bfOrderFilter === f.id
                                  ? 'bg-neutral-900 dark:bg-white text-white dark:text-black'
                                  : 'bg-neutral-100 dark:bg-[#1E1E1E] text-neutral-600 dark:text-[#B8B8B8]'
                              }`}
                            >
                              {f.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                        {bfOrders
                          .filter((o) => bfOrderFilter === 'all' || o.status === bfOrderFilter)
                          .map((ord) => {
                            const done = ord.status === 'Completed';
                            return (
                              <div
                                key={ord.id}
                                className="p-3 rounded-xl border border-neutral-200 dark:border-[#2E2E2E] bg-white dark:bg-[#0D0D0D] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                              >
                                <div className="space-y-1 text-xs">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-mono font-bold text-accent-ink">
                                      #{ord.id}
                                    </span>
                                    <span className="font-bold">{ord.customer}</span>
                                    <span className="text-neutral-500">{ord.time}</span>
                                    <span
                                      className={`font-semibold ${
                                        done
                                          ? 'text-emerald-600 dark:text-emerald-400'
                                          : 'text-amber-600 dark:text-amber-400'
                                      }`}
                                    >
                                      {done ? '✓ Completed' : 'Preparing'}
                                    </span>
                                  </div>
                                  <div>
                                    {ord.itemName} (Qty: {ord.qty}) —{' '}
                                    <strong className="font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
                                      ₹{ord.amount}
                                    </strong>
                                  </div>
                                  <div className="text-[11px] text-neutral-500 dark:text-[#A3A3A3]">
                                    नोट: {ord.note} · {ord.phone}
                                  </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setBfOrders((prev) =>
                                        prev.map((o) =>
                                          o.id === ord.id
                                            ? {
                                                ...o,
                                                status:
                                                  o.status === 'Completed'
                                                    ? 'Preparing'
                                                    : 'Completed',
                                              }
                                            : o
                                        )
                                      )
                                    }
                                    className={`px-2.5 py-1.5 rounded-control text-[11px] font-semibold cursor-pointer ${
                                      done
                                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                                        : 'bg-emerald-600 text-white'
                                    }`}
                                  >
                                    {done ? 'पेंडिंग करें' : 'पूरा मार्क करें'}
                                  </button>
                                  <a
                                    href={buildBfOrderWaHref(ord)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-2.5 py-1.5 rounded-control text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                                  >
                                    WhatsApp बिल
                                  </a>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setBfOrders((prev) =>
                                        prev.filter((o) => o.id !== ord.id)
                                      )
                                    }
                                    aria-label="Delete order"
                                    className="px-2 py-1.5 rounded-control text-[11px] font-semibold text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900 cursor-pointer"
                                  >
                                    ✕
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  )}

                  {/* Section 2: Menu & Stock */}
                  {bfSection === 'menu-stock' && (
                    <div className="space-y-3">
                      <div className="max-h-72 overflow-y-auto border border-neutral-200 dark:border-[#2E2E2E] rounded-xl">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead className="bg-neutral-100 dark:bg-[#1A1A1A] text-neutral-500 dark:text-[#A3A3A3]">
                            <tr>
                              <th className="py-2.5 px-3">आइटम</th>
                              <th className="py-2.5 px-3">रेट</th>
                              <th className="py-2.5 px-3">स्थिति</th>
                              <th className="py-2.5 px-3 text-right">एक्शन</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-neutral-200 dark:divide-[#262626]">
                            {bfMenu.map((item) => (
                              <tr key={item.id}>
                                <td className="py-2.5 px-3">
                                  <div className="font-semibold">{item.name}</div>
                                  <div className="text-[10px] text-neutral-500 dark:text-[#A3A3A3]">
                                    {item.category}
                                  </div>
                                </td>
                                <td className="py-2.5 px-3 font-mono tabular-nums font-bold text-emerald-600 dark:text-emerald-400">
                                  ₹{item.price}
                                </td>
                                <td className="py-2.5 px-3 font-semibold">
                                  <span
                                    className={
                                      item.inStock
                                        ? 'text-emerald-600 dark:text-emerald-400'
                                        : 'text-red-600 dark:text-red-400'
                                    }
                                  >
                                    {item.inStock ? 'In Stock' : 'Sold Out'}
                                  </span>
                                </td>
                                <td className="py-2.5 px-3 text-right">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setBfMenu((prev) =>
                                        prev.map((m) =>
                                          m.id === item.id ? { ...m, inStock: !m.inStock } : m
                                        )
                                      )
                                    }
                                    className="px-2.5 py-1 rounded-control border border-neutral-300 dark:border-[#3A3A3A] text-[11px] font-semibold hover:border-accent cursor-pointer"
                                  >
                                    स्टॉक बदलें
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Section 3: WhatsApp Billing & Reminder */}
                  {bfSection === 'whatsapp-crm' && (
                    <div className="space-y-3 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <input
                          type="text"
                          value={bfWaName}
                          onChange={(e) => {
                            const val = e.target.value;
                            setBfWaName(val);
                            syncBfTemplate(bfWaTemplate, val);
                          }}
                          placeholder="ग्राहक का नाम (जैसे: प्रिया शर्मा)"
                          className="px-3 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A]"
                        />
                        <input
                          type="text"
                          value={bfWaPhone}
                          onChange={(e) => setBfWaPhone(e.target.value)}
                          placeholder="WhatsApp नंबर (9917619695)"
                          className="px-3 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A]"
                        />
                      </div>
                      <select
                        value={bfWaTemplate}
                        onChange={(e) => {
                          const tpl = e.target.value as 'cake_ready' | 'offer' | 'feedback';
                          setBfWaTemplate(tpl);
                          syncBfTemplate(tpl, bfWaName);
                        }}
                        className="w-full px-3 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A]"
                      >
                        <option value="cake_ready">
                          आपका एगलेस केक तैयार है — पिकअप/डिलीवरी अपडेट
                        </option>
                        <option value="offer">फेस्टिव व केक + बुके कॉम्बो ऑफर</option>
                        <option value="feedback">5-स्टार रिव्यू व धन्यवाद मैसेज</option>
                      </select>
                      <textarea
                        rows={4}
                        value={bfWaMsg}
                        onChange={(e) => setBfWaMsg(e.target.value)}
                        className="w-full px-3 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A]"
                      />
                      <a
                        href={buildBfCustomWaHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 rounded-control bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2"
                      >
                        <span>WhatsApp पर मैसेज खोलें</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={openContactModal}
                    className="w-full py-2.5 rounded-control bg-accent hover:bg-accent-hover text-on-accent text-sm font-semibold cursor-pointer"
                  >
                    अपने बिज़नेस के लिए ऐसा ही SaaS डैशबोर्ड बनवाएं
                  </button>
                </div>
              )}

              {/* 5. Custom Demo Request Modal */}
              {activeModal === 'contact' &&
                (leadSubmitted ? (
                  <div className="text-center py-6 space-y-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mx-auto">
                      <Check className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h5 className="font-display text-lg font-bold">
                      आपकी रिक्वेस्ट मिल गई है!
                    </h5>
                    <p className="text-sm text-neutral-600 dark:text-[#B8B8B8]">
                      हमारी टीम जल्द ही आपसे संपर्क करके आपका कस्टम डेमो शेयर करेगी।
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      <a
                        href={buildWhatsAppUrl(
                          `नमस्ते ${AGENCY_CONTACT.fullName}, मैं ${leadName} हूँ। मुझे "${leadService}" का फ्री कस्टम डेमो चाहिए। संपर्क: ${leadContact}`,
                          AGENCY_CONTACT.whatsappNumber
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-control bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
                      >
                        <span>WhatsApp पर तुरंत भेजें</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setActiveModal(null)}
                        className="px-5 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] text-sm font-medium cursor-pointer"
                      >
                        ठीक है
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleLeadSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="live-demo-name" className="block text-xs font-semibold mb-1.5">
                        आपका नाम *
                      </label>
                      <input
                        id="live-demo-name"
                        type="text"
                        required
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        placeholder="जैसे: राहुल शर्मा"
                        className="w-full px-3.5 py-2.5 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A] text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="live-demo-contact"
                        className="block text-xs font-semibold mb-1.5"
                      >
                        WhatsApp नंबर या ईमेल *
                      </label>
                      <input
                        id="live-demo-contact"
                        type="text"
                        required
                        value={leadContact}
                        onChange={(e) => setLeadContact(e.target.value)}
                        placeholder="+91 98765 XXXXX"
                        className="w-full px-3.5 py-2.5 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A] text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="live-demo-service"
                        className="block text-xs font-semibold mb-1.5"
                      >
                        आपको कौन सी सर्विस चाहिए?
                      </label>
                      <select
                        id="live-demo-service"
                        value={leadService}
                        onChange={(e) => setLeadService(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A] text-sm"
                      >
                        <option>बिज़नेस वेबसाइट</option>
                        <option>AI चैटबॉट / एजेंट</option>
                        <option>Google मैप्स रैंकिंग (Local SEO)</option>
                        <option>कस्टम ऐप / SaaS मॉडल</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-control bg-accent hover:bg-accent-hover text-on-accent font-semibold text-sm cursor-pointer"
                    >
                      रिक्वेस्ट भेजें
                    </button>
                  </form>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
