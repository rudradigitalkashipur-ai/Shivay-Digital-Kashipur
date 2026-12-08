import { useState } from 'react';
import {
  Activity,
  Award,
  Calendar,
  Check,
  CheckCircle,
  Clock,
   Dumbbell,
  ExternalLink,
  Flame,
  Heart,
  MessageSquare,
  Phone,
  Plus,
  RefreshCw,
  Send,
  ShieldAlert,
  Sparkles,
  User,
  Users,
  Utensils,
  X,
} from 'lucide-react';
import {
  GYM_BRAND,
  INITIAL_GYM_PLANS,
  WORKOUT_TEMPLATES,
  type GymAdmissionRequest,
  type GymMember,
  type GymMembershipPlan,
} from '../data/gymData';
import { usePreferences } from '../context/PreferencesContext';
import { buildWhatsAppUrl } from '../data/agencyData';

interface GymChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
}

export function GymAIPage() {
  const { language } = usePreferences();
  const [activeTab, setActiveTab] = useState<'chatbot' | 'membership' | 'admission' | 'workouts' | 'diet' | 'renewals' | 'admin'>('chatbot');

  // Configurable Plans (Owner Editable)
  const [plans, setPlans] = useState<GymMembershipPlan[]>(() => {
    try {
      const saved = localStorage.getItem('shivay-gym-plans-v1');
      if (saved) return JSON.parse(saved);
    } catch {}
    return INITIAL_GYM_PLANS;
  });

  const savePlans = (nextPlans: GymMembershipPlan[]) => {
    setPlans(nextPlans);
    try {
      localStorage.setItem('shivay-gym-plans-v1', JSON.stringify(nextPlans));
    } catch {}
  };

  // Admission Requests DB
  const [admissions, setAdmissions] = useState<GymAdmissionRequest[]>(() => {
    try {
      const saved = localStorage.getItem('shivay-gym-admissions-v1');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        id: 'GYM-ADM-501',
        fullName: 'Rahul Sharma',
        mobile: '9837011223',
        planId: 'plan-quarterly',
        joiningDate: '2026-12-10',
        goal: 'Weight Loss & Muscle Tone',
        status: 'Pending',
        createdAt: '15 mins ago',
      },
      {
        id: 'GYM-ADM-502',
        fullName: 'Ankita Verma',
        mobile: '9917619695',
        planId: 'plan-monthly',
        joiningDate: '2026-12-08',
        goal: 'General Fitness & Stamina',
        status: 'Approved',
        createdAt: '3 hours ago',
      },
    ];
  });

  const saveAdmissions = (nextList: GymAdmissionRequest[]) => {
    setAdmissions(nextList);
    try {
      localStorage.setItem('shivay-gym-admissions-v1', JSON.stringify(nextList));
    } catch {}
  };

  // Members List for Renewals & Admin
  const [members, setMembers] = useState<GymMember[]>([
    {
      id: 'MEM-201',
      fullName: 'Amit Negi',
      mobile: '9412988776',
      planName: 'Quarterly Pro',
      startDate: '2026-09-10',
      expiryDate: '2026-12-10', // Expiring very soon / Today
      status: 'Expiring Soon',
    },
    {
      id: 'MEM-202',
      fullName: 'Pooja Rawat',
      mobile: '9756123456',
      planName: 'Annual VIP Mastery',
      startDate: '2026-01-15',
      expiryDate: '2027-01-15',
      status: 'Active',
    },
    {
      id: 'MEM-203',
      fullName: 'Saurabh Joshi',
      mobile: '9837099881',
      planName: 'Monthly Standard',
      startDate: '2026-10-01',
      expiryDate: '2026-11-01', // Expired
      status: 'Expired',
    },
  ]);

  // Admission Form State
  const [formName, setFormName] = useState('');
  const [formMobile, setFormMobile] = useState('');
  const [formPlanId, setFormPlanId] = useState(INITIAL_GYM_PLANS[0].id);
  const [formDate, setFormDate] = useState('');
  const [formGoal, setFormGoal] = useState('');
  const [formConsent, setFormConsent] = useState(true);
  const [createdAdmissionId, setCreatedAdmissionId] = useState<string | null>(null);

  // Chatbot State
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<GymChatMessage[]>([
    {
      id: 'c-1',
      sender: 'ai',
      text:
        language === 'hi'
          ? 'नमस्ते! 💪 मैं राहुल हूँ (शिवय फिटनेस कोच व एडवाइज़र)। आपके फिटनेस गोल्स, मेंबरशिप प्लान और डाइट रूटीन में व्यक्तिगत मार्गदर्शन के लिए मुझसे बेझिझक बात करें।'
          : 'Namaste! 💪 I am Rahul (Fitness Advisor & Coach). Feel free to ask me about our membership plans, workout routines, or nutrition guidance.',
      time: 'Just now',
    },
  ]);

  // Diet & Workout Assistant State
  const [dietGoal, setDietGoal] = useState<'Weight Loss' | 'Muscle Gain' | 'Endurance'>('Muscle Gain');
  const [dietPref, setDietPref] = useState<'Vegetarian' | 'Non-Vegetarian'>('Vegetarian');

  const handleChatSend = (overrideText?: string) => {
    const text = (overrideText ?? chatInput).trim();
    if (!text) return;

    const userMsg: GymChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };
    setChatMessages((prev) => [...prev, userMsg]);
    if (!overrideText) setChatInput('');

    setTimeout(() => {
      let reply =
        language === 'hi'
          ? 'धन्यवाद! आपकी फिटनेस जिज्ञासा दर्ज कर ली गई है। क्या आप हमारे किसी मेंबरशिप प्लान के लिए एडमिशन फॉर्म भरना चाहेंगे?'
          : 'Thank you! Would you like to check our membership plans or fill out an admission form?';

      const lower = text.toLowerCase();
      if (lower.includes('price') || lower.includes('fee') || lower.includes('फीस') || lower.includes('plan') || lower.includes('rate')) {
        reply =
          language === 'hi'
            ? '💰 हमारे मेंबरशिप प्लान: Monthly (₹1,499), Quarterly (₹3,999), Half-Yearly (₹6,999) और Yearly VIP (₹11,999) उपलब्ध हैं। आप "Membership" टैब से पूरी जानकारी देख सकते हैं।'
            : '💰 Our membership plans: Monthly (₹1,499), Quarterly (₹3,999), Half-Yearly (₹6,999), and Annual VIP (₹11,999). Check the Membership tab for details.';
      } else if (lower.includes('timing') || lower.includes('time') || lower.includes('समय') || lower.includes('open')) {
        reply =
          language === 'hi'
            ? `🕒 ${GYM_BRAND.name} ${GYM_BRAND.timings} खुला रहता है।`
            : `🕒 ${GYM_BRAND.name} timings are ${GYM_BRAND.timings}.`;
      } else if (lower.includes('trainer') || lower.includes('pt') || lower.includes('personal')) {
        reply =
          language === 'hi'
            ? '🏋️‍♂️ हमारे पास सर्टिफाइड पर्सनल ट्रेनर (PT) उपलब्ध हैं जो आपके फिटनेस गोल (वेट लॉस या मसल बिल्डिंग) के अनुसार ट्रेनिंग कराते हैं।'
            : '🏋️‍♂️ We have certified personal trainers (PT) available for 1-on-1 customized coaching and fat loss/muscle building.';
      } else if (lower.includes('diet') || lower.includes('nutrition') || lower.includes('protein') || lower.includes('डाइट')) {
        reply =
          language === 'hi'
            ? '🥗 स्वस्थ फिटनेस के लिए संतुलित प्रोटीन (दाल, पनीर, चिकन, सोया चंक्स), कॉम्प्लेक्स कार्ब्स और पर्याप्त पानी (3-4 लीटर) जरूरी है। हमारे "Diet Assistant" टैब से अपने गोल के अनुसार सुझाव देखें।'
            : '🥗 For optimal fitness, combine clean protein (paneer, lentils, chicken, tofu), complex carbs, and hydration (3-4L water). Check our Diet Assistant tab.';
      }

      setChatMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: reply,
          time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 400);
  };

  const handleAdmissionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formMobile.trim() || !formDate) return;

    const admId = `GYM-ADM-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReq: GymAdmissionRequest = {
      id: admId,
      fullName: formName.trim(),
      mobile: formMobile.trim(),
      planId: formPlanId,
      joiningDate: formDate,
      goal: formGoal.trim() || 'General Fitness',
      status: 'Pending',
      createdAt: 'Just now',
    };

    saveAdmissions([newReq, ...admissions]);
    setCreatedAdmissionId(admId);
  };

  return (
    <div className="bg-white dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#F5F5F5] min-h-screen transition-colors">
      {/* Brand Header */}
      <section className="bg-[#0D47A1] text-white border-b border-blue-900">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-white border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-[#FF6D00]" aria-hidden="true" />
              <span>Shivay Growth Studio · Fitness AI Division</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Shivay Gym AI
            </h1>
            <p className="text-sm sm:text-base text-blue-100 max-w-2xl leading-relaxed">
              {language === 'hi' ? GYM_BRAND.taglineHi : GYM_BRAND.taglineEn} ({GYM_BRAND.name}, Kashipur)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('admission')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#FF6D00] hover:bg-orange-600 rounded-control shadow-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <Dumbbell className="w-4 h-4" aria-hidden="true" />
              <span>{language === 'hi' ? 'ऑनलाइन एडमिशन लें' : 'Join Gym Now'}</span>
            </button>
            <a
              href={buildWhatsAppUrl(
                language === 'hi'
                  ? 'नमस्ते Shivay Fitness Club, मुझे जिम मेंबरशिप और पर्सनल ट्रेनिंग के बारे में जानकारी चाहिए।'
                  : 'Hello Shivay Fitness Club, I would like to inquire about gym membership and personal training.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-control transition-colors cursor-pointer whitespace-nowrap"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </section>

      {/* Navigation Sub-Tabs */}
      <div className="sticky top-0 z-30 bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-neutral-200 dark:border-[#262626]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto gap-2 py-3">
          {[
            { id: 'chatbot', label: language === 'hi' ? '🤖 AI फिटनेस चैटबॉट' : '🤖 AI Fitness Chatbot' },
            { id: 'membership', label: language === 'hi' ? '💳 मेंबरशिप और फीस' : '💳 Membership Plans' },
            { id: 'admission', label: language === 'hi' ? '📝 एडमिशन फॉर्म' : '📝 Admission Form' },
            { id: 'workouts', label: language === 'hi' ? '🏋️‍♂️ वर्कआउट असिस्टेंट' : '🏋️‍♂️ Workout Assistant' },
            { id: 'diet', label: language === 'hi' ? '🥗 डाइट और न्यूट्रिशन' : '🥗 Diet Assistant' },
            { id: 'renewals', label: language === 'hi' ? '⏰ रिन्यूअल रिमाइंडर' : '⏰ Renewal Reminders' },
            { id: 'admin', label: language === 'hi' ? '📊 जिम एडमिन डैशबोर्ड' : '📊 Admin Dashboard' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-control transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#0D47A1] text-white'
                  : 'text-neutral-600 dark:text-[#A3A3A3] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] bg-neutral-100 dark:bg-[#161616]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* TAB 1: CHATBOT */}
        {activeTab === 'chatbot' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 space-y-4">
                <h2 className="font-display text-xl font-bold flex items-center gap-2">
                  <Dumbbell className="w-5 h-5 text-[#0D47A1]" />
                  <span>{language === 'hi' ? 'त्वरित फिटनेस पूछताछ' : 'Quick Gym FAQs'}</span>
                </h2>
                <div className="space-y-2 text-sm">
                  {[
                    { q: language === 'hi' ? 'मेंबरशिप फीस और प्लान क्या हैं?' : 'What are membership plans & prices?', trigger: 'membership price' },
                    { q: language === 'hi' ? 'जिम खुलने का समय?' : 'What are gym timings?', trigger: 'timings' },
                    { q: language === 'hi' ? 'पर्सनल ट्रेनर (PT) सुविधा उपलब्ध है?' : 'Is personal trainer available?', trigger: 'personal trainer' },
                    { q: language === 'hi' ? 'मसल गेन के लिए डाइट?' : 'Best diet for muscle gain?', trigger: 'diet nutrition' },
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleChatSend(item.trigger)}
                      className="w-full text-left p-3 rounded-xl bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#262626] hover:border-[#0D47A1] text-xs font-medium transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <span>{item.q}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
                    </button>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('admission')}
                    className="w-full py-3 rounded-control bg-[#FF6D00] hover:bg-orange-600 text-white font-semibold text-sm shadow transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{language === 'hi' ? 'ऑनलाइन एडमिशन फॉर्म भरें' : 'Fill Admission Form'}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card shadow-sm flex flex-col h-[600px]">
              <div className="p-4 bg-[#0D47A1] text-white rounded-t-card flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold">
                    💪
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">Shivay Gym AI Coach</h3>
                    <p className="text-[11px] text-blue-200">Hindi & English Fitness Assistant</p>
                  </div>
                </div>
                <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-0.5 rounded-full font-semibold">
                  Online
                </span>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {chatMessages.map((m) => {
                  const isUser = m.sender === 'user';
                  return (
                    <div key={m.id} className={`flex flex-col max-w-[85%] ${isUser ? 'ml-auto items-end' : 'mr-auto items-start'}`}>
                      <div className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${isUser ? 'bg-[#0D47A1] text-white rounded-br-none' : 'bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#2E2E2E] rounded-bl-none'}`}>
                        {m.text}
                      </div>
                      <span className="text-[10px] text-neutral-400 mt-1">{m.time}</span>
                    </div>
                  );
                })}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleChatSend();
                }}
                className="p-3 bg-white dark:bg-[#0A0A0A] border-t border-neutral-200 dark:border-[#2E2E2E] flex items-center gap-2 rounded-b-card"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={
                    language === 'hi'
                      ? 'यहाँ फिटनेस सवाल पूछें (उदा. मेंबरशिप फीस कितनी है?)...'
                      : 'Ask about membership, workouts or diet...'
                  }
                  className="flex-1 bg-neutral-100 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-control px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#0D47A1]"
                />
                <button
                  type="submit"
                  className="bg-[#0D47A1] hover:bg-blue-800 text-white px-4 py-2.5 rounded-control font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 2: MEMBERSHIP PLANS */}
        {activeTab === 'membership' && (
          <div className="space-y-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-neutral-500">Configurable Gym Pricing</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                {language === 'hi' ? 'मेंबरशिप प्लान और सुविधाएं' : 'Membership Plans & Facilities'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {plans.map((plan) => (
                <div key={plan.id} className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                      {plan.duration}
                    </span>
                    <h3 className="font-display text-xl font-bold">{language === 'hi' ? plan.nameHi : plan.nameEn}</h3>
                    <div className="font-mono tabular-nums text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                      ₹{plan.price}
                      <span className="text-xs font-sans font-normal text-neutral-500"> / {plan.duration.toLowerCase()}</span>
                    </div>

                    <ul className="space-y-2 pt-3 border-t border-neutral-200 dark:border-[#2E2E2E]">
                      {plan.facilities.map((fac, idx) => (
                        <li key={idx} className="text-xs sm:text-sm text-neutral-600 dark:text-[#B8B8B8] flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{fac}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setFormPlanId(plan.id);
                      setActiveTab('admission');
                    }}
                    className="w-full py-2.5 rounded-control bg-[#0D47A1] hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {language === 'hi' ? 'यह प्लान चुनें' : 'Select Plan'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ADMISSION FORM */}
        {activeTab === 'admission' && (
          <div className="max-w-2xl mx-auto bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 sm:p-10 shadow-sm space-y-6">
            <div className="border-b border-neutral-200 dark:border-[#2E2E2E] pb-4">
              <p className="text-xs text-neutral-500">Shivay Fitness Club · Kashipur</p>
              <h2 className="font-display text-2xl font-bold mt-1">
                {language === 'hi' ? 'ऑनलाइन जिम एडमिशन फॉर्म' : 'Online Gym Admission Application'}
              </h2>
            </div>

            {createdAdmissionId ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-xl font-bold">
                  ✓
                </div>
                <h3 className="font-display text-xl font-bold">
                  {language === 'hi' ? 'एडमिशन अनुरोध सफलतापूर्वक दर्ज हो गया है!' : 'Admission Request Successfully Submitted!'}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-[#B8B8B8]">
                  Request ID: <strong className="font-mono">{createdAdmissionId}</strong>
                </p>
                <button
                  type="button"
                  onClick={() => setCreatedAdmissionId(null)}
                  className="px-6 py-2.5 rounded-control bg-[#0D47A1] text-white text-sm font-semibold cursor-pointer"
                >
                  {language === 'hi' ? 'नया फॉर्म भरें' : 'Submit Another'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleAdmissionSubmit} className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block font-semibold mb-1">
                    {language === 'hi' ? 'पूरा नाम *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="जैसे: अमन बिष्ट"
                    className="w-full px-3.5 py-2.5 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A]"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">
                    {language === 'hi' ? 'मोबाइल / WhatsApp नंबर *' : 'Mobile Number *'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={formMobile}
                    onChange={(e) => setFormMobile(e.target.value)}
                    placeholder="9876543210"
                    className="w-full px-3.5 py-2.5 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">
                      {language === 'hi' ? 'मेंबरशिप प्लान' : 'Membership Plan'}
                    </label>
                    <select
                      value={formPlanId}
                      onChange={(e) => setFormPlanId(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A]"
                    >
                      {plans.map((p) => (
                        <option key={p.id} value={p.id}>
                          {language === 'hi' ? p.nameHi : p.nameEn} (₹{p.price})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">
                      {language === 'hi' ? 'शामिल होने की तिथि *' : 'Preferred Joining Date *'}
                    </label>
                    <input
                      type="date"
                      required
                      value={formDate}
                      onChange={(e) => setFormDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">
                    {language === 'hi' ? 'फिटनेस गोल (वैकल्पिक)' : 'Fitness Goal (optional)'}
                  </label>
                  <input
                    type="text"
                    value={formGoal}
                    onChange={(e) => setFormGoal(e.target.value)}
                    placeholder="उदा. Fat Loss, Muscle Gain, Endurance"
                    className="w-full px-3.5 py-2.5 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A]"
                  />
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="consent"
                    checked={formConsent}
                    onChange={(e) => setFormConsent(e.target.checked)}
                    required
                  />
                  <label htmlFor="consent" className="text-xs text-neutral-600 dark:text-[#A3A3A3] cursor-pointer">
                    {language === 'hi'
                      ? 'मैं जिम की शर्तों से सहमत हूँ और WhatsApp / कॉल द्वारा संपर्क की अनुमति देता हूँ।'
                      : 'I consent to receive WhatsApp updates and gym admission communications.'}
                  </label>
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-control bg-[#FF6D00] hover:bg-orange-600 text-white font-semibold text-sm shadow transition cursor-pointer"
                  >
                    {language === 'hi' ? 'एडमिश़न अनुरोध जमा करें' : 'Submit Admission Application'}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* TAB 4: WORKOUT ASSISTANT */}
        {activeTab === 'workouts' && (
          <div className="space-y-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-neutral-500">AI Workout Routines</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                {language === 'hi' ? 'बिगिनर और इंटरमीडिएट वर्कआउट प्लान' : 'Beginner & Intermediate Workout Templates'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {WORKOUT_TEMPLATES.map((w) => (
                <div key={w.id} className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      {w.category}
                    </span>
                    <span className="text-xs font-mono font-medium">{w.duration}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold">{language === 'hi' ? w.titleHi : w.titleEn}</h3>
                  <ul className="space-y-2 pt-2 border-t border-neutral-200 dark:border-[#2E2E2E]">
                    {w.exercises.map((ex, idx) => (
                      <li key={idx} className="text-xs sm:text-sm text-neutral-700 dark:text-[#D4D4D4] flex items-center gap-2">
                        <Dumbbell className="w-3.5 h-3.5 text-[#FF6D00] shrink-0" />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-card bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <span>
                {language === 'hi'
                  ? 'स्वास्थ्य चेतावनी: यदि आपको कोई पुरानी चोट या चिकित्सा स्थिति (Heart, BP, Joint Injury) है, तो वर्कआउट शुरू करने से पहले डॉक्टर या फिजियोथेरेपिस्ट से परामर्श लें।'
                  : 'Safety Note: If you have existing injuries or medical conditions, consult a qualified healthcare professional before starting vigorous exercises.'}
              </span>
            </div>
          </div>
        )}

        {/* TAB 5: DIET ASSISTANT */}
        {activeTab === 'diet' && (
          <div className="space-y-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-neutral-500">Nutrition &amp; Meal Guidance</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                {language === 'hi' ? 'संतुलित आहार और प्रोटीन सुझाव' : 'Balanced Nutrition & Protein Guidance'}
              </h2>
            </div>

            <div className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Goal</label>
                  <select
                    value={dietGoal}
                    onChange={(e) => setDietGoal(e.target.value as any)}
                    className="px-3 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A] text-xs"
                  >
                    <option value="Muscle Gain">Muscle Gain (Hypertrophy)</option>
                    <option value="Weight Loss">Fat Loss &amp; Toning</option>
                    <option value="Endurance">General Stamina</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Preference</label>
                  <select
                    value={dietPref}
                    onChange={(e) => setDietPref(e.target.value as any)}
                    className="px-3 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A] text-xs"
                  >
                    <option value="Vegetarian">Vegetarian (Paneer, Dal, Soya)</option>
                    <option value="Non-Vegetarian">Non-Vegetarian (Eggs, Chicken, Fish)</option>
                  </select>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#2E2E2E] space-y-3">
                <h3 className="font-display font-bold text-lg text-[#0D47A1]">
                  Recommended Meal Plan for {dietGoal} ({dietPref})
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-neutral-600 dark:text-[#B8B8B8]">
                  <li>• <strong>Breakfast:</strong> Oats or Poha with 3 egg whites (or Paneer scramble) + 1 banana.</li>
                  <li>• <strong>Lunch:</strong> 2 Chapatis, Dal, Green Salad, and Curd / Chicken Breast.</li>
                  <li>• <strong>Pre-Workout:</strong> 1 sweet potato or handful of roasted chana / banana.</li>
                  <li>• <strong>Post-Workout:</strong> Whey protein or Sprouts salad with dry fruits.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: RENEWAL REMINDERS */}
        {activeTab === 'renewals' && (
          <div className="space-y-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-neutral-500">Membership Lifecycle</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                {language === 'hi' ? 'रिन्यूअल रिमाइंडर और मेंबरशिप ट्रैकर' : 'Renewal Reminders & Member Expiry Tracker'}
              </h2>
            </div>

            <div className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-200 dark:border-[#2E2E2E] text-neutral-500">
                      <th className="py-3 px-3">Member Name</th>
                      <th className="py-3 px-3">Mobile</th>
                      <th className="py-3 px-3">Plan</th>
                      <th className="py-3 px-3">Expiry Date</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3 text-right">Manual WhatsApp Reminder</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 dark:divide-[#2E2E2E]">
                    {members.map((m) => {
                      const isExpiring = m.status === 'Expiring Soon';
                      const isExpired = m.status === 'Expired';
                      return (
                        <tr key={m.id}>
                          <td className="py-3 px-3 font-semibold">{m.fullName}</td>
                          <td className="py-3 px-3 font-mono">{m.mobile}</td>
                          <td className="py-3 px-3">{m.planName}</td>
                          <td className="py-3 px-3 font-mono">{m.expiryDate}</td>
                          <td className="py-3 px-3">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${isExpired ? 'bg-red-100 text-red-800' : isExpiring ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                              {m.status}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-right">
                            <a
                              href={buildWhatsAppUrl(
                                `Namaste ${m.fullName}! Your gym membership at Shivay Fitness Club (${m.planName}) expires on ${m.expiryDate}. Renew today to continue your fitness journey!`,
                                m.mobile
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block px-3 py-1 rounded-control bg-emerald-600 text-white text-xs font-semibold"
                            >
                              Send Reminder
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: ADMIN DASHBOARD */}
        {activeTab === 'admin' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-neutral-500">Gym Owner SaaS Portal</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                  {language === 'hi' ? 'जिम एडमिन और रेवेन्यू डैशबोर्ड' : 'Gym Admin & Revenue Dashboard'}
                </h2>
              </div>
              <span className="text-xs font-mono bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 px-3 py-1.5 rounded-full font-semibold">
                Shivay Fitness Club · Kashipur
              </span>
            </div>

            {/* 4 KPI Counters */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-5 space-y-1">
                <p className="text-xs text-neutral-500">Total Active Members</p>
                <p className="font-mono tabular-nums text-3xl font-bold text-[#0D47A1]">142</p>
              </div>
              <div className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-5 space-y-1">
                <p className="text-xs text-neutral-500">New Admissions (Pending)</p>
                <p className="font-mono tabular-nums text-3xl font-bold text-amber-600">
                  {admissions.filter((a) => a.status === 'Pending').length}
                </p>
              </div>
              <div className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-5 space-y-1">
                <p className="text-xs text-neutral-500">Monthly Revenue (Est)</p>
                <p className="font-mono tabular-nums text-3xl font-bold text-emerald-600">₹2.14L</p>
              </div>
              <div className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-5 space-y-1">
                <p className="text-xs text-neutral-500">AI Chatbot Queries</p>
                <p className="font-mono tabular-nums text-3xl font-bold">489</p>
              </div>
            </div>

            {/* Admission Requests Approval Table */}
            <div className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 space-y-4">
              <h3 className="font-display text-lg font-bold">New Gym Admission Requests</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-200 dark:border-[#2E2E2E] text-neutral-500">
                      <th className="py-3 px-3">Req ID</th>
                      <th className="py-3 px-3">Full Name</th>
                      <th className="py-3 px-3">Mobile</th>
                      <th className="py-3 px-3">Joining Date</th>
                      <th className="py-3 px-3">Goal</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3 text-right">Approval Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 dark:divide-[#2E2E2E]">
                    {admissions.map((adm) => {
                      const isApproved = adm.status === 'Approved';
                      return (
                        <tr key={adm.id}>
                          <td className="py-3 px-3 font-mono font-bold text-[#0D47A1]">{adm.id}</td>
                          <td className="py-3 px-3 font-semibold">{adm.fullName}</td>
                          <td className="py-3 px-3 font-mono">{adm.mobile}</td>
                          <td className="py-3 px-3">{adm.joiningDate}</td>
                          <td className="py-3 px-3">{adm.goal}</td>
                          <td className="py-3 px-3">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${isApproved ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                              {adm.status}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => {
                                const next = admissions.map((a) => (a.id === adm.id ? { ...a, status: isApproved ? ('Pending' as const) : ('Approved' as const) } : a));
                                saveAdmissions(next);
                              }}
                              className="px-3 py-1 rounded-control bg-neutral-200 dark:bg-[#262626] hover:bg-[#0D47A1] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                            >
                              {isApproved ? 'Mark Pending' : 'Approve Admission'}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
