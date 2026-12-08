import { useState } from 'react';
import {
  Bell,
  Cake,
  Check,
  CheckCircle,
  Clock,
  ExternalLink,
  MessageSquare,
  Phone,
  Plus,
  RefreshCw,
  Send,
  ShoppingBag,
  Trash2,
  Users,
} from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { navigateTo } from '../types/routes';

interface BakeryItem {
  id: string;
  name: string;
  category: 'Cakes' | 'Pastries & Hampers' | 'Festive Mithai';
  variants: { label: string; price: number }[];
  description: string;
  badge?: string;
}

interface CartItem {
  itemId: string;
  name: string;
  variantLabel: string;
  price: number;
  qty: number;
}

interface CustomerProfile {
  id: string;
  name: string;
  phone: string;
  lastOrder: string;
  optIn: boolean;
  repeatOrdersCount: number;
}

interface ReminderLog {
  id: string;
  customerName: string;
  phone: string;
  occasion: string;
  scheduledDate: string;
  status: 'Sent' | 'Scheduled' | 'Skipped';
  msg: string;
}

const BAKERY_ITEMS: BakeryItem[] = [
  {
    id: 'item-1',
    name: 'Truffle Chocolate Birthday Cake',
    category: 'Cakes',
    variants: [
      { label: '500g', price: 549 },
      { label: '1kg', price: 999 },
      { label: '2kg', price: 1899 },
    ],
    description: 'Rich Belgian dark chocolate truffle with mirror glaze and gold leaf.',
    badge: '100% Eggless',
  },
  {
    id: 'item-2',
    name: 'Pineapple Fresh Cream Pastry Box',
    category: 'Pastries & Hampers',
    variants: [
      { label: 'Box of 4', price: 320 },
      { label: 'Box of 6', price: 460 },
    ],
    description: 'Sponge cake layered with fresh whipped cream and juicy pineapple chunks.',
    badge: 'Best Seller',
  },
  {
    id: 'item-3',
    name: 'Kashipur Special Kaju Katli Gift Hamper',
    category: 'Festive Mithai',
    variants: [
      { label: '400g Box', price: 450 },
      { label: '800g Box', price: 850 },
    ],
    description: 'Silver-foiled pure cashew fudge crafted fresh daily in Kashipur.',
    badge: 'Festive Favorite',
  },
  {
    id: 'item-4',
    name: 'Red Velvet Heart Cake',
    category: 'Cakes',
    variants: [
      { label: '500g', price: 620 },
      { label: '1kg', price: 1150 },
    ],
    description: 'Velvety cocoa sponge with cream cheese frosting, perfect for anniversaries.',
    badge: 'Anniversary Special',
  },
  {
    id: 'item-5',
    name: 'Assorted Macaron & Cookie Basket',
    category: 'Pastries & Hampers',
    variants: [
      { label: 'Standard Box', price: 650 },
      { label: 'Luxury Hamper', price: 1200 },
    ],
    description: 'French macarons, butter cookies, and artisan chocolate chip cookies.',
    badge: 'Gift Ready',
  },
  {
    id: 'item-6',
    name: 'Desi Ghee Besan Ladoo Box',
    category: 'Festive Mithai',
    variants: [
      { label: '500g', price: 380 },
      { label: '1kg', price: 720 },
    ],
    description: 'Roast besan in pure desi ghee with crushed almonds and cardamom.',
    badge: 'Traditional',
  },
];

const INITIAL_CUSTOMERS: CustomerProfile[] = [
  {
    id: 'cust-1',
    name: 'Priya Sharma',
    phone: '9837011223',
    lastOrder: '1kg Truffle Cake (Birthday)',
    optIn: true,
    repeatOrdersCount: 4,
  },
  {
    id: 'cust-2',
    name: 'Amit Agarwal',
    phone: '9412988776',
    lastOrder: 'Kaju Katli Hamper (Diwali)',
    optIn: true,
    repeatOrdersCount: 2,
  },
  {
    id: 'cust-3',
    name: 'Rajat Verma',
    phone: '9756123456',
    lastOrder: 'Pineapple Pastry Box',
    optIn: false,
    repeatOrdersCount: 1,
  },
];

