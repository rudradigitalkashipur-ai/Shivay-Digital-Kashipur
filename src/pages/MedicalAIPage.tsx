import { useState } from 'react';
import {
  Activity,
  Award,
  BookOpen,
  Calendar,
  CheckCircle,
  Clock,
  ExternalLink,
  FileText,
  HeartPulse,
  Info,
  MapPin,
  MessageSquare,
  Phone,
  Pill,
  Send,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  TestTube,
  User,
  Users,
  X,
} from 'lucide-react';
import {
  MOCK_CLINIC,
  MOCK_DEPARTMENTS,
  MOCK_DOCTORS,
  MOCK_LAB_TESTS,
  MOCK_PHARMACY,
  type MedicalAppointment,
  type MedicalDepartment,
  type MedicalDoctor,
} from '../data/medicalData';
import { usePreferences } from '../context/PreferencesContext';
import { buildWhatsAppUrl } from '../data/agencyData';
import { ResilientImage } from '../components/ResilientImage';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
}

export function MedicalAIPage() {
  const { language } = usePreferences();
  const [activeTab, setActiveTab] = useState<'chatbot' | 'doctors' | 'dept' | 'labs' | 'pharmacy' | 'admin'>('chatbot');
  
  // Chatbot State
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'ai',
      text:
        language === 'hi'
          ? 'नमस्ते! 🙏 मैं प्रिया हूँ (क्लीनिक केयर कोऑर्डिनेटर)। मैं आपके स्वास्थ्य और अपॉइंटमेंट में व्यक्तिगत रूप से सहायता करने के लिए यहाँ हूँ। आज मैं आपकी किस प्रकार मदद कर सकती हूँ?'
          : 'Namaste! 🙏 I am Priya (Clinic Care Coordinator). I am here to personally assist you with your health inquiries and appointment scheduling. How may I help you today?',
      time: 'Just now',
    },
  ]);

  // Appointment Booking Modal & State
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedDoctorId, setSelectedDoctorId] = useState(MOCK_DOCTORS[0].id);
  const [selectedDeptId, setSelectedDeptId] = useState(MOCK_DEPARTMENTS[0].id);
  const [patientName, setPatientName] = useState('');
  const [patientMobile, setPatientMobile] = useState('');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('10:00 AM - 11:00 AM');
  const [patientType, setPatientType] = useState<'New' | 'Existing'>('New');
  const [bookingSuccessId, setBookingSuccessId] = useState<string | null>(null);

  // Appointments DB (localStorage backed)
  const [appointments, setAppointments] = useState<MedicalAppointment[]>(() => {
    try {
      const saved = localStorage.getItem('shivay-med-appointments-v1');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        id: 'MED-101',
        clinicId: MOCK_CLINIC.id,
        patientName: 'Rohit Negi',
        mobile: '9837012345',
        doctorId: MOCK_DOCTORS[0].id,
        departmentId: MOCK_DEPARTMENTS[0].id,
        date: '2026-12-10',
        time: '10:00 AM - 11:00 AM',
        patientType: 'New',
        status: 'Pending',
        notes: 'Fever and cold for 3 days',
        createdAt: '10 mins ago',
      },
      {
        id: 'MED-102',
        clinicId: MOCK_CLINIC.id,
        patientName: 'Priya Sharma',
        mobile: '9917619695',
        doctorId: MOCK_DOCTORS[1].id,
        departmentId: MOCK_DEPARTMENTS[1].id,
        date: '2026-12-09',
        time: '11:30 AM - 12:00 PM',
        patientType: 'Existing',
        status: 'Confirmed',
        notes: 'Routine BP checkup',
        createdAt: '2 hours ago',
      },
    ];
  });

  const saveAppointments = (nextList: MedicalAppointment[]) => {
    setAppointments(nextList);
    try {
      localStorage.setItem('shivay-med-appointments-v1', JSON.stringify(nextList));
    } catch {}
  };

  const handleSendMessage = (overrideText?: string) => {
    const text = (overrideText ?? chatInput).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, userMsg]);
    if (!overrideText) setChatInput('');

    // Process Medical AI Response (Safety-first, no diagnosis, strict receptionist routing)
    setTimeout(() => {
      let reply =
        language === 'hi'
          ? 'धन्यवाद! आपकी पूछताछ नोट कर ली गई है। क्या आप इस डॉक्टर के साथ अपॉइंटमेंट बुक करना चाहते हैं?'
          : 'Thank you for your query. Would you like to schedule an appointment with our specialist?';

      const lower = text.toLowerCase();
      if (lower.includes('timing') || lower.includes('time') || lower.includes('खुला') || lower.includes('समय')) {
        reply =
          language === 'hi'
            ? `🕒 ${MOCK_CLINIC.name} ${MOCK_CLINIC.visitingHoursHi} खुला रहता है। आपातकालीन सेवाएं 24/7 उपलब्ध हैं।`
            : `🕒 ${MOCK_CLINIC.name} is open ${MOCK_CLINIC.visitingHoursEn}. Emergency desk is open 24/7.`;
      } else if (lower.includes('address') || lower.includes('location') || lower.includes('पता') || lower.includes('kashipur')) {
        reply =
          language === 'hi'
            ? `📍 हमारा पता है: ${MOCK_CLINIC.addressHi}। संपर्क: ${MOCK_CLINIC.phone}।`
            : `📍 Clinic Location: ${MOCK_CLINIC.addressEn}. Helpline: ${MOCK_CLINIC.phone}.`;
      } else if (lower.includes('doctor') || lower.includes('dr.') || lower.includes('डॉक्टर') || lower.includes('physician')) {
        reply =
          language === 'hi'
            ? '👨‍⚕️ हमारे प्रमुख डॉक्टर हैं: Dr. R. K. Sharma (General Medicine), Dr. Sunita Aggarwal (Cardiology), Dr. Amitabh Verma (Pediatrics) और Dr. Priya N. Roy (Orthopedics)। आप "Doctors" टैब से सीधे अपॉइंटमेंट बुक कर सकते हैं।'
            : '👨‍⚕️ Our senior consultants include Dr. R. K. Sharma (General Medicine), Dr. Sunita Aggarwal (Cardiology), Dr. Amitabh Verma (Pediatrics), and Dr. Priya N. Roy (Orthopedics). You can book directly below.';
      } else if (lower.includes('lab') || lower.includes('test') || lower.includes('blood') || lower.includes('खून') || lower.includes('जांच')) {
        reply =
          language === 'hi'
            ? '🧪 हम CBC, Diabetes Profile, Thyroid (TSH) और LFT जैसे सभी प्रमुख लैब टेस्ट किफायती दरों पर करते हैं। होम सैंपल कलेक्शन भी उपलब्ध है।'
            : '🧪 We offer verified diagnostic lab tests including CBC, Diabetes Profile, Thyroid, and LFT with home sample collection options.';
      } else if (lower.includes('emergency') || lower.includes('urgent') || lower.includes('आपातकाल') || lower.includes('accident')) {
        reply =
          language === 'hi'
            ? `🚨 **आपातकालीन चेतावनी**: यदि यह गंभीर चिकित्सीय आपात स्थिति है, तो कृपया तुरंत नजदीकी अस्पताल के इमरजेंसी वार्ड या एम्बुलेंस (${MOCK_CLINIC.emergencyPhone}) से संपर्क करें!`
            : `🚨 **EMERGENCY NOTICE**: If this is a medical emergency, please call local emergency services (${MOCK_CLINIC.emergencyPhone}) or rush to the nearest emergency department immediately!`;
      } else if (lower.includes('appointment') || lower.includes('book') || lower.includes('appointment') || lower.includes('अपॉइंटमेंट')) {
        setBookingModalOpen(true);
        reply =
          language === 'hi'
            ? '📅 मैंने आपके लिए अपॉइंटमेंट बुकिंग फॉर्म खोल दिया है। कृपया विवरण भरकर अनुरोध भेजें।'
            : '📅 I have opened the appointment booking form for you. Please fill in your details.';
      }

      setMessages((prev) => [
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

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !patientMobile.trim() || !appointmentDate) return;

    const reqId = `MED-${Math.floor(1000 + Math.random() * 9000)}`;
    const newApp: MedicalAppointment = {
      id: reqId,
      clinicId: MOCK_CLINIC.id,
      patientName: patientName.trim(),
      mobile: patientMobile.trim(),
      doctorId: selectedDoctorId,
      departmentId: selectedDeptId,
      date: appointmentDate,
      time: appointmentTime,
      patientType,
      status: 'Pending',
      createdAt: 'Just now',
    };

    saveAppointments([newApp, ...appointments]);
    setBookingSuccessId(reqId);
  };

  const selectedDoctor = MOCK_DOCTORS.find((d) => d.id === selectedDoctorId) || MOCK_DOCTORS[0];

  return (
    <div className="bg-white dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#F5F5F5] min-h-screen transition-colors">
      {/* SaaS Header & Brand Banner */}
      <section className="bg-[#0D47A1] text-white border-b border-blue-900">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-white border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-[#FF6D00]" aria-hidden="true" />
              <span>Shivay Growth Studio · Medical AI Division</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Shivay Medical AI
            </h1>
            <p className="text-sm sm:text-base text-blue-100 max-w-2xl leading-relaxed">
              {language === 'hi' ? MOCK_CLINIC.taglineHi : MOCK_CLINIC.taglineEn} ({MOCK_CLINIC.name}, Kashipur)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setBookingModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#FF6D00] hover:bg-orange-600 rounded-control shadow-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>{language === 'hi' ? 'अपॉइंटमेंट बुक करें' : 'Book Appointment'}</span>
            </button>
            <a
              href={buildWhatsAppUrl(
                language === 'hi'
                  ? 'नमस्ते Shivay Medical Clinic, मुझे डॉक्टर परामर्श और अपॉइंटमेंट के बारे में जानकारी चाहिए।'
                  : 'Hello Shivay Medical Clinic, I would like to inquire about doctor consultations and appointments.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-control transition-colors cursor-pointer whitespace-nowrap"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </section>

      {/* Safety Banner */}
      <div className="bg-amber-50 dark:bg-amber-950/40 border-b border-amber-200 dark:border-amber-900 px-4 py-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
        <div className="max-w-[1200px] mx-auto flex items-start sm:items-center gap-2.5">
          <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
          <span>
            {language === 'hi'
              ? 'सुरक्षा नोटिस: यह AI सिस्टम केवल प्रशासनिक रिसेप्शनिस्ट, अपॉइंटमेंट शेड्यूलिंग और क्लिनिक जानकारी के लिए है। यह कोई चिकित्सीय निदान (Medical Diagnosis) या डॉक्टर की पर्ची नहीं देता।'
              : 'Safety Notice: This AI is an administrative receptionist for clinic scheduling and FAQs. It does not provide medical diagnoses, treatment recommendations, or prescriptions.'}
          </span>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="sticky top-0 z-30 bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-neutral-200 dark:border-[#262626]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto gap-2 py-3">
          {[
            { id: 'chatbot', label: language === 'hi' ? '🤖 AI रिसेप्शनिस्ट चैटबॉट' : '🤖 AI Receptionist Chatbot' },
            { id: 'doctors', label: language === 'hi' ? '👨‍⚕️ डॉक्टर और समय' : '👨‍⚕️ Doctors & Schedule' },
            { id: 'dept', label: language === 'hi' ? '🏥 विभाग व सेवाएं' : '🏥 Departments & Services' },
            { id: 'labs', label: language === 'hi' ? '🧪 लैब टेस्ट और कीमतें' : '🧪 Lab Test Inquiries' },
            { id: 'pharmacy', label: language === 'hi' ? '💊 फार्मेसी स्टॉक' : '💊 Pharmacy Stock' },
            { id: 'admin', label: language === 'hi' ? '📊 एडमिन और स्टाफ डैशबोर्ड' : '📊 Admin Dashboard' },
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
        {/* TAB 1: PATIENT CHATBOT */}
        {activeTab === 'chatbot' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 space-y-4">
                <h2 className="font-display text-xl font-bold flex items-center gap-2">
                  <Stethoscope className="w-5 h-5 text-[#0D47A1]" />
                  <span>{language === 'hi' ? 'त्वरित क्लिनिक पूछताछ' : 'Quick Clinic FAQs'}</span>
                </h2>
                <div className="space-y-2 text-sm">
                  {[
                    { q: language === 'hi' ? 'डॉक्टरों का समय क्या है?' : 'What are doctor visiting hours?', trigger: 'timing' },
                    { q: language === 'hi' ? 'क्लिनिक का पता कहाँ है?' : 'Where is the clinic located?', trigger: 'address' },
                    { q: language === 'hi' ? 'कौन से लैब टेस्ट उपलब्ध हैं?' : 'What lab tests are available?', trigger: 'lab test' },
                    { q: language === 'hi' ? 'आपातकालीन संपर्क नंबर?' : 'Emergency contact number?', trigger: 'emergency' },
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSendMessage(item.trigger)}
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
                    onClick={() => setBookingModalOpen(true)}
                    className="w-full py-3 rounded-control bg-[#FF6D00] hover:bg-orange-600 text-white font-semibold text-sm shadow transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{language === 'hi' ? 'ऑटोमैटिक अपॉइंटमेंट बुक करें' : 'Book Appointment Online'}</span>
                  </button>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-card p-5 space-y-2 text-xs sm:text-sm text-blue-900 dark:text-blue-200">
                <p className="font-bold">📍 {MOCK_CLINIC.name}</p>
                <p>{language === 'hi' ? MOCK_CLINIC.addressHi : MOCK_CLINIC.addressEn}</p>
                <p className="font-mono">{MOCK_CLINIC.phone}</p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card shadow-sm flex flex-col h-[600px]">
              <div className="p-4 bg-[#0D47A1] text-white rounded-t-card flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold">
                    🤖
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">Shivay Medical AI Receptionist</h3>
                    <p className="text-[11px] text-blue-200">Hindi & English 24/7 Assistant</p>
                  </div>
                </div>
                <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-0.5 rounded-full font-semibold">
                  Online
                </span>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((m) => {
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
                  handleSendMessage();
                }}
                className="p-3 bg-white dark:bg-[#0A0A0A] border-t border-neutral-200 dark:border-[#2E2E2E] flex items-center gap-2 rounded-b-card"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={
                    language === 'hi'
                      ? 'यहाँ अपना सवाल पूछें (उदा. डॉक्टर कब मिलेंगे?)...'
                      : 'Ask your clinic or doctor question here...'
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

        {/* TAB 2: DOCTORS */}
        {activeTab === 'doctors' && (
          <div className="space-y-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-neutral-500">
                {language === 'hi' ? 'विशेषज्ञ चिकित्सक' : 'Expert Specialists'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                {language === 'hi' ? 'हमारे डॉक्टर और परामर्श समय' : 'Our Doctors & Consultation Schedules'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MOCK_DOCTORS.map((doc) => (
                <div key={doc.id} className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 flex flex-col justify-between space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden bg-neutral-200 shrink-0 border border-neutral-300 dark:border-[#444]">
                      <ResilientImage src={doc.image} alt={doc.name} fallbackTitle={doc.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <h3 className="font-display text-lg font-bold">{doc.name}</h3>
                      <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">{doc.qualifications}</p>
                      <p className="text-xs font-semibold text-[#0D47A1] dark:text-blue-400">
                        {language === 'hi' ? doc.specializationHi : doc.specializationEn}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-neutral-200 dark:border-[#2E2E2E] space-y-2 text-xs sm:text-sm">
                    <div className="flex items-center gap-2 text-neutral-600 dark:text-[#B8B8B8]">
                      <Clock className="w-4 h-4 text-[#FF6D00] shrink-0" />
                      <span>{language === 'hi' ? doc.timingsHi : doc.timingsEn}</span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-mono tabular-nums text-base font-bold text-emerald-600 dark:text-emerald-400">
                        ₹{doc.consultationFee} <span className="text-xs font-sans text-neutral-500">/ consultation</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedDoctorId(doc.id);
                          setSelectedDeptId(doc.departmentId);
                          setBookingModalOpen(true);
                        }}
                        className="px-4 py-2 text-xs font-semibold text-white bg-[#0D47A1] hover:bg-blue-800 rounded-control transition-colors cursor-pointer"
                      >
                        {language === 'hi' ? 'अपॉइंटमेंट बुक करें' : 'Book Schedule'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: DEPARTMENTS & HOSPITAL MANAGEMENT */}
        {activeTab === 'dept' && (
          <div className="space-y-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-neutral-500">Hospital &amp; Clinic Departments</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                {language === 'hi' ? 'क्लिनिक विभाग और चिकित्सा सेवाएं' : 'Departments & Clinical Facilities'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {MOCK_DEPARTMENTS.map((dept) => (
                <div key={dept.id} className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-[#0D47A1] dark:text-blue-400 flex items-center justify-center font-bold">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold">
                    {language === 'hi' ? dept.nameHi : dept.nameEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                    {language === 'hi' ? dept.descriptionHi : dept.descriptionEn}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-neutral-900 text-white rounded-card p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <p className="text-xs text-amber-400 font-semibold uppercase">Emergency Desk</p>
                <h4 className="font-display text-xl font-bold">24/7 Casualty &amp; Trauma</h4>
                <p className="text-xs text-neutral-300">Helpline: {MOCK_CLINIC.emergencyPhone}</p>
              </div>
              <div className="space-y-2">
                <p className="text-xs text-amber-400 font-semibold uppercase">Ambulance Service</p>
                <h4 className="font-display text-xl font-bold">Quick Dispatch</h4>
                <p className="text-xs text-neutral-300">On-call ICU ambulance ready in Kashipur.</p>
              </div>
              <div className="space-y-2">
                <p className="text-xs text-amber-400 font-semibold uppercase">In-House Pharmacy &amp; Lab</p>
                <h4 className="font-display text-xl font-bold">Fully Verified Stock</h4>
                <p className="text-xs text-neutral-300">Open Mon-Sat 8:00 AM - 10:00 PM.</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: LAB TESTS */}
        {activeTab === 'labs' && (
          <div className="space-y-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-neutral-500">Diagnostic Inquiries</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                {language === 'hi' ? 'लैब टेस्ट और नमूना संग्रह' : 'Lab Test Directory & Home Collection'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MOCK_LAB_TESTS.map((test) => (
                <div key={test.id} className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                        {test.category}
                      </span>
                      <span className="font-mono tabular-nums text-lg font-bold text-emerald-600 dark:text-emerald-400">
                        ₹{test.price}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold">
                      {language === 'hi' ? test.nameHi : test.nameEn}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                      {language === 'hi' ? test.descriptionHi : test.descriptionEn}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-neutral-200 dark:border-[#2E2E2E] flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-500">
                    <span>
                      {language === 'hi' ? 'रिपोर्ट समय' : 'Turnaround'}: <strong>{language === 'hi' ? test.turnaroundHi : test.turnaroundEn}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        handleSendMessage(`I would like to inquire about lab test: ${test.nameEn} (₹${test.price})`);
                        setActiveTab('chatbot');
                      }}
                      className="px-3.5 py-2 font-semibold text-white bg-[#0D47A1] hover:bg-blue-800 rounded-control transition-colors cursor-pointer"
                    >
                      {language === 'hi' ? 'लैब पूछताछ भेजें' : 'Inquire Test'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: PHARMACY */}
        {activeTab === 'pharmacy' && (
          <div className="space-y-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-neutral-500">In-House Pharmacy</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                {language === 'hi' ? 'फार्मेसी स्टॉक और दवा पूछताछ' : 'Pharmacy Inventory & Prescription Verification'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MOCK_PHARMACY.map((med) => (
                <div key={med.id} className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                        {med.category}
                      </span>
                      <span className="font-mono tabular-nums text-lg font-bold text-emerald-600 dark:text-emerald-400">
                        ₹{med.price}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold">
                      {language === 'hi' ? med.nameHi : med.nameEn}
                    </h3>
                    <p className="text-xs text-neutral-500">
                      {language === 'hi' ? med.dosageHi : med.dosageEn}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-neutral-200 dark:border-[#2E2E2E] flex items-center justify-between">
                    <span className={`text-xs font-semibold ${med.prescriptionRequired ? 'text-amber-600' : 'text-emerald-600'}`}>
                      {med.prescriptionRequired ? '⚠️ Prescription Required' : '✓ Over-the-Counter'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        handleSendMessage(`Is ${med.nameEn} currently available in pharmacy?`);
                        setActiveTab('chatbot');
                      }}
                      className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0D47A1] rounded-control cursor-pointer"
                    >
                      {language === 'hi' ? 'स्टॉक जांचें' : 'Check Availability'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: ADMIN DASHBOARD */}
        {activeTab === 'admin' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-neutral-500">Clinic Management SaaS Portal</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                  {language === 'hi' ? 'स्टाफ और अपॉइंटमेंट एडमिन डैशबोर्ड' : 'Staff & Appointment Admin Dashboard'}
                </h2>
              </div>
              <span className="text-xs font-mono bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-3 py-1.5 rounded-full font-semibold">
                Tenant ID: {MOCK_CLINIC.id}
              </span>
            </div>

            {/* 4 KPI Counters */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-5 space-y-1">
                <p className="text-xs text-neutral-500">Total Requests</p>
                <p className="font-mono tabular-nums text-3xl font-bold text-[#0D47A1]">{appointments.length}</p>
              </div>
              <div className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-5 space-y-1">
                <p className="text-xs text-neutral-500">Pending Approval</p>
                <p className="font-mono tabular-nums text-3xl font-bold text-amber-600">
                  {appointments.filter((a) => a.status === 'Pending').length}
                </p>
              </div>
              <div className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-5 space-y-1">
                <p className="text-xs text-neutral-500">Confirmed Bookings</p>
                <p className="font-mono tabular-nums text-3xl font-bold text-emerald-600">
                  {appointments.filter((a) => a.status === 'Confirmed').length}
                </p>
              </div>
              <div className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-5 space-y-1">
                <p className="text-xs text-neutral-500">Staff Accountants</p>
                <p className="font-mono tabular-nums text-3xl font-bold">3 Active</p>
              </div>
            </div>

            {/* Appointments Management Table */}
            <div className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 space-y-4">
              <h3 className="font-display text-lg font-bold">Incoming Patient Appointments &amp; Staff Approvals</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-200 dark:border-[#2E2E2E] text-neutral-500">
                      <th className="py-3 px-3">Req ID</th>
                      <th className="py-3 px-3">Patient Name</th>
                      <th className="py-3 px-3">Mobile</th>
                      <th className="py-3 px-3">Doctor</th>
                      <th className="py-3 px-3">Date &amp; Time</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3 text-right">Action / Approval</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 dark:divide-[#2E2E2E]">
                    {appointments.map((app) => {
                      const doc = MOCK_DOCTORS.find((d) => d.id === app.doctorId) || MOCK_DOCTORS[0];
                      const isConfirmed = app.status === 'Confirmed';
                      return (
                        <tr key={app.id}>
                          <td className="py-3 px-3 font-mono font-bold text-[#0D47A1]">{app.id}</td>
                          <td className="py-3 px-3 font-semibold">{app.patientName}</td>
                          <td className="py-3 px-3 font-mono">{app.mobile}</td>
                          <td className="py-3 px-3">{doc.name}</td>
                          <td className="py-3 px-3">{app.date} ({app.time})</td>
                          <td className="py-3 px-3">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${isConfirmed ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                              {app.status}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-right space-x-2">
                            <button
                              type="button"
                              onClick={() => {
                                const next = appointments.map((a) => (a.id === app.id ? { ...a, status: isConfirmed ? ('Pending' as const) : ('Confirmed' as const) } : a));
                                saveAppointments(next);
                              }}
                              className="px-3 py-1 rounded-control bg-neutral-200 dark:bg-[#262626] hover:bg-[#0D47A1] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                            >
                              {isConfirmed ? 'Mark Pending' : 'Approve & Confirm'}
                            </button>
                            <a
                              href={buildWhatsAppUrl(
                                `Namaste ${app.patientName}, your appointment at Shivay Medical AI (${app.date}) is confirmed. Please arrive 10 mins prior.`,
                                app.mobile
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block px-3 py-1 rounded-control bg-emerald-600 text-white text-xs font-semibold"
                            >
                              WhatsApp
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
      </main>

      {/* APPOINTMENT BOOKING MODAL */}
      {bookingModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setBookingModalOpen(false);
              setBookingSuccessId(null);
            }
          }}
        >
          <div className="bg-white dark:bg-[#121212] border border-neutral-300 dark:border-[#333333] rounded-card max-w-lg w-full p-6 sm:p-8 shadow-2xl relative space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-neutral-500">Shivay Medical AI Receptionist</p>
                <h3 className="font-display text-xl font-bold">
                  {language === 'hi' ? 'अपॉइंटमेंट बुकिंग अनुरोध' : 'Schedule Doctor Appointment'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setBookingModalOpen(false);
                  setBookingSuccessId(null);
                }}
                className="p-2 rounded-control hover:bg-neutral-100 dark:hover:bg-[#222]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {bookingSuccessId ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-xl font-bold">
                  ✓
                </div>
                <h4 className="font-bold text-lg">
                  {language === 'hi' ? 'बुकिंग अनुरोध दर्ज कर लिया गया है!' : 'Booking Request Logged Successfully!'}
                </h4>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-[#B8B8B8]">
                  Request ID: <strong className="font-mono">{bookingSuccessId}</strong>
                </p>
                <p className="text-xs text-neutral-500">
                  {language === 'hi'
                    ? 'नोट: स्टाफ द्वारा सत्यापन के बाद ही अपॉइंटमेंट पूर्णतः कन्फर्म माना जाएगा। हम आपको WhatsApp पर सूचित करेंगे।'
                    : 'Note: Appointments are pending until authorized clinic staff confirm the schedule. You will receive a WhatsApp confirmation.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setBookingModalOpen(false);
                    setBookingSuccessId(null);
                  }}
                  className="px-6 py-2.5 rounded-control bg-[#0D47A1] text-white text-sm font-semibold"
                >
                  {language === 'hi' ? 'ठीक है' : 'Close'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block font-semibold mb-1">
                    {language === 'hi' ? 'रोगी का पूरा नाम *' : 'Patient Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="जैसे: राहुल शर्मा"
                    className="w-full px-3.5 py-2.5 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A]"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">
                    {language === 'hi' ? 'मोबाइल / WhatsApp नंबर *' : 'Mobile / WhatsApp Number *'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={patientMobile}
                    onChange={(e) => setPatientMobile(e.target.value)}
                    placeholder="9876543210"
                    className="w-full px-3.5 py-2.5 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">
                      {language === 'hi' ? 'विभाग चुनें' : 'Select Department'}
                    </label>
                    <select
                      value={selectedDeptId}
                      onChange={(e) => setSelectedDeptId(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A]"
                    >
                      {MOCK_DEPARTMENTS.map((dept) => (
                        <option key={dept.id} value={dept.id}>
                          {language === 'hi' ? dept.nameHi : dept.nameEn}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">
                      {language === 'hi' ? 'डॉक्टर चुनें' : 'Select Doctor'}
                    </label>
                    <select
                      value={selectedDoctorId}
                      onChange={(e) => setSelectedDoctorId(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A]"
                    >
                      {MOCK_DOCTORS.map((doc) => (
                        <option key={doc.id} value={doc.id}>
                          {doc.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">
                      {language === 'hi' ? 'पसंदीदा तिथि *' : 'Preferred Date *'}
                    </label>
                    <input
                      type="date"
                      required
                      value={appointmentDate}
                      onChange={(e) => setAppointmentDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">
                      {language === 'hi' ? 'पसंदीदा समय स्लॉट' : 'Preferred Time'}
                    </label>
                    <select
                      value={appointmentTime}
                      onChange={(e) => setAppointmentTime(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#0A0A0A]"
                    >
                      <option>09:00 AM - 10:00 AM</option>
                      <option>10:00 AM - 11:00 AM</option>
                      <option>11:00 AM - 12:00 PM</option>
                      <option>04:00 PM - 05:00 PM</option>
                      <option>06:00 PM - 07:00 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">
                    {language === 'hi' ? 'रोगी का प्रकार' : 'Patient Type'}
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="patientType"
                        checked={patientType === 'New'}
                        onChange={() => setPatientType('New')}
                      />
                      <span>{language === 'hi' ? 'नया रोगी (New)' : 'New Patient'}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="patientType"
                        checked={patientType === 'Existing'}
                        onChange={() => setPatientType('Existing')}
                      />
                      <span>{language === 'hi' ? 'पुराना रोगी (Existing)' : 'Existing Patient'}</span>
                    </label>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-control bg-[#FF6D00] hover:bg-orange-600 text-white font-semibold text-sm shadow transition cursor-pointer"
                  >
                    {language === 'hi' ? 'बुकिंग अनुरोध भेजें' : 'Submit Booking Request'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