const INITIAL_REMINDERS: ReminderLog[] = [
  {
    id: 'rem-1',
    customerName: 'Priya Sharma',
    phone: '9837011223',
    occasion: "Son's Birthday (Dec 12)",
    scheduledDate: '2026-12-10 10:00 AM',
    status: 'Sent',
    msg: 'Hello Priya! Reminder for Aarav’s birthday cake next week. Reply 1 to repeat last year’s Truffle Cake with free home delivery in Kashipur.',
  },
  {
    id: 'rem-2',
    customerName: 'Amit Agarwal',
    phone: '9412988776',
    occasion: 'Wedding Anniversary (Dec 18)',
    scheduledDate: '2026-12-15 11:00 AM',
    status: 'Scheduled',
    msg: 'Dear Amit, happy anniversary in advance! Would you like to reserve a Red Velvet Heart Cake for Dec 18?',
  },
  {
    id: 'rem-3',
    customerName: 'Rajat Verma',
    phone: '9756123456',
    occasion: "Daughter's Birthday (Dec 22)",
    scheduledDate: '2026-12-18 09:30 AM',
    status: 'Skipped',
    msg: 'Customer opted out of automated WhatsApp reminders.',
  },
];

export function DevidassBakeryPage() {
  const { language } = usePreferences();
  const [activeTab, setActiveTab] = useState<'catalog' | 'reorder' | 'reminders'>('catalog');
  const [selectedCat, setSelectedCat] = useState<string>('All');

  // Cart state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, number>>({
    'item-1': 0,
    'item-2': 0,
    'item-3': 0,
    'item-4': 0,
    'item-5': 0,
    'item-6': 0,
  });

  const [custSelect, setCustSelect] = useState<string>('cust-1');
  const [custName, setCustName] = useState<string>('Priya Sharma');
  const [custPhone, setCustPhone] = useState<string>('9837011223');
  const [fulfillment, setFulfillment] = useState<string>('Home Delivery (Kashipur)');
  const [ordersCount, setOrdersCount] = useState<number>(148);
  const [repeatCount, setRepeatCount] = useState<number>(62);
  const [attributedRev, setAttributedRev] = useState<number>(84500);

  // WhatsApp simulation state
  const [whatsappLogs, setWhatsappLogs] = useState<string[]>([
    'Devidass Bakery WhatsApp Bot active. Connected to official store catalog.',
  ]);

  // Customers state
  const [customers, setCustomers] = useState<CustomerProfile[]>(INITIAL_CUSTOMERS);
  const [reminders, setReminders] = useState<ReminderLog[]>(INITIAL_REMINDERS);

  // Toast
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleVariantSelect = (itemId: string, variantIndex: number) => {
    setSelectedVariants((prev) => ({ ...prev, [itemId]: variantIndex }));
  };

  const addToCart = (item: BakeryItem) => {
    const vIndex = selectedVariants[item.id] || 0;
    const variant = item.variants[vIndex];
    const cartKey = `${item.id}-${variant.label}`;

    setCart((prev) => {
      const existing = prev.find((c) => `${c.itemId}-${c.variantLabel}` === cartKey);
      if (existing) {
        return prev.map((c) =>
          `${c.itemId}-${c.variantLabel}` === cartKey ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [
        ...prev,
        {
          itemId: item.id,
          name: item.name,
          variantLabel: variant.label,
          price: variant.price,
          qty: 1,
        },
      ];
    });
    showToast(`Added ${item.name} (${variant.label}) to cart!`);
  };

  const updateQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => {
          const key = `${c.itemId}-${c.variantLabel}`;
          if (key === cartKey) {
            const nextQty = c.qty + delta;
            return nextQty > 0 ? { ...c, qty: nextQty } : null;
          }
          return c;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCustomerChange = (id: string) => {
    setCustSelect(id);
    const found = customers.find((c) => c.id === id);
    if (found) {
      setCustName(found.name);
      setCustPhone(found.phone);
    }
  };

  const checkoutCatalogOrder = () => {
    if (cart.length === 0) {
      showToast('Cart is empty. Please add items first.');
      return;
    }
    if (!custName.trim() || !custPhone.trim()) {
      showToast('Please enter customer name and WhatsApp number.');
      return;
    }

    const itemsSummary = cart.map((c) => `• ${c.qty}x ${c.name} (${c.variantLabel}) - ₹${c.price * c.qty}`).join('\n');
    const orderText = `🛒 *New Order from Devidass Bakery Website*\n\n*Customer:* ${custName} (${custPhone})\n*Mode:* ${fulfillment}\n\n*Items Ordered:*\n${itemsSummary}\n\n*Total:* ₹${cartTotal}\n\n_Thank you for ordering with Devidass Bakery, Kashipur!_`;

    setWhatsappLogs((prev) => [orderText, ...prev]);
    setOrdersCount((prev) => prev + 1);
    setAttributedRev((prev) => prev + cartTotal);
    setCart([]);
    showToast('Order sent to WhatsApp successfully!');
  };

  const executeOneTapReorder = (cust: CustomerProfile, lastItem: string) => {
    const reorderText = `🔄 *1-Tap Repeat Order Sent*\n\n*Customer:* ${cust.name} (${cust.phone})\n*Item:* ${lastItem}\n*Status:* Confirmed for instant pickup/delivery in Kashipur!\n\n_Powered by Shivay Growth Studio WhatsApp SaaS._`;

    setWhatsappLogs((prev) => [reorderText, ...prev]);
    setOrdersCount((prev) => prev + 1);
    setRepeatCount((prev) => prev + 1);
    setAttributedRev((prev) => prev + 999);
    showToast(`1-Tap Reorder successful for ${cust.name}!`);
  };

  const triggerReminderSend = (rem: ReminderLog) => {
    const msg = `📤 *Reminder Sent via WhatsApp*\n\n*To:* ${rem.customerName} (${rem.phone})\n*Occasion:* ${rem.occasion}\n*Template:* "${rem.msg}"\n*Status:* Delivered ✅`;
    setWhatsappLogs((prev) => [msg, ...prev]);
    setReminders((prev) =>
      prev.map((r) => (r.id === rem.id ? { ...r, status: 'Sent' } : r))
    );
    showToast(`WhatsApp reminder sent to ${rem.customerName}!`);
  };

  const filteredItems =
    selectedCat === 'All'
      ? BAKERY_ITEMS
      : BAKERY_ITEMS.filter((item) => item.category === selectedCat);

  return (
    <div className="bg-[#fdf8f0] text-[#2b1810] min-h-screen">
      {/* Top Bar */}
      <header className="bg-[#2b1810] text-white sticky top-0 z-30 border-b border-[#482a1d]">
        <div className="max-w-[1240px] mx-auto px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-[42px] h-[42px] rounded-xl bg-gradient-to-br from-[#c88a28] to-[#b8324e] flex items-center justify-center font-extrabold text-white text-base">
              DB
            </div>
            <div>
              <div className="text-[19px] font-bold text-white flex items-center gap-2">
                Devidass Bakery • WhatsApp Growth SaaS
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#128c7e] text-white">Live MVP</span>
              </div>
              <div className="text-xs text-[#dfc9b0]">Kashipur • Catalog, 1-Tap Reorder &amp; Occasion Reminders</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigateTo({ page: 'home' })}
              className="text-xs font-semibold px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-white"
            >
              ← Back to Shivay Growth Studio
            </button>
            <nav className="flex flex-wrap gap-2 bg-[#3d2318] p-1 rounded-xl">
              <button
                onClick={() => setActiveTab('catalog')}
                className={`px-3.5 py-2 rounded-[10px] text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'catalog' ? 'bg-white text-[#2b1810] shadow' : 'text-[#f3e5d3] hover:bg-white/10'
                }`}
              >
                1. Catalog &amp; Cart
              </button>
              <button
                onClick={() => setActiveTab('reorder')}
                className={`px-3.5 py-2 rounded-[10px] text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'reorder' ? 'bg-white text-[#2b1810] shadow' : 'text-[#f3e5d3] hover:bg-white/10'
                }`}
              >
                2. 1-Tap Reorder
              </button>
              <button
                onClick={() => setActiveTab('reminders')}
                className={`px-3.5 py-2 rounded-[10px] text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'reminders' ? 'bg-white text-[#2b1810] shadow' : 'text-[#f3e5d3] hover:bg-white/10'
                }`}
              >
                3. Reminder Scheduler
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-[1240px] mx-auto px-5 py-6 pb-14 space-y-6">
        {/* Live Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="bg-white border border-[#e6d5be] rounded-xl p-4 shadow-sm">
            <div className="text-xs font-semibold text-[#6e5344]">Total Orders (Catalog + Reorder)</div>
            <div className="text-2xl font-extrabold text-[#2b1810] mt-1">{ordersCount}</div>
            <div className="text-[11px] text-[#128c7e] font-semibold mt-0.5">Live WhatsApp order sync</div>
          </div>
          <div className="bg-white border border-[#e6d5be] rounded-xl p-4 shadow-sm">
            <div className="text-xs font-semibold text-[#6e5344]">1-Tap Repeat Orders</div>
            <div className="text-2xl font-extrabold text-[#2b1810] mt-1">{repeatCount}</div>
            <div className="text-[11px] text-[#128c7e] font-semibold mt-0.5">Zero-form repeat checkouts</div>
          </div>
          <div className="bg-white border border-[#e6d5be] rounded-xl p-4 shadow-sm">
            <div className="text-xs font-semibold text-[#6e5344]">Reminders Sent / Opt-Out</div>
            <div className="text-2xl font-extrabold text-[#2b1810] mt-1">{reminders.filter(r => r.status === 'Sent').length} / 1</div>
            <div className="text-[11px] text-[#128c7e] font-semibold mt-0.5">Automated occasion engine</div>
          </div>
          <div className="bg-white border border-[#e6d5be] rounded-xl p-4 shadow-sm">
            <div className="text-xs font-semibold text-[#6e5344]">Attributed Repeat &amp; Reminder ₹</div>
            <div className="text-2xl font-extrabold text-[#2b1810] mt-1">₹{attributedRev.toLocaleString('en-IN')}</div>
            <div className="text-[11px] text-[#128c7e] font-semibold mt-0.5">Direct retention revenue</div>
          </div>
        </div>

        {/* MODULE 1: CATALOG & CART */}
        {activeTab === 'catalog' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-white border border-[#e6d5be] rounded-[20px] p-6 shadow-sm space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#f6ead9]">
                <div>
                  <h1 className="font-serif text-2xl font-bold">WhatsApp Storefront Catalog</h1>
                  <p className="text-xs text-[#6e5344] mt-0.5">Weight ya pack chunein, cart mein add karein, aur instant WhatsApp order bhejein.</p>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#dcfce7] text-[#15803d]">100% Eggless Available</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {['All', 'Cakes', 'Pastries & Hampers', 'Festive Mithai'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCat(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      selectedCat === cat
                        ? 'bg-[#b8324e] text-white border-[#b8324e]'
                        : 'bg-[#fdf8f0] text-[#2b1810] border-[#e6d5be] hover:bg-[#f6ead9]'
                    }`}
                  >
                    {cat === 'All' ? 'Sabhi Items' : cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {filteredItems.map((item) => {
                  const activeVarIdx = selectedVariants[item.id] || 0;
                  const currentVar = item.variants[activeVarIdx];
                  return (
                    <div key={item.id} className="border border-[#e6d5be] bg-[#fffdfb] rounded-xl p-4 flex flex-col justify-between gap-3 shadow-xs">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wide text-[#c88a28]">{item.category}</span>
                          {item.badge && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#dcfce7] text-[#15803d]">{item.badge}</span>}
                        </div>
                        <h2 className="text-base font-bold mt-1">{item.name}</h2>
                        <p className="text-xs text-[#6e5344] mt-1">{item.description}</p>
                      </div>

                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-1.5">
                          {item.variants.map((v, vIdx) => (
                            <button
                              key={v.label}
                              onClick={() => handleVariantSelect(item.id, vIdx)}
                              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                                activeVarIdx === vIdx
                                  ? 'bg-[#f6ead9] border-[#2b1810] font-bold text-[#2b1810]'
                                  : 'bg-white border-[#e6d5be] text-[#6e5344]'
                              }`}
                            >
                              {v.label} (₹{v.price})
                            </button>
                          ))}
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-dashed border-[#e6d5be]">
                          <span className="text-lg font-extrabold text-[#2b1810]">₹{currentVar.price}</span>
                          <button
                            onClick={() => addToCart(item)}
                            className="px-3 py-1.5 rounded-lg bg-[#b8324e] hover:bg-[#93223a] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#e6d5be] rounded-[20px] p-6 shadow-sm space-y-4">
              <div className="pb-3 border-b border-[#f6ead9]">
                <h2 className="font-serif text-xl font-bold">Aapka Cart &amp; WhatsApp Order</h2>
                <p className="text-xs text-[#6e5344] mt-0.5">Order confirm hote hi customer history mein save ho jayega.</p>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-8 text-sm text-[#6e5344] bg-[#fdf8f0] border border-dashed border-[#e6d5be] rounded-xl">
                  Cart is empty. Select items from the catalog.
                </div>
              ) : (
                <div className="space-y-2">
                  {cart.map((c) => {
                    const cartKey = `${c.itemId}-${c.variantLabel}`;
                    return (
                      <div key={cartKey} className="flex items-center justify-between gap-3 bg-[#fdf8f0] border border-[#e6d5be] rounded-xl p-3 text-xs">
                        <div>
                          <div className="font-bold">{c.name}</div>
                          <div className="text-[#6e5344]">{c.variantLabel} • ₹{c.price} each</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 bg-white border border-[#e6d5be] rounded-lg p-0.5">
                            <button onClick={() => updateQty(cartKey, -1)} className="w-6 h-6 rounded bg-[#fdf8f0] font-bold text-xs flex items-center justify-center cursor-pointer">-</button>
                            <span className="px-2 font-bold">{c.qty}</span>
                            <button onClick={() => updateQty(cartKey, 1)} className="w-6 h-6 rounded bg-[#fdf8f0] font-bold text-xs flex items-center justify-center cursor-pointer">+</button>
                          </div>
                          <span className="font-extrabold">₹{c.price * c.qty}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="space-y-3 pt-2">
                <div>
                  <label className="text-xs font-semibold">Existing Customer Profile</label>
                  <select
                    value={custSelect}
                    onChange={(e) => handleCustomerChange(e.target.value)}
                    className="w-full mt-1 p-2 border border-[#e6d5be] rounded-xl text-xs bg-white"
                  >
                    {customers.map((cust) => (
                      <option key={cust.id} value={cust.id}>{cust.name} ({cust.phone})</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold">Customer Name</label>
                    <input
                      type="text"
                      value={custName}
                      onChange={(e) => setCustName(e.target.value)}
                      className="w-full mt-1 p-2 border border-[#e6d5be] rounded-xl text-xs bg-white"
                      placeholder="e.g. Priya Sharma"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold">WhatsApp Number</label>
                    <input
                      type="tel"
                      value={custPhone}
                      onChange={(e) => setCustPhone(e.target.value)}
                      className="w-full mt-1 p-2 border border-[#e6d5be] rounded-xl text-xs bg-white"
                      placeholder="9837011223"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold">Kashipur Fulfillment Mode</label>
                  <select
                    value={fulfillment}
                    onChange={(e) => setFulfillment(e.target.value)}
                    className="w-full mt-1 p-2 border border-[#e6d5be] rounded-xl text-xs bg-white"
                  >
                    <option value="Home Delivery (Kashipur)">Home Delivery (Kashipur)</option>
                    <option value="Store Pickup (Main Bazaar)">Store Pickup (Main Bazaar)</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between p-3.5 bg-[#f6ead9] rounded-xl">
                <span className="text-xs font-bold">Cart Total (INR)</span>
                <span className="text-xl font-extrabold">₹{cartTotal}</span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={checkoutCatalogOrder}
                  className="flex-1 py-2.5 rounded-xl bg-[#128c7e] hover:bg-[#0d7266] text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" /> Send Order on WhatsApp &amp; Confirm
                </button>
                <button
                  onClick={() => setCart([])}
                  className="px-4 py-2.5 rounded-xl border border-[#e6d5be] bg-white text-xs font-semibold hover:bg-[#fdf8f0] cursor-pointer"
                >
                  Clear
                </button>
              </div>

              {/* WhatsApp Live Simulator Box */}
              <div className="border border-[#d4ccc0] rounded-xl overflow-hidden mt-4">
                <div className="bg-[#128c7e] text-white px-3.5 py-2 text-xs font-bold flex items-center justify-between">
                  <span>Devidass Bakery WhatsApp Receipt Preview</span>
                  <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full">Connected</span>
                </div>
                <div className="bg-[#efeae2] p-3 max-h-[220px] overflow-y-auto space-y-2 text-xs">
                  {whatsappLogs.map((log, idx) => (
                    <div key={idx} className="bg-[#dcf8c6] text-[#1f2937] p-2.5 rounded-[10px] shadow-xs whitespace-pre-line">
                      {log}
                      <span className="block text-[9px] text-right text-[#5b6b62] mt-1">Just now</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MODULE 2: 1-TAP REORDER */}
        {activeTab === 'reorder' && (
          <div className="bg-white border border-[#e6d5be] rounded-[20px] p-6 shadow-sm space-y-6">
            <div className="pb-4 border-b border-[#f6ead9]">
              <h1 className="font-serif text-2xl font-bold">1-Tap Repeat Order SaaS for Loyal Customers</h1>
              <p className="text-xs text-[#6e5344] mt-0.5">Birthday, Anniversary ya Diwali par pichhla cake/mithai ek click mein dubara order karein.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {customers.map((cust) => (
                <div key={cust.id} className="border border-[#e6d5be] bg-[#fdf8f0] rounded-xl p-4 flex flex-col justify-between gap-4 shadow-xs">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm">{cust.name}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${cust.optIn ? 'bg-[#dcfce7] text-[#15803d]' : 'bg-[#fee2e2] text-[#b91c1c]'}`}>
                        {cust.optIn ? 'WhatsApp Opted-In' : 'Opted Out'}
                      </span>
                    </div>
                    <div className="text-xs text-[#6e5344] mt-1">📱 {cust.phone}</div>
                    <div className="text-xs font-semibold mt-3 p-2 bg-white rounded-lg border border-[#e6d5be]">
                      Last Ordered: <span className="text-[#b8324e]">{cust.lastOrder}</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-dashed border-[#e6d5be]">
                    <div className="text-[11px] text-[#6e5344]">Repeat orders completed: <b>{cust.repeatOrdersCount} times</b></div>
                    <button
                      onClick={() => executeOneTapReorder(cust, cust.lastOrder)}
                      className="w-full py-2 bg-[#128c7e] hover:bg-[#0d7266] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> 1-Tap Reorder on WhatsApp
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#fff5eb] border border-[#f0cba4] rounded-xl p-4 text-xs space-y-2">
              <div className="font-bold text-[#b8324e]">How 1-Tap Reorder Works for Bakeries:</div>
              <ul className="list-disc list-inside text-[#6e5344] space-y-1">
                <div>When a customer's family birthday or anniversary approaches, the system sends an automated WhatsApp template: <i>"Hi Priya, time for Aarav’s birthday cake again? Reply 1 for last year’s Truffle Cake."</i></div>
                <div>Customer replies <b>"1"</b>, and the order is instantly logged and sent to the baker's WhatsApp receipt printer without filling forms.</div>
              </ul>
            </div>
          </div>
        )}

        {/* MODULE 3: BIRTHDAY & FESTIVAL REMINDERS */}
        {activeTab === 'reminders' && (
          <div className="bg-white border border-[#e6d5be] rounded-[20px] p-6 shadow-sm space-y-6">
            <div className="pb-4 border-b border-[#f6ead9]">
              <h1 className="font-serif text-2xl font-bold">Automated Birthday &amp; Festival Reminder Engine</h1>
              <p className="text-xs text-[#6e5344] mt-0.5">Schedule automated WhatsApp greetings and reminder templates before birthdays, anniversaries, and Diwali.</p>
            </div>

            <div className="space-y-3">
              {reminders.map((rem) => (
                <div key={rem.id} className="border border-[#e6d5be] bg-[#fdf8f0] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm">{rem.customerName}</span>
                      <span className="text-xs text-[#6e5344]">({rem.phone})</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${rem.status === 'Sent' ? 'bg-[#dcfce7] text-[#15803d]' : rem.status === 'Scheduled' ? 'bg-[#fef3c7] text-[#b45309]' : 'bg-[#fee2e2] text-[#b91c1c]'}`}>
                        {rem.status}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-[#b8324e]">Occasion: {rem.occasion} • Scheduled: {rem.scheduledDate}</div>
                    <div className="text-xs text-[#6e5344] bg-white p-2.5 rounded-lg border border-[#e6d5be] mt-1">
                      Template: "{rem.msg}"
                    </div>
                  </div>

                  <button
                    onClick={() => triggerReminderSend(rem)}
                    className="px-4 py-2.5 bg-[#128c7e] hover:bg-[#0d7266] text-white rounded-xl text-xs font-bold shrink-0 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" /> Send WhatsApp Reminder Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 bg-[#2b1810] text-white px-4 py-3 rounded-xl text-xs font-bold shadow-xl z-50 animate-fade-in">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
export default DevidassBakeryPage;
