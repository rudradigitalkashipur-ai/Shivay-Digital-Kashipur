import type { Language } from '../context/PreferencesContext';

export type ServicePillarCategory =
  | 'All'
  | 'Social & Content'
  | 'Web & SEO'
  | 'WhatsApp & Google'
  | 'Automation & ChatBot';

export interface AgencyService {
  id: string;
  index: string;
  pillar: Exclude<ServicePillarCategory, 'All'>;
  title: string;
  tagline: string;
  summary: string;
  problemSolved: string;
  idealFor: string;
  deliverables: string[];
  outcomes: string[];
  relatedProjectId: string;
  featured?: boolean;
}

export type PortfolioCategory =
  | 'Web & E-Commerce'
  | 'Brand & Content'
  | 'Video & Reels'
  | 'WhatsApp & Google Business'
  | 'Automation & ChatBot';

export interface PortfolioProject {
  id: string;
  category: PortfolioCategory;
  client: string;
  industry: string;
  title: string;
  metricValue: string;
  metricLabel: string;
  timeframe: string;
  image: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  recommendedServiceId: string;
  demoUrl?: string;
  demoHtml?: string;
  isCustomDemo?: boolean;
}

export type GalleryCategory =
  | 'All'
  | 'Studio & Team'
  | 'Brand & Emblem'
  | 'Web & Production'
  | 'Agency Blueprints';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  location: string;
  caption: string;
  src: string;
  alt: string;
  linkedPage:
    | { page: 'about' }
    | { page: 'services'; serviceId?: string }
    | { page: 'project'; projectId: string };
  linkedLabel: string;
}

export interface ClientTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
  serviceArea?: string;
  location?: string;
  relatedProjectId?: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  author: string;
  publishedLabel: string;
  readTime: string;
  topic: 'Lead Generation' | 'Growth Strategy' | 'Social & Search' | 'Automation & ChatBot';
  excerpt: string;
  coverImage?: string;
  coverAlt?: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export interface LegalDocument {
  id: 'privacy' | 'terms' | 'cookies' | 'accessibility';
  title: string;
  updated: string;
  body: string[];
}

export interface KnowledgeBaseContent {
  kicker: string;
  heading: string;
  whatThisPageIs: string;
  problemsSolved: {
    problem: string;
    solution: string;
  }[];
  relatedArticleIds: string[];
}

export interface FreeAuditGuide {
  title: string;
  subtitle: string;
  intro: string;
  auditPillars: {
    index: string;
    title: string;
    whatWeCheck: string;
    clientBenefit: string;
  }[];
  deliverablesIncluded: string[];
}

export const AGENCY_ASSETS = {
  growthLogo:
    '/assets/aistudio/Screenshot_2026-12-06-11-17-53-714_com.google.android.googlequicksearchbox-edit_d753d6ad.jpg',
  heroStudio: '/assets/aistudio/hero_agency_studio_1796369322188_b56ce199.jpg',
  portfolioEcommerce: '/assets/aistudio/portfolio_ecommerce_web_1796369321575_ec86ce9f.jpg',
  portfolioBrand: '/assets/aistudio/portfolio_brand_content_1796369323641_619e0943.jpg',
  portfolioVideo: '/assets/aistudio/portfolio_video_reels_1796369323470_55486540.jpg',
  teamStrategy: '/assets/aistudio/gallery_team_strategy_1796369324954_0486f2b7.jpg',
  blueprintPage1: '/assets/aistudio/IMG_20261204_083454_73178877.jpg',
  blueprintPage2: '/assets/aistudio/IMG_20261204_083520_a75b3385.jpg',
  blueprintPage3: '/assets/aistudio/IMG_20261204_083535_1ebc01fc.jpg',
  blueprintPage4: '/assets/aistudio/IMG_20261204_083547_4ca8a1d2.jpg',
};

export const AGENCY_CONTACT = {
  brand: 'SHIVAY',
  fullName: 'Shivay Growth Studio',
  studioBrand: 'Shivay Growth Studio · Daily Solutions Agency',
  contactPerson: 'Anuj Vishnoi',
  careOf: 'c/o Yash Cloth House',
  slogan: 'Digital Growth, Automated for Success',
  tagline: 'Innovative Growth Strategies',
  regionalOrigin: 'Kashipur, Uttarakhand 244713, India',
  email: 'hello@shivayagency.com',
  phone: '+91 92596 38078',
  phoneHref: 'tel:+919259638078',
  whatsappNumber: '919259638078',
  whatsappBusinessDisplay: '+91 92596 38078',
  whatsappSecondaryNumber: '917302451931',
  whatsappSecondaryDisplay: '+91 73024 51931',
  secondaryPhoneHref: 'tel:+917302451931',
  addressLine1: 'Anuj Vishnoi, c/o Yash Cloth House',
  addressLine2: 'Kashipur, Uttarakhand 244713, India',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Yash+Cloth+House+Kashipur+Uttarakhand+244713+India',
};

export function buildWhatsAppUrl(
  prefilledText: string,
  number: string = AGENCY_CONTACT.whatsappNumber
): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(prefilledText)}`;
}

export function getServices(lang: Language): AgencyService[] {
  if (lang === 'hi') {
    return [
      {
        id: 'social-media-management',
        index: '01',
        pillar: 'Social & Content',
        title: 'सोशल मीडिया मैनेजमेंट',
        tagline: 'पूरी कंटेंट कैलेंडर और रील्स सिस्टम',
        summary:
          'सोशल मीडिया पोस्ट, कैरोसेल, रील्स, शॉर्ट-फॉर्म वीडियो व विज्ञापन, स्क्रिप्ट, थंबनेल और मासिक प्रदर्शन रिपोर्ट ताकि हर पोस्ट ग्राहक पूछताछ में बदले।',
        problemSolved:
          'अनियमित पोस्टिंग, कम रीच और बिना स्क्रिप्ट के वीडियो से होने वाले समय व लीड के नुकसान को दूर करता है।',
        idealFor: 'लोकल व्यवसाय, D2C ब्रांड और B2B कंपनियाँ जो लगातार ऑनलाइन पहचान और लीड्स चाहती हैं।',
        deliverables: [
          'सोशल मीडिया पोस्ट, कैरोसेल, पोस्टर और बैनर डिजाइन',
          'रील्स, शॉर्ट-फॉर्म वीडियो, एड क्रिएटिव और वायरल हुक्स',
          'स्क्रिप्ट लेखन, कैप्शन, थंबनेल और मासिक कंटेंट कैलेंडर',
          'बेसिक कंटेंट परफॉर्मेंस रिपोर्ट और एंगेजमेंट ट्रैकिंग',
        ],
        outcomes: [
          'हर हफ्ते नियमित, उच्च-गुणवत्ता वाली रील्स और पोस्ट्स का प्रकाशन',
          'ग्राहक के सवालों से जुड़े कंटेंट से सीधे DM और WhatsApp लीड्स',
          'मासिक डेटा रिपोर्ट के आधार पर स्पष्ट ग्रोथ निर्णय',
        ],
        relatedProjectId: 'studio-video-reels',
        featured: true,
      },
      {
        id: 'content-creation',
        index: '02',
        pillar: 'Social & Content',
        title: 'कंटेंट क्रिएशन स्टूडियो',
        tagline: 'लोगो, ब्रोशर, UGC वीडियो व AI अवतार',
        summary:
          'ब्लॉग, आर्टिकल, लोगो, ब्रोशर, टेम्पलेट डिजाइन, UGC वीडियो व एड्स, ई-बुक, बिज़नेस कंटेंट राइटिंग, PDF, सर्टिफिकेट, AI अवतार और ऑनलाइन कोर्स क्रिएशन।',
        problemSolved:
          'कमजोर ब्रांड प्रेजेंटेशन, बिखरे हुए डिजाइन और अधूरी मार्केटिंग सामग्री की समस्या को हल करता है।',
        idealFor: 'एजुकेटर्स, कोच, स्टार्टअप्स और व्यवसाय जिन्हें प्रोफेशनल ब्रांड एसेट्स चाहिए।',
        deliverables: [
          'ब्लॉग, आर्टिकल और बिज़नेस कंटेंट राइटिंग',
          'लोगो, ब्रोशर, ग्राफिक व टेम्पलेट डिजाइन, PDF व सर्टिफिकेट',
          'UGC वीडियो व विज्ञापन, AI अवतार और ई-बुक क्रिएशन',
          'ऑनलाइन कोर्स क्रिएशन और मासिक एनालिटिक्स रिपोर्ट्स',
        ],
        outcomes: [
          'वेबसाइट, सोशल मीडिया और सेल्स डेक में एकसमान प्रीमियम ब्रांड पहचान',
          'डिजिटल प्रोडक्ट्स, कोर्स और लीड मैग्नेट से तेज़ ग्राहक भरोसा',
        ],
        relatedProjectId: 'aurora-brand-content',
      },
      {
        id: 'whatsapp-business-setup',
        index: '03',
        pillar: 'WhatsApp & Google',
        title: 'WhatsApp बिज़नेस सेटअप',
        tagline: 'आधिकारिक कैटलॉग व त्वरित उत्तर प्रणाली',
        summary:
          'प्रोफेशनल WhatsApp Business अकाउंट, प्रोडक्ट व सर्विस कैटलॉग, ग्रीटिंग मैसेज, क्विक रिप्लाई और ग्राहक पूछताछ लेबलिंग का पूरा सेटअप।',
        problemSolved:
          'WhatsApp पर बिखरी चैट, देर से मिलने वाले जवाब और छूटने वाले कस्टमर ऑर्डर को व्यवस्थित करता है।',
        idealFor: 'रिटेल दुकानें, क्लीनिक, रियल एस्टेट, कोचिंग और सर्विस व्यवसायों के लिए अनिवार्य।',
        deliverables: [
          'सत्यापित प्रोफाइल, बिज़नेस डिस्क्रिप्शन और लिंक कनेक्टिविटी',
          'फोटो व कीमत सहित प्रोडक्ट और सर्विस कैटलॉग सेटअप',
          'ऑटो-ग्रीटिंग, अवे मैसेज और 1-टैप क्विक रिप्लाई टेम्पलेट',
          'ग्राहक लीड लेबलिंग और सीधा WhatsApp कैटलॉग लिंक',
        ],
        outcomes: [
          'ग्राहक 30 सेकंड के भीतर आपकी सेवाएं और कीमतें WhatsApp पर देख सकते हैं',
          '24 घंटे तेज़ और प्रोफेशनल प्रारंभिक प्रतिक्रिया',
        ],
        relatedProjectId: 'uttarakhand-local-commerce',
      },
      {
        id: 'google-business-account',
        index: '04',
        pillar: 'WhatsApp & Google',
        title: 'Google बिज़नेस अकाउंट (GBP)',
        tagline: 'लोकल मैप सर्च में शीर्ष दृश्यता',
        summary:
          'Google Maps व Search पर आपके बिज़नेस का पूरा सेटअप, कैटेगरी ऑप्टिमाइजेशन, सर्विस लिस्टिंग, फोटो अपलोड और कस्टमर रिव्यू स्ट्रेटेजी।',
        problemSolved:
          'गूगल मैप्स और लोकल सर्च में बिज़नेस न दिखने के कारण ग्राहकों का प्रतिस्पर्धियों के पास जाना रोकता है।',
        idealFor: 'सभी लोकल व्यवसाय, ऑफिस, शोरूम और क्षेत्रीय सेवा प्रदाता।',
        deliverables: [
          'Google Business Profile क्रिएशन, वेरिफिकेशन और कैटेगरी मैपिंग',
          'लोकल कीवर्ड आधारित बिज़नेस विवरण व सर्विस लिस्टिंग',
          'प्रोफेशनल फोटो/बैनर अपलोड व साप्ताहिक अपडेट पब्लिशिंग',
          'कॉल व डायरेक्शन बढ़ाने वाली रिव्यू प्रबंधन प्रणाली',
        ],
        outcomes: [
          '“Near me” खोजने वाले लोकल ग्राहकों से सीधी फोन कॉल और विजिट',
          'गूगल सर्च में भरोसेमंद रेटिंग और स्पष्ट बिज़नेस जानकारी',
        ],
        relatedProjectId: 'uttarakhand-local-commerce',
      },
      {
        id: 'seo-basic-lead-gen',
        index: '05',
        pillar: 'Web & SEO',
        title: 'SEO बेसिक: ऑन-पेज लीड जनरेशन',
        tagline: 'सर्च से सीधे ग्राहक लीड प्राप्त करें',
        summary:
          'ऑन-पेज SEO, सही कीवर्ड मैपिंग, मेटा टाइटल-डिस्क्रिप्शन और कस्टमर लीड-जनरेशन लैंडिंग स्ट्रक्चर ताकि सर्च ट्रैफिक वास्तविक ग्राहकों में बदले।',
        problemSolved:
          'बिना ऑन-पेज ऑप्टिमाइजेशन वाली वेबसाइटों पर Google ट्रैफिक और पूछताछ की कमी को दूर करता है।',
        idealFor: 'बिज़नेस वेबसाइट्स और लोकल सेवा ब्रांड्स जो बिना विज्ञापन खर्च के लीड चाहते हैं।',
        deliverables: [
          'कीवर्ड रिसर्च और खरीदार की सर्च-इंटेंट के अनुसार पेज स्ट्रक्चर',
          'मेटा टाइटल, हेडिंग (H1-H3), ALT टैग और URL ऑप्टिमाइजेशन',
          'कन्वर्ज़न केंद्रित ऑन-पेज कॉल-टू-एक्शन और WhatsApp इंटीग्रेशन',
          'गूगल सर्च इंडेक्सिंग, साइटमैप व लोकल स्कीमा सेटअप',
        ],
        outcomes: [
          'प्रमुख सेवा कीवर्ड्स पर ऑर्गेनिक Google रैंकिंग में सुधार',
          'वेबसाइट विज़िटर्स से अधिक फॉर्म सबमिशन और सीधी पूछताछ',
        ],
        relatedProjectId: 'auris-ecommerce-web',
      },
      {
        id: 'web-agency-services',
        index: '06',
        pillar: 'Web & SEO',
        title: 'वेब एजेंसी सर्विसेज',
        tagline: 'बिज़नेस व ई-कॉमर्स वेबसाइट, वेब ऐप्स और AI लीड कैप्चर',
        summary:
          'संपूर्ण वेब समाधान: बिज़नेस और ई-कॉमर्स वेबसाइट, वेब ऐप्स व सेल्फ-केयर ऐप्स, AI लीड कैप्चर, पावर्ड सर्च व रिकमेंडेशन, मेंटेनेंस और ऑन-पेज SEO।',
        problemSolved:
          'धीमी, मोबाइल पर खराब दिखने वाली और बिना लीड-कैप्चर वाली पुरानी वेबसाइटों की जगह आधुनिक वेब-ऐप समाधान देता है।',
        idealFor: 'बढ़ते ब्रांड्स, ई-कॉमर्स स्टोर और कंपनियाँ जिन्हें हाई-कन्वर्टिंग डिजिटल प्लेटफॉर्म चाहिए।',
        deliverables: [
          '01. बिज़नेस और ई-कॉमर्स वेबसाइट्स (मोबाइल-फर्स्ट वेब ऐप डिजाइन)',
          '02. AI लीड कैप्चर और स्मार्ट इंक्वायरी फ़नल',
          '03. पावर्ड सर्च और स्मार्ट प्रोडक्ट रिकमेंडेशन',
          '04. वेब ऐप्स और सेल्फ-केयर ऐप्स डेवलपमेंट',
          '05. वेबसाइट मेंटेनेंस और स्पीड ऑप्टिमाइजेशन',
          '06. SEO बेसिक: ऑन-पेज कस्टमर लीड जनरेशन',
        ],
        outcomes: [
          'मोबाइल व डेस्कटॉप दोनों पर तेज़ लोडिंग और आसान नेविगेशन',
          'स्मार्ट सर्च और लीड कैप्चर से अधिक ऑर्डर और क्लाइंट प्रपोजल',
        ],
        relatedProjectId: 'auris-ecommerce-web',
        featured: true,
      },
      {
        id: 'automation-workflows',
        index: '07',
        pillar: 'Automation & ChatBot',
        title: 'बिज़नेस ऑटोमेशन सिस्टम्स',
        tagline: 'मैसेजिंग, WhatsApp सपोर्ट, ईमेल फॉलो-अप और रिपोर्टिंग',
        summary:
          'कस्टमर मैसेज व पूछताछ, WhatsApp व कस्टमर सपोर्ट, लीड कैप्चर व क्वालिफिकेशन, ऑटोमेटेड ईमेल फॉलो-अप, डेटा रिपोर्टिंग और संपूर्ण बिज़नेस वर्कफ़्लो।',
        problemSolved:
          'मैन्युअल कॉपी-पेस्ट, धीमे फॉलो-अप और टीम के रोज़ाना बर्बाद होने वाले घंटों को समाप्त करता है।',
        idealFor: 'हाई-लीड बिज़नेस और लॉजिस्टिक्स/सर्विस टीमें जो हर लीड को तुरंत ट्रैक करना चाहती हैं।',
        deliverables: [
          'कस्टमर मैसेजिंग व पूछताछ ऑटोमेशन',
          'WhatsApp और कस्टमर सपोर्ट टिकट/रूटिंग वर्कफ़्लो',
          'लीड कैप्चर, क्वालिफिकेशन और CRM शीट सिंक',
          'ऑटोमेटेड ईमेल व फॉलो-अप, डेटा रिपोर्टिंग और बिज़नेस वर्कफ़्लो',
        ],
        outcomes: [
          'हर सप्ताह 40+ घंटे तक के मैन्युअल फॉलो-अप कार्य की बचत',
          'कोई भी ग्राहक पूछताछ बिना जवाब के नहीं छूटती',
        ],
        relatedProjectId: 'global-logistics-automation',
      },
      {
        id: 'personal-chatbot-messaging',
        index: '08',
        pillar: 'Automation & ChatBot',
        title: 'पर्सनल ChatBot और मैसेजिंग',
        tagline: 'Daily Enquiry, FAQ और Agent ChatBots',
        summary:
          'आपके बिज़नेस के अनुसार कस्टम चैटबॉट: डेली इंक्वायरी चैटबॉट, FAQ चैटबॉट, ऑटोमेशन चैटबॉट, ऑटोमेशन एजेंट चैटबॉट और डेडिकेटेड एजेंट चैटबॉट।',
        problemSolved:
          'ऑफिस समय के बाद या व्यस्त समय में आने वाले ग्राहकों के सवालों का तुरंत उत्तर न मिल पाने की समस्या दूर करता है।',
        idealFor: 'वेबसाइट्स, Instagram DM और WhatsApp पर 24×7 ग्राहक सहायता और बुकिंग/लीड लेने वाले ब्रांड्स।',
        deliverables: [
          'Daily Enquiry ChatBot (दैनिक पूछताछ और लीड संग्रहण)',
          'FAQ ChatBot (कीमत, सेवा और अक्सर पूछे जाने वाले सवालों का तुरंत हल)',
          'Automation ChatBot (फॉर्म, कैटलॉग और लिंक ऑटो-शेयरिंग)',
          'Automation Agent ChatBot व Custom Agent ChatBot वर्कफ़्लो',
        ],
        outcomes: [
          '24/7 लाइव डिजिटल असिस्टेंट जो ग्राहकों को सही जानकारी और प्रस्ताव तक ले जाता है',
          'क्वालिफाइड लीड्स का डेटा सीधे टीम या WhatsApp पर प्राप्त होना',
        ],
        relatedProjectId: 'global-logistics-automation',
      },
    ];
  }

  return [
    {
      id: 'social-media-management',
      index: '01',
      pillar: 'Social & Content',
      title: 'Social Media Management',
      tagline: 'End-to-End Content Calendar, Reels & Performance Reporting',
      summary:
        'Social media posts & carousels, Reels, short-form videos & ads, posters, scripts, captions, thumbnails & banners, monthly content calendars, viral hooks, and basic content performance reports.',
      problemSolved:
        'Eliminates inconsistent posting, low short-form reach, and ad-hoc video production that fails to drive real client inquiries.',
      idealFor:
        'Founders, retail brands, and B2B teams seeking disciplined weekly authority and measurable inbound DM/WhatsApp leads.',
      deliverables: [
        'Social Media Posts, Carousels, Posters & Banners',
        'Reels, Short-Form Video & Ad Creatives',
        'Scripts, Captions, Viral Hooks & Thumbnails',
        'Monthly Content Calendar & Basic Performance Reports',
      ],
      outcomes: [
        'Consistent multi-format publishing built around active customer objections',
        'Clear attribution from short-form hooks to qualified consultation inquiries',
      ],
      relatedProjectId: 'studio-video-reels',
      featured: true,
    },
    {
      id: 'content-creation',
      index: '02',
      pillar: 'Social & Content',
      title: 'Content Creation',
      tagline: 'Blogs, Brand Identity, UGC Ads, AI Avatars & Digital Products',
      summary:
        'Full creative production including blogs, articles, logos, brochures, template design, UGC videos & ads, e-books, business content writing, PDFs, certificates, AI avatars, graphic design, monthly reports, and online course creation.',
      problemSolved:
        'Replaces fragmented visuals and weak sales collateral with trust-building brand assets across print, web, and social.',
      idealFor:
        'Growing businesses, educators, and corporate teams building authority content and digital product funnels.',
      deliverables: [
        'Blogs, Articles & Business Content Writing',
        'Logo, Brochure, Graphic & Template Design',
        'UGC Videos & Ads, AI Avatars, E-Books, PDFs & Certificates',
        'Online Course Creation & Monthly Executive Reports',
      ],
      outcomes: [
        'Unified visual language from brand logo and brochure to digital product PDFs',
        'Ready-to-run UGC video variations and high-trust editorial guides',
      ],
      relatedProjectId: 'aurora-brand-content',
    },
    {
      id: 'whatsapp-business-setup',
      index: '03',
      pillar: 'WhatsApp & Google',
      title: 'WhatsApp Business Setup',
      tagline: 'Official Profile, Service Catalog & Instant Inquiry Routing',
      summary:
        'Complete WhatsApp Business profile setup with verified branding, structured product/service catalog, greeting messages, quick replies, and customer enquiry labels.',
      problemSolved:
        'Stops missed customer inquiries and messy manual price explanations by turning WhatsApp into an organized storefront.',
      idealFor:
        'Local businesses, service agencies, clinics, and stores closing sales directly on WhatsApp.',
      deliverables: [
        'Official Business Profile, Timing & Website Link Integration',
        'Structured Product & Service Catalog with Pricing',
        'Automated Greeting, Away Messages & Quick Replies',
        'Lead Stage Labels & Direct Click-to-Chat Links',
      ],
      outcomes: [
        'Prospects browse your services and pricing inside WhatsApp in seconds',
        'Faster first-response speed without losing hot leads',
      ],
      relatedProjectId: 'uttarakhand-local-commerce',
    },
    {
      id: 'google-business-account',
      index: '04',
      pillar: 'WhatsApp & Google',
      title: 'Google Business Account (GBP)',
      tagline: 'Local Search & Google Maps Customer Discovery',
      summary:
        'Complete setup and local SEO optimization of your Google Business Account including categories, services, geotagged media, posts, and review growth workflows.',
      problemSolved:
        'Fixes invisible or incomplete local listings so nearby buyers searching on Google Maps call your business first.',
      idealFor:
        'Local retail, clinics, hospitality, agencies, and regional service providers.',
      deliverables: [
        'Google Business Profile Setup & Verification Support',
        'Primary/Secondary Category & Local Keyword Optimization',
        'Service Catalog, Cover Media & Weekly Offer Updates',
        'Customer Review Collection & Response Framework',
      ],
      outcomes: [
        'Higher local map pack visibility for commercial "near me" searches',
        'Direct phone calls, direction clicks, and website referrals from Maps',
      ],
      relatedProjectId: 'uttarakhand-local-commerce',
    },
    {
      id: 'seo-basic-lead-gen',
      index: '05',
      pillar: 'Web & SEO',
      title: 'SEO Basic: On-Page Lead Generation',
      tagline: 'Search-Intent Pages Engineered for Organic Inquiries',
      summary:
        'Technical and on-page SEO fundamentals—keyword intent mapping, clean meta tags, structured headings, fast load speed, and lead-capture CTAs tailored to generate organic client inquiries.',
      problemSolved:
        'Transforms passive brochure websites that receive zero search traffic into discoverable lead-generation assets.',
      idealFor:
        'Businesses wanting consistent organic search leads without relying 100% on paid ads.',
      deliverables: [
        'High-Intent Service & Local Keyword Mapping',
        'On-Page Meta Titles, Descriptions, Headings & Alt Attributes',
        'Conversion-Focused Lead Capture Placement on Every Page',
        'Indexing Check, Sitemap & Structured Schema Markup',
      ],
      outcomes: [
        'Sustained organic impressions across commercial search queries',
        'Higher visitor-to-inquiry conversion from search landing pages',
      ],
      relatedProjectId: 'auris-ecommerce-web',
    },
    {
      id: 'web-agency-services',
      index: '06',
      pillar: 'Web & SEO',
      title: 'Web Agency Services',
      tagline: 'Business Websites, E-Commerce, Web Apps & AI Lead Capture',
      summary:
        'Complete web engineering: Business & E-Commerce websites, Web Apps & Self-Care Apps, AI Lead Capture, Powered Search & Recommendations, Website Maintenance & Optimization, and On-Page SEO.',
      problemSolved:
        'Replaces slow, outdated templates that break on Android phones with fast, mobile-friendly web apps designed for client proposals.',
      idealFor:
        'Founders and growing companies needing reliable websites, digital catalogs, or self-care portals.',
      deliverables: [
        '01. Business & E-Commerce Websites (Mobile-Friendly Design)',
        '02. AI Lead Capture & Smart Inquiry Forms',
        '03. Powered Search & Product Recommendations',
        '04. Custom Web Apps & Self-Care Apps',
        '05. Website Maintenance & Performance Optimization',
        '06. SEO Basic: On-Page Customer Lead Generation',
      ],
      outcomes: [
        'Zero-friction Android & desktop browsing across every service and portfolio page',
        'Static-host ready architecture deployable cleanly on Netlify or GitHub Pages',
      ],
      relatedProjectId: 'auris-ecommerce-web',
      featured: true,
    },
    {
      id: 'automation-workflows',
      index: '07',
      pillar: 'Automation & ChatBot',
      title: 'Automation',
      tagline: 'Messaging, WhatsApp Support, Lead Qualification & Workflows',
      summary:
        'End-to-end automation for customer messaging & enquiries, WhatsApp & customer support, lead capture & qualification, email & follow-ups, data & reporting, and connected business workflows.',
      problemSolved:
        'Eliminates manual spreadsheet updates, forgotten follow-up emails, and slow human response delays.',
      idealFor:
        'Teams handling high daily inquiry volume across web forms, WhatsApp, and email.',
      deliverables: [
        'Customer Messaging & Enquiry Handling Automation',
        'WhatsApp & Multi-Channel Customer Support Routing',
        'Lead Capture, Qualification & CRM Webhook Sync',
        'Email Follow-Ups, Data Reporting & Business Workflows',
      ],
      outcomes: [
        '40+ hours of repetitive weekly manual triage saved',
        'Every prospect receives instant acknowledgement and structured next steps',
      ],
      relatedProjectId: 'global-logistics-automation',
    },
    {
      id: 'personal-chatbot-messaging',
      index: '08',
      pillar: 'Automation & ChatBot',
      title: 'Personal ChatBot & Messaging',
      tagline: 'Daily Enquiry, FAQ, Automation & Custom Agent ChatBots',
      summary:
        'Specialized conversational bots engineered for your workflows: Daily Enquiry ChatBot, FAQ ChatBot, Automation ChatBot, Automation Agent ChatBot, and Custom Agent ChatBot.',
      problemSolved:
        'Ensures after-hours and peak-hour prospects get accurate service answers and qualify themselves immediately.',
      idealFor:
        'Businesses wanting 24/7 conversational reception across web chat, Instagram DMs, and WhatsApp.',
      deliverables: [
        'Daily Enquiry ChatBot (Instant Intake & Qualification)',
        'FAQ ChatBot (Grounded in Your Pricing & Service Scope)',
        'Automation ChatBot (Catalog, Link & Form Dispatch)',
        'Automation Agent ChatBot & Custom Agent ChatBot Flows',
      ],
      outcomes: [
        '24/7 immediate response to prospective customer questions',
        'Clean qualified lead briefs handed directly to your sales team',
      ],
      relatedProjectId: 'global-logistics-automation',
    },
  ];
}

export function getKeyMetrics(lang: Language) {
  if (lang === 'hi') {
    return [
      { value: '+184%', label: 'ऑर्गेनिक चेकआउट रेवेन्यू', detail: 'Auris वेब व SEO रोलआउट' },
      { value: '+165%', label: 'क्वालिफाइड इनबाउंड लीड्स', detail: 'Aurora ब्रांड व सोशल सिस्टम' },
      { value: '42 hrs', label: 'साप्ताहिक मैन्युअल कार्य की बचत', detail: 'ऑटोमेशन व ChatBot वर्कफ़्लो' },
      { value: '8+', label: 'पूर्ण डिजिटल सेवा स्तंभ', detail: 'सोशल, वेब, WhatsApp, AI बॉट्स' },
    ];
  }
  return [
    { value: '+184%', label: 'Organic checkout revenue', detail: 'Auris Web & SEO rollout' },
    { value: '+165%', label: 'Qualified inbound pipeline', detail: 'Aurora Brand & Social system' },
    { value: '42 hrs', label: 'Weekly manual triage saved', detail: 'Automation & ChatBot flows' },
    { value: '8', label: 'Core agency service pillars', detail: 'Social, Content, Web, AI Bots' },
  ];
}

export function getPortfolioProjects(lang: Language): PortfolioProject[] {
  if (lang === 'hi') {
    return [
      {
        id: 'auris-ecommerce-web',
        category: 'Web & E-Commerce',
        client: 'Auris Living',
        industry: 'डायरेक्ट-टू-कंज्यूमर होम ब्रांड',
        title: 'बिज़नेस और ई-कॉमर्स वेबसाइट, पावर्ड सर्च व ऑन-पेज SEO',
        metricValue: '+184%',
        metricLabel: 'ऑर्गेनिक चेकआउट रेवेन्यू',
        timeframe: 'लॉन्च के 16 सप्ताह में',
        image: AGENCY_ASSETS.portfolioEcommerce,
        imageAlt: 'Auris Living रिस्पॉन्सिव ई-कॉमर्स स्टोर लैपटॉप और मोबाइल स्क्रीन पर',
        summary:
          'मोबाइल और डेस्कटॉप दोनों के लिए तेज़ ई-कॉमर्स आर्किटेक्चर, पावर्ड प्रोडक्ट सर्च व रिकमेंडेशन और ऑन-पेज कस्टमर लीड-जनरेशन SEO सिस्टम।',
        challenge:
          'मोबाइल ग्राहकों को धीमी वेबसाइट लोडिंग और बिखरी कैटेगरी के कारण प्रोडक्ट खोजने में कठिनाई होती थी जिससे बिक्री रुक जाती थी।',
        solution:
          'मोबाइल-फर्स्ट वेब आर्किटेक्चर, पावर्ड सर्च रिकमेंडेशन और 140+ प्रोडक्ट्स पर ऑन-पेज SEO स्कीमा व तेज़ लीड कैप्चर लागू किया गया।',
        deliverables: [
          'रिस्पॉन्सिव बिज़नेस व ई-कॉमर्स स्टोरफ्रंट',
          'पावर्ड सर्च और स्मार्ट प्रोडक्ट रिकमेंडेशन',
          'SEO बेसिक ऑन-पेज ऑप्टिमाइजेशन व मेंटेनेंस',
        ],
        recommendedServiceId: 'web-agency-services',
      },
      {
        id: 'aurora-brand-content',
        category: 'Brand & Content',
        client: 'Aurora Sustainability',
        industry: 'क्लीन टेक और कंसल्टिंग',
        title: 'लोगो, ब्रांड गाइडलाइंस, ब्रोशर, ई-बुक व कंटेंट सिस्टम',
        metricValue: '+165%',
        metricLabel: 'क्वालिफाइड इनबाउंड लीड्स',
        timeframe: 'पहले 90 दिनों में',
        image: AGENCY_ASSETS.portfolioBrand,
        imageAlt: 'Aurora ब्रांड गाइडलाइंस बुक, लोगो, टाइपोग्राफी और टेम्पलेट डिज़ाइन',
        summary:
          'पूर्ण कंटेंट क्रिएशन पैकेज: लोगो, ब्रोशर, ब्रांड टेम्पलेट्स, ब्लॉग्स, आर्टिकल्स, PDF गाइड और बिज़नेस कंटेंट राइटिंग।',
        challenge:
          'कमजोर सेल्स ब्रोशर और एकरूपता न होने के कारण B2B ग्राहकों का भरोसा और प्रपोजल कन्वर्ज़न कम था।',
        solution:
          'प्रोफेशनल लोगो सिस्टम, ब्रोशर, लीड-जनरेशन ब्लॉग्स व ई-बुक और मासिक सोशल मीडिया कंटेंट कैलेंडर तैयार किया गया।',
        deliverables: [
          'लोगो, ब्रोशर, PDF और ग्राफिक टेम्पलेट डिजाइन',
          'ब्लॉग, आर्टिकल्स और बिज़नेस कंटेंट राइटिंग',
          'मासिक कंटेंट कैलेंडर और ब्रांड रिपोर्ट्स',
        ],
        recommendedServiceId: 'content-creation',
      },
      {
        id: 'studio-video-reels',
        category: 'Video & Reels',
        client: 'Creative Edge & Partners',
        industry: 'मल्टी-चैनल क्रिएटर व ब्रांड कैंपेन',
        title: 'रील्स, शॉर्ट-फॉर्म वीडियो, वायरल हुक्स व UGC एड फ़नल',
        metricValue: '3.4x',
        metricLabel: 'ऑर्गेनिक व वीडियो पूछताछ',
        timeframe: '8 सप्ताह में',
        image: AGENCY_ASSETS.portfolioVideo,
        imageAlt: 'स्टूडियो कैमरा, लाइटिंग, वर्टिकल स्मार्टफोन गिम्बल और स्क्रिप्ट नोटबुक',
        summary:
          'स्टूडियो-ग्रेड रील्स, शॉर्ट-फॉर्म वीडियो व UGC विज्ञापन, स्क्रिप्टिंग, थंबनेल और कमेंट-टू-DM लीड कैप्चर प्रणाली।',
        challenge:
          'सामान्य पोस्ट से रीच रुक गई थी और वीडियो पर स्पष्ट हुक व कॉल-टू-एक्शन न होने से लीड नहीं बन रही थीं।',
        solution:
          'वायरल हुक्स, स्क्रिप्टेड शॉर्ट-फॉर्म रील्स, आकर्षक थंबनेल और सीधे WhatsApp/DM इंक्वायरी फ़नल का निर्माण किया।',
        deliverables: [
          'रील्स व शॉर्ट-फॉर्म वीडियो स्क्रिप्टिंग और उत्पादन',
          'पोस्टर, बैनर, थंबनेल और वायरल हुक्स',
          'UGC वीडियो विज्ञापन और मासिक परफॉर्मेंस रिपोर्ट',
        ],
        recommendedServiceId: 'social-media-management',
      },
      {
        id: 'uttarakhand-local-commerce',
        category: 'WhatsApp & Google Business',
        client: 'Kumaon Growth Retail',
        industry: 'लोकल कमर्शियल व सर्विस नेटवर्क',
        title: 'Google बिज़नेस अकाउंट रैंकिंग और WhatsApp कैटलॉग सिस्टम',
        metricValue: '+210%',
        metricLabel: 'लोकल मैप कॉल और WhatsApp ऑर्डर',
        timeframe: '6 सप्ताह में',
        image: AGENCY_ASSETS.teamStrategy,
        imageAlt: 'Shivay डिजिटल काशीपुर रणनीतिकार टैबलेट पर लोकल ग्रोथ एनालिटिक्स की समीक्षा करते हुए',
        summary:
          'Google Business Profile (GBP) ऑप्टिमाइजेशन, लोकल कीवर्ड रैंकिंग और पूर्ण WhatsApp Business कैटलॉग व त्वरित उत्तर प्रणाली।',
        challenge:
          'नजदीकी ग्राहक Google Maps पर बिज़नेस नहीं ढूंढ पाते थे और WhatsApp पर सेवाएं पूछने पर देर से जवाब मिलता था।',
        solution:
          'Google बिज़नेस अकाउंट का पूर्ण ऑप्टिमाइजेशन और प्रोडक्ट कैटलॉग व ग्रीटिंग रिप्लाई सहित WhatsApp Business सेटअप लागू किया गया।',
        deliverables: [
          'Google Business Account वेरिफिकेशन व लोकल SEO',
          'WhatsApp Business प्रोडक्ट व सर्विस कैटलॉग',
          'क्विक रिप्लाई, ग्रीटिंग मैसेज और लीड लेबलिंग',
        ],
        recommendedServiceId: 'whatsapp-business-setup',
      },
      {
        id: 'global-logistics-automation',
        category: 'Automation & ChatBot',
        client: 'Global Logistics Desk',
        industry: 'B2B डिस्ट्रीब्यूशन और ऑपरेशंस',
        title: 'Daily Enquiry ChatBot, FAQ एजेंट व ईमेल फॉलो-अप ऑटोमेशन',
        metricValue: '42 hrs/wk',
        metricLabel: 'मैन्युअल फॉलो-अप समय की बचत',
        timeframe: '4 सप्ताह में',
        image: AGENCY_ASSETS.heroStudio,
        imageAlt: 'Shivay डिजिटल एजेंसी टीम ऑटोमेशन और सोशल स्ट्रैटेजी वर्कफ़्लो तैयार करते हुए',
        summary:
          'Daily Enquiry ChatBot, FAQ ChatBot, कस्टमर WhatsApp सपोर्ट और ऑटोमेटेड ईमेल फॉलो-अप तथा डेटा रिपोर्टिंग वर्कफ़्लो।',
        challenge:
          'टीम को हर दिन सैकड़ों दोहराए जाने वाले सवालों का जवाब देने और लीड डेटा शीट में दर्ज करने में घंटे लगते थे।',
        solution:
          '24/7 FAQ और Daily Enquiry Agent ChatBot के साथ ऑटोमेटेड ईमेल फॉलो-अप और डेटा रिपोर्टिंग पाइपलाइन स्थापित की।',
        deliverables: [
          'Daily Enquiry & FAQ Agent ChatBot',
          'WhatsApp व कस्टमर सपोर्ट ऑटोमेशन',
          'लीड क्वालिफिकेशन, ईमेल फॉलो-अप और डेटा रिपोर्टिंग',
        ],
        recommendedServiceId: 'personal-chatbot-messaging',
      },
      {
        id: 'shivay-digital-widget-demo',
        category: 'Automation & ChatBot',
        client: 'Shivay Growth Studio (लाइव डेमो)',
        industry: 'AI ChatBot और वेबसाइट विजेट',
        title: 'My Business Website — Shivay Digital फ्लोटिंग AI Chat Widget डेमो',
        metricValue: '24/7 लाइव',
        metricLabel: 'हिंदी + अंग्रेजी AI सहायक',
        timeframe: '1-लाइन एम्बेड कोड',
        image: AGENCY_ASSETS.portfolioEcommerce,
        imageAlt: 'बिज़नेस वेबसाइट पर Shivay Digital फ्लोटिंग AI Chat Widget डेमो प्रीव्यू',
        summary:
          'किसी भी बिज़नेस वेबसाइट पर केवल 1 स्क्रिप्ट लाइन से लगने वाला द्विभाषी (हिंदी और अंग्रेजी) फ्लोटिंग AI चैट विजेट—जो 24/7 ग्राहक प्रश्नों के उत्तर देता है।',
        challenge:
          'वेबसाइट विज़िटर्स को अपने सवालों का तुरंत जवाब नहीं मिलता था और बिज़नेस मालिक हर पूछताछ का मैन्युअल उत्तर नहीं दे पाते थे।',
        solution:
          'रियल-टाइम फ्लोटिंग AI चैट विजेट (widget.js) तैयार किया गया जो नीचे-दाएं कोने से हिंदी और अंग्रेजी दोनों में तुरंत सहायता प्रदान करता है।',
        deliverables: [
          '1-लाइन HTML स्क्रिप्ट विजेट एम्बेड (data-bot-id सपोर्ट)',
          'हिंदी व अंग्रेजी द्विभाषी AI चैटबॉट सहायता',
          'नीचे-दाएं फ्लोटिंग बिज़नेस वेबसाइट UI डेमो',
        ],
        recommendedServiceId: 'personal-chatbot-messaging',
        demoUrl: '/demos/shivay-widget-demo.html',
      },
      {
        id: 'bakeflow-saas-demo',
        category: 'Automation & ChatBot',
        client: 'Devidass Confectionery & Bakers (लाइव SaaS डेमो)',
        industry: 'बेकरी SaaS और WhatsApp बिलिंग',
        title: 'BakeFlow SaaS — केक बुकिंग, स्टॉक और WhatsApp बिलिंग डैशबोर्ड',
        metricValue: '₹799/माह',
        metricLabel: 'लाइव बेकरी SaaS मॉडल',
        timeframe: 'ऑर्डर + स्टॉक + बिल',
        image: AGENCY_ASSETS.portfolioEcommerce,
        imageAlt: 'Devidass Confectionery & Bakers के लिए BakeFlow SaaS डैशबोर्ड प्रीव्यू',
        summary:
          'बेकरी व केक शॉप के लिए तैयार लाइव SaaS डैशबोर्ड—जिसमें ऑर्डर व केक बुकिंग मैनेजर, मेन्यू/स्टॉक टॉगल और 1-क्लिक WhatsApp बिल व रिमाइंडर शामिल हैं।',
        challenge:
          'कस्टम केक ऑर्डर, पिकअप टाइम और पेमेंट नोट्स रजिस्टर में लिखने से समय बर्बाद होता था और ग्राहकों को तुरंत बिल/अपडेट नहीं मिल पाते थे।',
        solution:
          'BakeFlow SaaS मॉडल में लाइव KPI बिक्री ट्रैकर, नया ऑर्डर फ़ॉर्म, In Stock/Sold Out कंट्रोल और प्री-फिल्ड WhatsApp बिलिंग सिस्टम जोड़ा गया।',
        deliverables: [
          'लाइव ऑर्डर व कस्टम केक बुकिंग डैशबोर्ड (KPI व स्टेटस टॉगल)',
          '12 बेकरी आइटम्स का रेट व स्टॉक (In Stock / Sold Out) मैनेजर',
          '1-क्लिक WhatsApp ऑर्डर रसीद व ग्राहक रिमाइंडर टूल',
        ],
        recommendedServiceId: 'automation-workflows',
        demoUrl: '/demos/bakeflow-saas-demo.html',
      },
      {
        id: 'bakerybot-saas-demo',
        category: 'Automation & ChatBot',
        client: 'Devidass Confectionery & Bakers (AI ChatBot & CRM)',
        industry: 'WhatsApp AI Agent & Baker Inbox',
        title: 'BakeryBot SaaS Suite — WhatsApp AI Chatbot & Baker CRM Inbox',
        metricValue: '24/7 AI Lead',
        metricLabel: 'WhatsApp + AI Suite',
        timeframe: 'AI Bot + CRM',
        image: AGENCY_ASSETS.portfolioEcommerce,
        imageAlt: 'BakeryBot SaaS WhatsApp AI Chatbot and Baker CRM Inbox preview for Devidass Bakery',
        summary:
          'दुकानदारों के लिए 24/7 WhatsApp AI चैटबॉट और Baker CRM इनबॉक्स—जो ग्राहकों के केक आर्डर और पूछताछ का अपने आप जवाब देकर बेकर को तुरंत अलर्ट करता है।',
          challenge:
          'रात-बिरात या पीक आवर्स में आने वाले केक ऑर्डर्स और प्राइस इन्क्वायरी छूट जाती थीं क्योंकि बेकर काउंटर पर व्यस्त रहते थे।',
          solution:
          'BakeryBot SaaS सुइट में कस्टमर चैट विजेट (कस्टम केक कॉन्फ़िगरेटर) और बेकर CRM इनबॉक्स जोड़ा गया, जो हिंदी व अंग्रेजी में तुरंत ऑटो-रिप्लाई भेजता है।',
        deliverables: [
          'कस्टम केक कॉन्फ़िगरेटर और WhatsApp AI चैटबॉट सिमुलेटर',
          '3-कॉलम बेकर CRM इनबॉक्स (New, Quoted, Confirmed)',
          '1-क्लिक UPI कोटेशन और प्री-फिल्ड WhatsApp रिप्लाई टेम्पलेट्स',
        ],
        recommendedServiceId: 'personal-chatbot-messaging',
        demoUrl: '/demos/bakerybot-saas-demo.html',
      },
      {
        id: 'shivay-clinic-ai',
        category: 'Automation & ChatBot',
        client: 'Shivay Growth Studio (Shivay Clinic AI)',
        industry: 'Healthcare AI & Multi-Clinic SaaS',
        title: 'Shivay Clinic AI — द्विभाषी AI रिसेप्शनिस्ट और अपॉइंटमेंट SaaS',
        metricValue: '24/7 AI',
        metricLabel: 'हिंदी + अंग्रेजी हेल्थकेयर बॉट',
        timeframe: 'लाइव SaaS',
        image: AGENCY_ASSETS.portfolioEcommerce,
        imageAlt: 'Shivay Clinic AI receptionist dashboard and patient appointment workflow',
        summary: 'क्लीनिक और अस्पतालों के लिए बुद्धिमान वर्चुअल रिसेप्शनिस्ट जो हिंदी और अंग्रेजी में मरीजों से बात करता है, डॉक्टर अपॉइंटमेंट बुक करता है और स्टाफ अप्रूवल वर्कफ़्लो संचालित करता है।',
        challenge: 'क्लीनिकों में फोन कॉल्स और WhatsApp पर आने वाली पूछताछ का जवाब देने में रिसेप्शन का समय बर्बाद होता था और अपॉइंटमेंट छूट जाते थे।',
        solution: 'Shivay Clinic AI के साथ 24/7 द्विभाषी चैटबॉट, डॉक्टर शेड्यूल, लैब टेस्ट, फार्मेसी और मल्टी-क्लीनिक डेटा आइसोलेशन स्थापित किया गया।',
        deliverables: [
          'हिंदी व अंग्रेजी द्विभाषी AI चैटबॉट और FAQ सहायक',
          'स्टाफ अप्रूवल वर्कफ़्लो सहित अपॉइंटमेंट बुकिंग और डैशबोर्ड',
          'मल्टी-क्लीनिक SaaS और AI नॉलेज बेस एडिटर',
        ],
        recommendedServiceId: 'personal-chatbot-messaging',
      },
      {
        id: 'shivay-gym-ai',
        category: 'Automation & ChatBot',
        client: 'Shivay Growth Studio (Shivay Gym AI)',
        industry: 'Fitness AI & Gym SaaS',
        title: 'Shivay Gym AI — फिटनेस रिसेप्शनिस्ट, वर्कआउट/डाइट प्लान और मेंबरशिप SaaS',
        metricValue: '24/7 AI',
        metricLabel: 'जिम मेंबरशिप & रीन्युअल्स',
        timeframe: 'लाइव SaaS',
        image: AGENCY_ASSETS.portfolioEcommerce,
        imageAlt: 'Shivay Gym AI dashboard and workout assistant preview',
        summary: 'जिम मालिकों के लिए पूर्ण AI फिटनेस रिसेप्शनिस्ट और मेंबरशिप SaaS—जिसमें मेंबरशिप प्लान, एडमिशन फॉर्म, वर्कआउट व डाइट असिस्टेंट और WhatsApp रीन्युअल्स रिमाइंडर शामिल हैं।',
        challenge: 'जिम सदस्यों को मेंबरशिप फीस, वर्कआउट रूटीन और डाइट टिप्स पूछने के लिए बार-बार ट्रेनर को फोन करना पड़ता था।',
        solution: 'Shivay Gym AI के साथ 24/7 फिटनेस बॉट, मेंबरशिप मैनेजमेंट, एडमिशन फॉर्म और WhatsApp रिन्यूअल रिमाइंडर सिस्टम लॉन्च किया गया।',
        deliverables: [
          '24/7 AI फिटनेस और डाइट/वर्कआउट असिस्टेंट',
          'मेंबरशिप प्लान, एडमिशन फॉर्म और एक्सपायरी रीन्युअल्स',
          'WhatsApp क्लिक-टू-चैट और एडमिन डैशबोर्ड',
        ],
        recommendedServiceId: 'automation-workflows',
      },
      {
        id: 'devidass-bakery-saas',
        category: 'WhatsApp & Google Business',
        client: 'Devidass Bakery (Kashipur)',
        industry: 'Bakery SaaS & WhatsApp Catalog',
        title: 'Devidass Bakery — WhatsApp Catalog, 1-Tap Reorder & Reminder SaaS',
        metricValue: '1-Tap',
        metricLabel: 'रोटेटिंग WhatsApp रीऑर्डर',
        timeframe: 'लाइव SaaS',
        image: AGENCY_ASSETS.portfolioEcommerce,
        imageAlt: 'Devidass Bakery WhatsApp catalog and 1-tap reorder SaaS preview',
        summary: 'बेकरी और कन्फेक्शनरी के लिए WhatsApp कैटलॉग, 1-टैप रीऑर्डर और जन्मदिन/वर्षगांठ रिमाइंडर SaaS—जो बिना फॉर्म के सीधे WhatsApp पर रीऑर्डर भेजता है।',
        challenge: 'नियमित ग्राहकों को हर बार नया केक ऑर्डर करते समय कैटलॉग पूछना पड़ता था जिससे समय लगता था।',
        solution: 'Devidass Bakery SaaS के साथ 1-टैप रीऑर्डर, WhatsApp कैटलॉग और ऑटोमेटेड ओकेशन रिमाइंडर इंजन तैयार किया गया।',
        deliverables: [
          'WhatsApp Storefront Catalog (Cakes, Pastries, Mithai)',
          '1-Tap Repeat Order SaaS for Loyal Customers',
          'Automated Birthday & Festival Reminder Engine',
        ],
        recommendedServiceId: 'whatsapp-business-setup',
      },
    ];
  }

  return [
    {
      id: 'auris-ecommerce-web',
      category: 'Web & E-Commerce',
      client: 'Auris Living',
      industry: 'Direct-to-Consumer Home Goods',
      title: 'Business & E-Commerce Storefront, Powered Search & On-Page SEO',
      metricValue: '+184%',
      metricLabel: 'Organic Checkout Revenue',
      timeframe: '16 Weeks Post-Launch',
      image: AGENCY_ASSETS.portfolioEcommerce,
      imageAlt:
        'Laptop and smartphone displaying the responsive Auris Living e-commerce catalog on a travertine table',
      summary:
        'Responsive storefront and self-care web app architecture built with powered product recommendations, AI lead capture, and technical on-page SEO.',
      challenge:
        'Mobile visitors struggled with slow catalog filters and unindexed collection pages, losing organic buyers before checkout.',
      solution:
        'Engineered a fast mobile-first storefront with powered search recommendations, structured schema across 140 SKUs, and AI lead capture prompts.',
      deliverables: [
        'Mobile-first business & e-commerce storefront',
        'Powered search & product recommendation engine',
        'On-page SEO lead generation & ongoing site optimization',
      ],
      recommendedServiceId: 'web-agency-services',
    },
    {
      id: 'aurora-brand-content',
      category: 'Brand & Content',
      client: 'Aurora Sustainability',
      industry: 'Clean Technology & Advisory',
      title: 'Logo, Brochure, Editorial Templates & B2B Content Creation System',
      metricValue: '+165%',
      metricLabel: 'Qualified Inbound Leads',
      timeframe: 'First 90 Days',
      image: AGENCY_ASSETS.portfolioBrand,
      imageAlt:
        'Aurora brand guidelines book, typography sheets, color cards, and tablet showcase on an editorial desk',
      summary:
        'End-to-end content creation suite spanning brand logo design, brochures, downloadable PDF e-books, blog articles, and modular graphic templates.',
      challenge:
        'Disjointed pitch decks and inconsistent social articles diluted executive buyer confidence during procurement reviews.',
      solution:
        'Delivered cohesive visual brand guidelines, brochure & certificate templates, authoritative business articles, and an executive monthly publishing system.',
      deliverables: [
        'Logo, brochure, PDF & template design suite',
        'Business content writing, blogs & e-books',
        'Executive graphic design & monthly reporting',
      ],
      recommendedServiceId: 'content-creation',
    },
    {
      id: 'studio-video-reels',
      category: 'Video & Reels',
      client: 'Creative Edge & Partners',
      industry: 'Multi-Channel Creator Campaigns',
      title: 'Reels Production, Viral Hooks, UGC Ads & Monthly Calendar',
      metricValue: '3.4x',
      metricLabel: 'Organic & Video Inquiries',
      timeframe: 'Within 8 Weeks',
      image: AGENCY_ASSETS.portfolioVideo,
      imageAlt:
        'Studio video camera, softbox lighting, smartphone gimbal rig, and content planning notebook',
      summary:
        'Paired repeatable studio-lit vertical video reels, scripts, posters, thumbnails, and UGC ads with direct inquiry routing.',
      challenge:
        'Static image posts suffered declining organic reach and generated repetitive viewer questions without capturing buyer intent.',
      solution:
        'Built a monthly reel calendar featuring high-retention scripts, viral hooks, custom thumbnails, and automated DM-to-WhatsApp inquiry routing.',
      deliverables: [
        'Reels, short-form videos & UGC ad creatives',
        'Scripts, captions, viral hooks & thumbnail design',
        'Monthly content calendar & basic performance reports',
      ],
      recommendedServiceId: 'social-media-management',
    },
    {
      id: 'uttarakhand-local-commerce',
      category: 'WhatsApp & Google Business',
      client: 'Kumaon Growth Retail',
      industry: 'Regional Retail & Service Network',
      title: 'Google Business Account Optimization & WhatsApp Catalog Funnel',
      metricValue: '+210%',
      metricLabel: 'Map Calls & Catalog Orders',
      timeframe: 'First 6 Weeks',
      image: AGENCY_ASSETS.teamStrategy,
      imageAlt:
        'Shivay Digital Kashipur strategists analyzing local growth performance dashboards on a tablet and notebook',
      summary:
        'Unified Google Business Account ranking with an organized WhatsApp Business catalog, quick replies, and customer inquiry routing.',
      challenge:
        'Nearby buyers could not find verified service hours on Google Maps, and slow manual replies on WhatsApp dropped urgent inquiries.',
      solution:
        'Verified and optimized Google Business categories and geotagged media while deploying a structured WhatsApp Business service catalog and instant greeting replies.',
      deliverables: [
        'Google Business Account local SEO & review workflow',
        'WhatsApp Business catalog with service pricing',
        'Quick replies, lead labels & instant WhatsApp link routing',
      ],
      recommendedServiceId: 'whatsapp-business-setup',
    },
    {
      id: 'global-logistics-automation',
      category: 'Automation & ChatBot',
      client: 'Global Logistics Desk',
      industry: 'Enterprise Operations & Distribution',
      title: 'Daily Enquiry ChatBot, FAQ Agent & Email Follow-Up Workflows',
      metricValue: '42 hrs/wk',
      metricLabel: 'Manual Intake Automated',
      timeframe: 'Deployed in 4 Weeks',
      image: AGENCY_ASSETS.heroStudio,
      imageAlt:
        'Shivay Digital Agency team configuring Q3 social strategy and workflow automation plans in the studio',
      summary:
        'Deployed Daily Enquiry and FAQ ChatBots alongside automated WhatsApp customer support, lead qualification, email follow-ups, and data reporting.',
      challenge:
        'Operations staff lost over 40 hours weekly answering repetitive FAQ messages and manually logging customer inquiries into spreadsheets.',
      solution:
        'Built connected FAQ, Automation, and Agent ChatBots synced directly with email follow-up sequences and automated reporting pipelines.',
      deliverables: [
        'Daily Enquiry, FAQ & Automation Agent ChatBots',
        'WhatsApp support & customer messaging automation',
        'Lead qualification, email follow-ups & data reporting',
      ],
      recommendedServiceId: 'personal-chatbot-messaging',
    },
    {
      id: 'shivay-digital-widget-demo',
      category: 'Automation & ChatBot',
      client: 'Shivay Growth Studio (Live Demo)',
      industry: 'AI ChatBot & Website Widget',
      title: 'My Business Website — Shivay Digital Floating Chat Widget Demo',
      metricValue: '24/7 Live',
      metricLabel: 'Hindi + English AI Widget',
      timeframe: '1-Line Embed',
      image: AGENCY_ASSETS.portfolioEcommerce,
      imageAlt: 'Business website demo running the Shivay Digital floating AI chat widget',
      summary:
        'A plug-and-play bilingual (Hindi & English) floating AI chat widget embedded on any business website with a single async script tag.',
      challenge:
        'Website visitors leave before contacting sales when instant answers about pricing, hours, or services are unavailable after office hours.',
      solution:
        'Built and embedded the Shivay Digital Floating Chat Widget (widget.js with configurable data-bot-id) so clients can chat live in Hindi or English right from the bottom-right corner.',
      deliverables: [
        'Single-line async widget.js embed with custom data-bot-id',
        'Bilingual Hindi & English AI conversational assistant',
        'Interactive Demo Business Website ready for live testing',
      ],
      recommendedServiceId: 'personal-chatbot-messaging',
      demoUrl: '/demos/shivay-widget-demo.html',
    },
    {
      id: 'bakeflow-saas-demo',
      category: 'Automation & ChatBot',
      client: 'Devidass Confectionery & Bakers (Live SaaS Demo)',
      industry: 'Bakery SaaS & WhatsApp Billing',
      title: 'BakeFlow SaaS — Bakery Orders, Stock & WhatsApp CRM Dashboard',
      metricValue: '₹799/mo',
      metricLabel: 'Live Bakery SaaS Model',
      timeframe: 'Orders + CRM + Billing',
      image: AGENCY_ASSETS.portfolioEcommerce,
      imageAlt: 'BakeFlow SaaS interactive order and WhatsApp billing dashboard for Devidass Confectionery & Bakers',
      summary:
        'An interactive Bakery & Cake Shop SaaS prototype featuring live revenue KPIs, custom cake order tracking, menu stock toggles, and 1-click WhatsApp billing.',
      challenge:
        'Manual notebooks made it difficult for local bakery counters to track custom birthday cake notes, pickup times, and instant WhatsApp receipts.',
      solution:
        'Built the BakeFlow SaaS dashboard with real-time order metrics, instant price calculation, stock status switches, and pre-filled WhatsApp customer reminders.',
      deliverables: [
        'Live Order & Custom Cake Booking Manager with KPI counters',
        'Real-time Menu Pricing & In-Stock / Sold-Out toggle controls',
        '1-Click WhatsApp Order Receipt & Ready Reminder templates',
      ],
      recommendedServiceId: 'automation-workflows',
      demoUrl: '/demos/bakeflow-saas-demo.html',
    },
    {
      id: 'bakerybot-saas-demo',
      category: 'Automation & ChatBot',
      client: 'Devidass Confectionery & Bakers (AI ChatBot & CRM)',
      industry: 'WhatsApp AI Agent & Baker Inbox',
      title: 'BakeryBot SaaS Suite — WhatsApp AI Chatbot & Baker CRM Inbox',
      metricValue: '24/7 AI Lead',
      metricLabel: 'WhatsApp + AI Suite',
      timeframe: 'AI Bot + CRM',
      image: AGENCY_ASSETS.portfolioEcommerce,
      imageAlt: 'BakeryBot SaaS WhatsApp AI Chatbot and Baker CRM Inbox preview for Devidass Bakery',
      summary:
        'An interactive WhatsApp AI chat assistant and Baker CRM inbox that handles customer cake sizing inquiries 24/7 in Hindi & English.',
      challenge:
        'Bakery staff miss high-value custom cake inquiries arriving late at night or during peak store rush hours.',
      solution:
        'Built BakeryBot SaaS with a customer-facing cake builder widget and a dual-view Baker CRM inbox featuring quick quote generators and WhatsApp reply chips.',
      deliverables: [
        'Customer Cake Configurator & WhatsApp AI Chat Simulator',
        '3-Column Baker CRM Inbox with status filtering & unread counters',
        '1-Click Quick Quote Generator & UPI Advance Payment Links',
      ],
      recommendedServiceId: 'personal-chatbot-messaging',
      demoUrl: '/demos/bakerybot-saas-demo.html',
    },
    {
      id: 'shivay-clinic-ai',
      category: 'Automation & ChatBot',
      client: 'Shivay Growth Studio (Shivay Clinic AI)',
      industry: 'Healthcare AI & Multi-Clinic SaaS',
      title: 'Shivay Clinic AI — Bilingual AI Receptionist & Appointment SaaS',
      metricValue: '24/7 AI',
      metricLabel: 'Hindi + English Healthcare Bot',
      timeframe: 'Live SaaS',
      image: AGENCY_ASSETS.portfolioEcommerce,
      imageAlt: 'Shivay Clinic AI receptionist dashboard and patient appointment workflow',
      summary: 'An intelligent virtual receptionist for clinics and hospitals communicating in Hindi and English, managing appointments, doctor schedules, and staff approvals.',
      challenge: 'Clinic reception staff spent hours answering repetitive phone calls and WhatsApp inquiries, often losing track of patient bookings.',
      solution: 'Deployed Shivay Clinic AI featuring a 24/7 bilingual chatbot, appointment workflow with staff confirmation, doctor directories, and tenant-based data isolation.',
      deliverables: [
        'Hindi & English Bilingual AI Receptionist & FAQ Bot',
        'Appointment Booking & Staff Approval Dashboard',
        'Multi-Clinic SaaS & AI Knowledge Base Editor',
      ],
      recommendedServiceId: 'personal-chatbot-messaging',
    },
    {
      id: 'shivay-gym-ai',
      category: 'Automation & ChatBot',
      client: 'Shivay Growth Studio (Shivay Gym AI)',
      industry: 'Fitness AI & Gym SaaS',
      title: 'Shivay Gym AI — Fitness Receptionist, Workout/Diet Assistant & Membership SaaS',
      metricValue: '24/7 AI',
      metricLabel: 'Gym Membership & Renewals',
      timeframe: 'Live SaaS',
      image: AGENCY_ASSETS.portfolioEcommerce,
      imageAlt: 'Shivay Gym AI dashboard and workout assistant preview',
      summary: 'A complete AI fitness receptionist and membership SaaS for gym owners featuring membership plans, admission forms, workout/diet assistants, and WhatsApp renewal reminders.',
      challenge: 'Gym members constantly called trainers for membership fees, workout routines, and diet tips during peak training hours.',
      solution: 'Launched Shivay Gym AI with 24/7 fitness chatbot, membership management, admission system, and automated WhatsApp renewal reminder templates.',
      deliverables: [
        '24/7 AI Fitness & Diet/Workout Assistant',
        'Membership Management, Admission Forms & Expiry Reminders',
        'WhatsApp Click-to-Chat & Admin Dashboard',
      ],
      recommendedServiceId: 'automation-workflows',
    },
    {
      id: 'devidass-bakery-saas',
      category: 'WhatsApp & Google Business',
      client: 'Devidass Bakery (Kashipur)',
      industry: 'Bakery SaaS & WhatsApp Catalog',
      title: 'Devidass Bakery — WhatsApp Catalog, 1-Tap Reorder & Reminder SaaS',
      metricValue: '1-Tap',
      metricLabel: 'Rotating WhatsApp Reorder',
      timeframe: 'Live SaaS',
      image: AGENCY_ASSETS.portfolioEcommerce,
      imageAlt: 'Devidass Bakery WhatsApp catalog and 1-tap reorder SaaS preview',
      summary: 'An advanced bakery and confectionery SaaS with WhatsApp Storefront Catalog, 1-tap repeat orders, and automated occasion reminder engine.',
      challenge: 'Regular customers had to request catalogs repeatedly when reordering celebration cakes, slowing down repeat purchases.',
      solution: 'Built Devidass Bakery SaaS with 1-tap reorder profiles, instant WhatsApp order receipts, and automated birthday/anniversary reminder templates.',
      deliverables: [
        'WhatsApp Storefront Catalog (Cakes, Pastries, Mithai)',
        '1-Tap Repeat Order SaaS for Loyal Customers',
        'Automated Birthday & Festival Reminder Engine',
      ],
      recommendedServiceId: 'whatsapp-business-setup',
    },
  ];
}

export function getGalleryItems(lang: Language): GalleryItem[] {
  if (lang === 'hi') {
    return [
      {
        id: 'shivay-growth-crest',
        title: 'Shivay Growth Studio आधिकारिक प्रतीक चिन्ह',
        category: 'Brand & Emblem',
        location: 'आधिकारिक एजेंसी पहचान',
        caption:
          'नीले और नारंगी रंग का त्रिशूल-डमरू और ग्रोथ एरो प्रतीक — जो पारंपरिक स्पष्टता और निरंतर डिजिटल विकास का संगम दर्शाता है।',
        src: AGENCY_ASSETS.growthLogo,
        alt: 'SHIVAY GROWTH STUDIO आधिकारिक लोगो जिसमें त्रिशूल, डमरू और ऊपर जाता ग्रोथ एरो बना है',
        linkedPage: { page: 'about' },
        linkedLabel: 'हमारे बारे में पढ़ें',
      },
      {
        id: 'agency-loft-strategy',
        title: 'एजेंसी ग्रोथ स्टूडियो व तिमाही कैंपेन प्लानिंग',
        category: 'Studio & Team',
        location: 'क्रिएटिव स्ट्रैटेजी स्टूडियो',
        caption:
          'कंटेंट कैलेंडर, वेब आर्किटेक्चर और सोशल मीडिया ग्रोथ प्लानिंग पर काम करती हुई हमारी क्रॉस-फंक्शनल एजेंसी टीम।',
        src: AGENCY_ASSETS.heroStudio,
        alt: 'Shivay डिजिटल एजेंसी के रणनीतिकार Q3 सोशल स्ट्रैटेजी बोर्ड के पास मीटिंग करते हुए',
        linkedPage: { page: 'services', serviceId: 'social-media-management' },
        linkedLabel: 'सोशल मीडिया सेवा देखें',
      },
      {
        id: 'kashipur-analytics-review',
        title: 'काशीपुर ग्रोथ एनालिटिक्स और WhatsApp / GBP ऑडिट',
        category: 'Studio & Team',
        location: 'काशीपुर, उत्तराखंड',
        caption:
          'टैबलेट और प्रोजेक्ट नोटबुक पर साप्ताहिक लीड जनरेशन, Google बिज़नेस कॉल्स और WhatsApp कन्वर्ज़न की समीक्षा।',
        src: AGENCY_ASSETS.teamStrategy,
        alt: 'काशीपुर कार्यालय में दो रणनीतिकार टैबलेट पर मार्केटिंग डेटा का विश्लेषण करते हुए',
        linkedPage: { page: 'services', serviceId: 'google-business-account' },
        linkedLabel: 'GBP व WhatsApp सेवाएं',
      },
      {
        id: 'auris-responsive-storefront',
        title: 'मोबाइल-फ्रेंडली बिज़नेस और ई-कॉमर्स वेब डिज़ाइन',
        category: 'Web & Production',
        location: 'वेब एजेंसी सर्विसेज',
        caption:
          'एंड्रॉइड फोन और लैपटॉप दोनों पर तेज़ी से खुलने वाला ई-कॉमर्स व ऑन-पेज SEO लीड-जनरेशन सिस्टम।',
        src: AGENCY_ASSETS.portfolioEcommerce,
        alt: 'लैपटॉप और स्मार्टफोन पर रिस्पॉन्सिव Auris ई-कॉमर्स स्टोरफ़्रंट',
        linkedPage: { page: 'project', projectId: 'auris-ecommerce-web' },
        linkedLabel: 'केस स्टडी देखें',
      },
      {
        id: 'aurora-brand-identity',
        title: 'ब्रांड पहचान, लोगो, ब्रोशर और ई-बुक क्रिएशन',
        category: 'Web & Production',
        location: 'कंटेंट क्रिएशन स्टूडियो',
        caption:
          'प्रिंट ब्रोशर, टाइपोग्राफी गाइडलाइंस, सर्टिफिकेट और डिजिटल ई-बुक क्रिएशन का वास्तविक उदाहरण।',
        src: AGENCY_ASSETS.portfolioBrand,
        alt: 'स्टूडियो डेस्क पर ब्रांड गाइडलाइंस बुक, लोगो और टेम्पलेट कार्ड्स',
        linkedPage: { page: 'project', projectId: 'aurora-brand-content' },
        linkedLabel: 'केस स्टडी देखें',
      },
      {
        id: 'reels-production-studio',
        title: 'रील्स, शॉर्ट-फॉर्म वीडियो और UGC विज्ञापन सेटअप',
        category: 'Web & Production',
        location: 'वीडियो व रील्स स्टूडियो',
        caption:
          'सिनेमा कैमरा, सॉफ्टबॉक्स लाइटिंग और स्मार्टफोन गिम्बल के साथ वायरल हुक्स और शॉर्ट-फॉर्म रील्स उत्पादन।',
        src: AGENCY_ASSETS.portfolioVideo,
        alt: 'स्टूडियो में वीडियो कैमरा, सॉफ्टबॉक्स लाइट और स्मार्टफोन गिम्बल रिग',
        linkedPage: { page: 'project', projectId: 'studio-video-reels' },
        linkedLabel: 'केस स्टडी देखें',
      },
      {
        id: 'blueprint-note-1',
        title: 'एजेंसी ब्लूप्रिंट नोट 01: पेजेस, सोशल मीडिया और कंटेंट',
        category: 'Agency Blueprints',
        location: 'फाउंडर्स प्लानिंग नोट्स',
        caption:
          'Daily Solutions Agency / Shivay Digital Marketing Agency के 7 मुख्य पेजेस, सोशल मीडिया व कंटेंट क्रिएशन सेवाओं की मूल हस्तलिखित रूपरेखा।',
        src: AGENCY_ASSETS.blueprintPage1,
        alt: 'Shivay डिजिटल एजेंसी के पेजेस, सोशल मीडिया मैनेजमेंट और कंटेंट क्रिएशन के हस्तलिखित नोट्स',
        linkedPage: { page: 'services', serviceId: 'content-creation' },
        linkedLabel: 'कंटेंट सेवाएं देखें',
      },
      {
        id: 'blueprint-note-2',
        title: 'एजेंसी ब्लूप्रिंट नोट 02: WhatsApp, GBP, वेब एजेंसी व ऑटोमेशन',
        category: 'Agency Blueprints',
        location: 'फाउंडर्स प्लानिंग नोट्स',
        caption:
          'WhatsApp Business सेटअप, Google बिज़नेस अकाउंट, वेब एजेंसी सेवाओं (AI लीड कैप्चर, पावर्ड सर्च, सेल्फ-केयर ऐप्स) और ऑटोमेशन का विस्तृत खाका।',
        src: AGENCY_ASSETS.blueprintPage2,
        alt: 'WhatsApp, Google बिज़नेस, वेब एजेंसी और ऑटोमेशन सेवाओं के हस्तलिखित नोट्स',
        linkedPage: { page: 'services', serviceId: 'web-agency-services' },
        linkedLabel: 'वेब एजेंसी सेवाएं देखें',
      },
      {
        id: 'blueprint-note-3',
        title: 'एजेंसी ब्लूप्रिंट नोट 03: पर्सनल ChatBot व मोबाइल-फ्रेंडली लक्ष्य',
        category: 'Agency Blueprints',
        location: 'फाउंडर्स प्लानिंग नोट्स',
        caption:
          'Daily Enquiry, FAQ और Agent ChatBot सेवाओं तथा पोर्टफोलियो को मोबाइल-अनुकूल व लीड-जनरेशन केंद्रित बनाने की योजना।',
        src: AGENCY_ASSETS.blueprintPage3,
        alt: 'पर्सनल चैटबॉट, पोर्टफोलियो और मोबाइल-फ्रेंडली डिज़ाइन के हस्तलिखित नोट्स',
        linkedPage: { page: 'services', serviceId: 'personal-chatbot-messaging' },
        linkedLabel: 'ChatBot सेवाएं देखें',
      },
      {
        id: 'blueprint-note-4',
        title: 'एजेंसी ब्लूप्रिंट नोट 04: नॉलेज बेस, हिंदी/इंग्लिश व फ्री ऑडिट',
        category: 'Agency Blueprints',
        location: 'फाउंडर्स प्लानिंग नोट्स',
        caption:
          'इंटरलिंक्ड नॉलेज बेस आर्किटेक्चर, मल्टी-लैंग्वेज (हिंदी/अंग्रेजी/ऑटो-डिटेक्ट), डार्क थीम और होम पेज पर फ्री ऑडिट व WhatsApp बटन की रूपरेखा।',
        src: AGENCY_ASSETS.blueprintPage4,
        alt: 'नॉलेज बेस फॉर्मेट, भाषा स्विच, डार्क थीम और फ्री ऑडिट बटन के हस्तलिखित नोट्स',
        linkedPage: { page: 'services', serviceId: 'automation-workflows' },
        linkedLabel: 'ऑटोमेशन देखें',
      },
    ];
  }

  return [
    {
      id: 'shivay-growth-crest',
      title: 'Shivay Growth Studio Official Crest & Identity',
      category: 'Brand & Emblem',
      location: 'Official Agency Emblem',
      caption:
        'Our dual-tone Trishul, Damaru, and upward growth trajectory emblem—symbolizing precision craftsmanship and measurable client growth.',
      src: AGENCY_ASSETS.growthLogo,
      alt: 'SHIVAY GROWTH STUDIO official emblem featuring a blue and saffron Trishul, Damaru, and upward growth arrow',
      linkedPage: { page: 'about' },
      linkedLabel: 'About Our Brand',
    },
    {
      id: 'agency-loft-strategy',
      title: 'Quarterly Campaign Architecture & Q3 Planning',
      category: 'Studio & Team',
      location: 'Creative Strategy Studio',
      caption:
        'Cross-functional agency strategists mapping organic search funnels, content calendars, and Q3 social growth campaigns.',
      src: AGENCY_ASSETS.heroStudio,
      alt: 'Shivay Digital Agency strategists collaborating around an oak conference table with Q3 social strategy diagrams',
      linkedPage: { page: 'services', serviceId: 'social-media-management' },
      linkedLabel: 'Social Media Services',
    },
    {
      id: 'kashipur-analytics-review',
      title: 'Kashipur Growth Analytics & Local Discovery Review',
      category: 'Studio & Team',
      location: 'Kashipur, Uttarakhand',
      caption:
        'Account leads reviewing Google Business Profile calls, WhatsApp inquiry velocity, and conversion metrics on a tablet.',
      src: AGENCY_ASSETS.teamStrategy,
      alt: 'Two Shivay Digital Kashipur strategists analyzing performance dashboards on a tablet and campaign notebook',
      linkedPage: { page: 'services', serviceId: 'google-business-account' },
      linkedLabel: 'GBP & WhatsApp Scope',
    },
    {
      id: 'auris-responsive-storefront',
      title: 'Auris Living Multi-Device Commerce & Search System',
      category: 'Web & Production',
      location: 'Web Agency Services',
      caption:
        'Android mobile and desktop e-commerce interface engineered with powered search recommendations and on-page lead SEO.',
      src: AGENCY_ASSETS.portfolioEcommerce,
      alt: 'Laptop and mobile device displaying the Auris Living e-commerce catalog on a travertine surface',
      linkedPage: { page: 'project', projectId: 'auris-ecommerce-web' },
      linkedLabel: 'View Case Study',
    },
    {
      id: 'aurora-brand-identity',
      title: 'Aurora Logo, Brochure, E-Book & Brand Template Suite',
      category: 'Web & Production',
      location: 'Content Creation Studio',
      caption:
        'Print and digital content creation covering brand books, brochures, modular graphic templates, and executive PDFs.',
      src: AGENCY_ASSETS.portfolioBrand,
      alt: 'Aurora brand guidelines book, typography sheet, color swatches, and tablet mockups on a studio desk',
      linkedPage: { page: 'project', projectId: 'aurora-brand-content' },
      linkedLabel: 'View Case Study',
    },
    {
      id: 'reels-production-studio',
      title: 'Vertical Reels Lighting, Scripts & UGC Ad Rig',
      category: 'Web & Production',
      location: 'Video & Reels Studio',
      caption:
        'Dedicated cinema camera, softbox lighting, and smartphone gimbal workspace built for high-retention vertical reels and UGC ads.',
      src: AGENCY_ASSETS.portfolioVideo,
      alt: 'Cinema camera, softbox studio light, smartphone gimbal rig, and content planning notebook in a wood-slat studio',
      linkedPage: { page: 'project', projectId: 'studio-video-reels' },
      linkedLabel: 'View Case Study',
    },
    {
      id: 'blueprint-note-1',
      title: 'Agency Blueprint 01: Core Pages, Social Media & Content Scope',
      category: 'Agency Blueprints',
      location: 'Founder Architecture Notes',
      caption:
        'Original specification mapping the 7 core pages alongside complete Social Media Management and Content Creation deliverables.',
      src: AGENCY_ASSETS.blueprintPage1,
      alt: 'Handwritten blueprint detailing Shivay Digital Marketing Agency core pages, Social Media Management, and Content Creation deliverables',
      linkedPage: { page: 'services', serviceId: 'content-creation' },
      linkedLabel: 'Inspect Content Scope',
    },
    {
      id: 'blueprint-note-2',
      title: 'Agency Blueprint 02: WhatsApp, GBP, Web Agency & Automation',
      category: 'Agency Blueprints',
      location: 'Founder Architecture Notes',
      caption:
        'Service architecture covering WhatsApp Business, Google Business Account, Web Agency Services, AI Lead Capture, and Business Workflows.',
      src: AGENCY_ASSETS.blueprintPage2,
      alt: 'Handwritten specification covering WhatsApp Business Setup, Google Business Account, Web Agency Services, and Automation workflows',
      linkedPage: { page: 'services', serviceId: 'web-agency-services' },
      linkedLabel: 'Inspect Web Scope',
    },
    {
      id: 'blueprint-note-3',
      title: 'Agency Blueprint 03: Personal ChatBot & Mobile-First Conversion',
      category: 'Agency Blueprints',
      location: 'Founder Architecture Notes',
      caption:
        'Specifications for Daily Enquiry, FAQ, and Agent ChatBots paired with mobile-friendly portfolio storytelling to maximize client leads.',
      src: AGENCY_ASSETS.blueprintPage3,
      alt: 'Handwritten specification detailing Personal ChatBots, lead-oriented portfolio goals, and mobile-friendly agency format',
      linkedPage: { page: 'services', serviceId: 'personal-chatbot-messaging' },
      linkedLabel: 'Inspect ChatBot Scope',
    },
    {
      id: 'blueprint-note-4',
      title: 'Agency Blueprint 04: Knowledge Base, Multi-Language & Free Audit',
      category: 'Agency Blueprints',
      location: 'Founder Architecture Notes',
      caption:
        'Platform architecture blueprint covering page interlinking, auto-detect English/Hindi, Dark theme toggle, Free Audit modal, and WhatsApp CTAs.',
      src: AGENCY_ASSETS.blueprintPage4,
      alt: 'Handwritten platform blueprint covering Knowledge Base format, English/Hindi auto-detection, Dark theme, Free Audit, and WhatsApp CTA',
      linkedPage: { page: 'services', serviceId: 'automation-workflows' },
      linkedLabel: 'Inspect Automation',
    },
  ];
}

export function getTestimonials(lang: Language): ClientTestimonial[] {
  if (lang === 'hi') {
    return [
      {
        id: 'sarah-jenkins',
        quote:
          'Shivay ने हमारी डिजिटल उपस्थिति और लीड फ़नल को पूरी तरह बदल दिया। पहली तिमाही में ही हमारे इनबाउंड ग्राहक प्रस्ताव तेज़ी से बढ़े।',
        author: 'Sarah Jenkins',
        role: 'CEO',
        company: 'TechFlow',
        outcome: 'Q1 में +165% क्वालिफाइड इनबाउंड पाइपलाइन',
        serviceArea: 'कंटेंट क्रिएशन व सोशल ग्रोथ',
        location: 'सैन फ्रांसिस्को, US',
        relatedProjectId: 'aurora-brand-content',
      },
      {
        id: 'marcus-thorne',
        quote:
          'उनके ऑटोमेशन और चैटबॉट सिस्टम ने हमारी टीम के हर हफ्ते दर्जनों मैन्युअल घंटे बचाए। अत्यंत प्रोफेशनल और परिणाम-उन्मुख एजेंसी।',
        author: 'Marcus Thorne',
        role: 'Director',
        company: 'Global Logistics Desk',
        outcome: 'लीड क्वालिफिकेशन में साप्ताहिक 42 घंटे की बचत',
        serviceArea: 'ऑटोमेशन व AI ChatBot',
        location: 'शिकागो, US',
        relatedProjectId: 'global-logistics-automation',
      },
      {
        id: 'elena-rossi',
        quote:
          'विवरणों पर सूक्ष्म ध्यान और मापने योग्य परिणाम। हमारे सबसे महत्वपूर्ण ब्रांड और वीडियो रील्स प्रोजेक्ट्स के लिए Shivay ही हमारी पहली पसंद है।',
        author: 'Elena Rossi',
        role: 'Founder',
        company: 'Creative Edge & Partners',
        outcome: 'ऑर्गेनिक व्यावसायिक पूछताछ में 3.4x वृद्धि',
        serviceArea: 'सोशल मीडिया व रील्स',
        location: 'मिलान, IT',
        relatedProjectId: 'studio-video-reels',
      },
      {
        id: 'rohit-mehta',
        quote:
          'मोबाइल पर हमारी पुरानी ई-कॉमर्स साइट धीमी थी। Shivay की वेब टीम ने पावर्ड सर्च और ऑन-पेज SEO लागू किया जिससे सीधे ऑर्गेनिक चेकआउट दोगुने से अधिक हो गए।',
        author: 'रोहित मेहता',
        role: 'Co-Founder',
        company: 'Auris Living',
        outcome: '16 सप्ताह में +184% ऑर्गेनिक चेकआउट रेवेन्यू',
        serviceArea: 'वेब एजेंसी व ऑन-पेज SEO',
        location: 'नई दिल्ली, भारत',
        relatedProjectId: 'auris-ecommerce-web',
      },
      {
        id: 'kavita-joshi',
        quote:
          'Google बिज़नेस प्रोफाइल और WhatsApp कैटलॉग सेटअप के बाद नजदीकी ग्राहकों के सीधे कॉल और WhatsApp ऑर्डर लगातार बढ़ रहे हैं। अब हर पूछताछ का तुरंत उत्तर जाता है।',
        author: 'कविता जोशी',
        role: 'Managing Partner',
        company: 'Kumaon Growth Retail',
        outcome: '6 सप्ताह में +210% लोकल मैप कॉल और WhatsApp ऑर्डर',
        serviceArea: 'WhatsApp Business व GBP',
        location: 'काशीपुर, उत्तराखंड',
        relatedProjectId: 'uttarakhand-local-commerce',
      },
      {
        id: 'arjun-nair',
        quote:
          'ब्रांड ब्रोशर, लोगो सिस्टम और मासिक कंटेंट कैलेंडर एक साथ मिलने से हमारी B2B सेल्स टीम का भरोसा कई गुना बढ़ा और प्रपोजल कन्वर्ज़न तेज़ हुआ।',
        author: 'अर्जुन नायर',
        role: 'Head of Growth',
        company: 'Aurora Sustainability',
        outcome: '90 दिनों में B2B लीड कन्वर्ज़न दर में 2.3x सुधार',
        serviceArea: 'ब्रांड पहचान व B2B कंटेंट',
        location: 'बेंगलुरु, भारत',
        relatedProjectId: 'aurora-brand-content',
      },
    ];
  }

  return [
    {
      id: 'sarah-jenkins',
      quote:
        'Shivay transformed our digital presence with their data-driven strategies. Our qualified inbound pipeline scaled exponentially within the first quarter.',
      author: 'Sarah Jenkins',
      role: 'CEO',
      company: 'TechFlow',
      outcome: '+165% qualified inbound pipeline in Q1',
      serviceArea: 'Content Strategy & Growth',
      location: 'San Francisco, US',
      relatedProjectId: 'aurora-brand-content',
    },
    {
      id: 'marcus-thorne',
      quote:
        'Their innovative approach to workflow automation and enquiry chatbots saved our operations team over 40 hours a week of manual triage.',
      author: 'Marcus Thorne',
      role: 'Director',
      company: 'Global Logistics Desk',
      outcome: '42 hours saved weekly on lead qualification',
      serviceArea: 'Automation & AI ChatBot',
      location: 'Chicago, US',
      relatedProjectId: 'global-logistics-automation',
    },
    {
      id: 'elena-rossi',
      quote:
        'Exceptional attention to detail and measurable outcomes. Shivay is the only agency we trust with our short-form video funnels and brand growth initiatives.',
      author: 'Elena Rossi',
      role: 'Founder',
      company: 'Creative Edge & Partners',
      outcome: '3.4x growth in organic commercial inquiries',
      serviceArea: 'Social Media & Reels',
      location: 'Milan, IT',
      relatedProjectId: 'studio-video-reels',
    },
    {
      id: 'rohit-mehta',
      quote:
        'Our mobile store used to lose high-intent buyers before checkout. Shivay rebuilt the storefront with powered search and on-page SEO that nearly tripled organic revenue.',
      author: 'Rohit Mehta',
      role: 'Co-Founder',
      company: 'Auris Living',
      outcome: '+184% organic checkout revenue in 16 weeks',
      serviceArea: 'Web Agency & On-Page SEO',
      location: 'New Delhi, IN',
      relatedProjectId: 'auris-ecommerce-web',
    },
    {
      id: 'kavita-joshi',
      quote:
        'Optimizing our Google Business Account alongside a structured WhatsApp service catalog turned local searches into daily calls and instant catalog orders.',
      author: 'Kavita Joshi',
      role: 'Managing Partner',
      company: 'Kumaon Growth Retail',
      outcome: '+210% local map calls & WhatsApp orders',
      serviceArea: 'WhatsApp Business & GBP',
      location: 'Kashipur, Uttarakhand',
      relatedProjectId: 'uttarakhand-local-commerce',
    },
    {
      id: 'arjun-nair',
      quote:
        'Having our brand guidelines, executive brochures, and monthly content calendar engineered under one roof gave our B2B sales team immediate credibility.',
      author: 'Arjun Nair',
      role: 'Head of Growth',
      company: 'Aurora Sustainability',
      outcome: '2.3x faster B2B proposal conversion in 90 days',
      serviceArea: 'Brand Systems & Content',
      location: 'Bengaluru, IN',
      relatedProjectId: 'aurora-brand-content',
    },
  ];
}

export function getInsights(lang: Language): InsightArticle[] {
  if (lang === 'hi') {
    return [
      {
        id: 'challenges-into-leads',
        title: 'Shivay एजेंसी व्यावसायिक चुनौतियों को ग्राहकों की लीड में कैसे बदलती है',
        author: 'Shivay Digital Kashipur',
        publishedLabel: 'नॉलेज बेस गाइड',
        readTime: '4 मिनट पठन',
        topic: 'Lead Generation',
        coverImage: AGENCY_ASSETS.teamStrategy,
        coverAlt: 'Shivay Digital काशीपुर टीम टैबलेट पर कैंपेन एनालिटिक्स की जांच करते हुए',
        excerpt:
          'कस्टमर डिस्कवरी में आने वाली छोटी-छोटी रुकावटें अक्सर सबसे बड़ी लीड जनरेशन संभावनाओं को छिपाती हैं—जानिए उन्हें हल करने की पूरी प्रक्रिया।',
        sections: [
          {
            heading: 'समस्या की पहचान: ग्राहक वेबसाइट से बिना पूछे क्यों लौटता है?',
            paragraphs: [
              'अधिकांश व्यवसाय कम लीड आने का कारण विज्ञापन बजट की कमी समझते हैं, जबकि असली समस्या स्पष्ट जानकारी, मोबाइल स्पीड और तुरंत संपर्क विकल्प की कमी होती है। जब ग्राहक किसी पेज पर आकर तुरंत सेवा, WhatsApp संपर्क या ऑडिट का रास्ता नहीं देख पाता, तो संभावित ग्राहक लौट जाता है।',
              'Shivay Digital Marketing Agency हर प्रोजेक्ट की शुरुआत आपके पूरे ग्राहक सफर (Google सर्च से WhatsApp या वेबसाइट फॉर्म तक) के फ्री ऑडिट से करती है।',
            ],
          },
          {
            heading: 'सर्च इंटेंट को ChatBot और WhatsApp ऑटोमेशन से जोड़ना',
            paragraphs: [
              'जब ऑन-पेज SEO और Google Business Profile सही ग्राहक को आपके पास लाते हैं, तब हमारे FAQ व Daily Enquiry ChatBots और WhatsApp कैटलॉग तुरंत उनकी आवश्यकता समझकर आपकी सेल्स टीम तक पहुंचाते हैं।',
            ],
          },
        ],
      },
      {
        id: 'effective-digital-marketing-strategies',
        title: 'सोशल मीडिया, कंटेंट क्रिएशन और वेब एजेंसी सेवाओं से तेज़ बिज़नेस ग्रोथ',
        author: 'Shivay Digital Kashipur',
        publishedLabel: 'नॉलेज बेस गाइड',
        readTime: '5 मिनट पठन',
        topic: 'Growth Strategy',
        coverImage: AGENCY_ASSETS.portfolioBrand,
        coverAlt: 'ब्रांड पहचान गाइडलाइंस, लोगो और कंटेंट क्रिएशन सामग्री',
        excerpt:
          'लोगो, ब्रोशर, रील्स, शॉर्ट-फॉर्म वीडियो और हाई-कन्वर्टिंग वेबसाइट का सही तालमेल कैसे आपके ब्रांड को भरोसेमंद बनाता है।',
        sections: [
          {
            heading: 'कंटेंट और डिज़ाइन से ग्राहक का पहला भरोसा जीतना',
            paragraphs: [
              'ग्राहक किसी अनजान कंपनी से खरीदने से पहले उसका लोगो, वेबसाइट, सोशल मीडिया रील्स और ब्रोशर देखता है। एक प्रोफेशनल वेबसाइट, स्पष्ट केस स्टडीज और लगातार अपडेट रहने वाले सोशल चैनल ग्राहक के संदेह को तुरंत दूर करते हैं।',
            ],
          },
          {
            heading: 'मासिक रिपोर्ट्स और पारदर्शी परिणाम',
            paragraphs: [
              'हम केवल लाइक या इम्प्रेशन नहीं गिनते—हमारी मासिक रिपोर्ट्स सीधे वेबसाइट विज़िट, Google Map कॉल्स, WhatsApp इंक्वायरी और प्राप्त प्रस्तावों पर केंद्रित होती हैं।',
            ],
          },
        ],
      },
      {
        id: 'social-media-and-seo-solutions',
        title: 'Google Business Account, WhatsApp और On-Page SEO की पूरी गाइड',
        author: 'Shivay Digital Kashipur',
        publishedLabel: 'नॉलेज बेस गाइड',
        readTime: '4 मिनट पठन',
        topic: 'Social & Search',
        coverImage: AGENCY_ASSETS.portfolioEcommerce,
        coverAlt: 'मोबाइल और डेस्कटॉप पर SEO ऑप्टिमाइज्ड ई-कॉमर्स वेबसाइट',
        excerpt:
          'बिना भारी विज्ञापन खर्च के लोकल और ऑनलाइन ग्राहक पाने के लिए GBP, WhatsApp कैटलॉग और On-Page SEO एक साथ कैसे काम करते हैं।',
        sections: [
          {
            heading: 'तीन कदम जो हर लोकल व डिजिटल व्यवसाय को तुरंत चाहिए',
            paragraphs: [
              '1. Google Business Account जिससे नजदीकी ग्राहक आपको Maps पर ढूंढें। 2. WhatsApp Business Catalog जिससे ग्राहक 1 क्लिक में आपकी सभी सेवाओं की सूची देख सकें। 3. On-Page SEO वेबसाइट जो Google सर्च से सीधे लीड जनरेट करे।',
            ],
          },
        ],
      },
      {
        id: 'chatbot-automation-playbooks',
        title: 'Daily Enquiry, FAQ और Agent ChatBots कैसे 24/7 बिक्री बढ़ाते हैं',
        author: 'Shivay Digital Kashipur',
        publishedLabel: 'नॉलेज बेस गाइड',
        readTime: '4 मिनट पठन',
        topic: 'Automation & ChatBot',
        coverImage: AGENCY_ASSETS.heroStudio,
        coverAlt: 'Shivay डिजिटल एजेंसी टीम ऑटोमेशन सिस्टम तैयार करते हुए',
        excerpt:
          'ग्राहक के हर सवाल का तुरंत जवाब देने, ऑटोमेटेड ईमेल फॉलो-अप भेजने और बिज़नेस वर्कफ़्लो को स्वचालित करने का व्यावहारिक मॉडल।',
        sections: [
          {
            heading: 'FAQ, Daily Enquiry और Automation Agent में अंतर',
            paragraphs: [
              'FAQ ChatBot ग्राहकों के सामान्य प्रश्नों (जैसे कीमत, समय और सेवा विवरण) का तुरंत उत्तर देता है। Daily Enquiry ChatBot नाम, नंबर और आवश्यकता एकत्र करता है, जबकि Automation Agent ChatBot डेटा को आपके ईमेल, शीट और WhatsApp सपोर्ट से जोड़ता है।',
            ],
          },
        ],
      },
    ];
  }

  return [
    {
      id: 'challenges-into-leads',
      title: 'How Shivay Agency Turns Client Challenges into Qualified Leads',
      author: 'Shivay Digital Kashipur',
      publishedLabel: 'Knowledge Base',
      readTime: '4 min read',
      topic: 'Lead Generation',
      coverImage: AGENCY_ASSETS.teamStrategy,
      coverAlt:
        'Shivay Digital Kashipur marketing strategists reviewing campaign analytics on a tablet and strategy notebook',
      excerpt:
        'Understand how fixing website clarity, WhatsApp routing, and search visibility unlocks predictable client inquiries without wasted spend.',
      sections: [
        {
          heading: 'Diagnosing Pipeline Friction Before Buying Media',
          paragraphs: [
            'Most businesses treat low inquiry volume as a traffic shortage when it is frequently a clarity and routing gap. When prospects land on a site on Android or desktop and cannot immediately verify service deliverables, past work, or direct WhatsApp/Audit options, high-intent visitors leave.',
            'At Shivay Digital Marketing Agency, every engagement begins with a Free Growth Audit diagnosing search indexing, Google Business discovery, mobile speed, and conversational intake.',
          ],
        },
        {
          heading: 'Connecting Search Intent to Automated Qualification',
          paragraphs: [
            'Once On-Page SEO and Social Reels bring qualified prospects in, our Daily Enquiry ChatBots and WhatsApp Business catalogs answer immediate questions and route structured client proposals straight to your team.',
          ],
        },
      ],
    },
    {
      id: 'effective-digital-marketing-strategies',
      title: 'How Content Creation, Reels & Web Apps Build Immediate Client Trust',
      author: 'Shivay Digital Kashipur',
      publishedLabel: 'Knowledge Base',
      readTime: '5 min read',
      topic: 'Growth Strategy',
      coverImage: AGENCY_ASSETS.portfolioBrand,
      coverAlt: 'Brand guidelines book, typography system, and graphic templates on desk',
      excerpt:
        'How cohesive logos, brochures, UGC video ads, and responsive business websites convert cold visitors into confident proposals.',
      sections: [
        {
          heading: 'Aligning Visual Authority With Buyer Decisions',
          paragraphs: [
            'Prospects evaluate your brand within seconds—comparing your logo, brochure PDFs, social carousels, and mobile web usability before ever submitting an inquiry. Cohesive editorial design eliminates friction across every touchpoint.',
          ],
        },
        {
          heading: 'Measuring Outcomes That Matter',
          paragraphs: [
            'Impressions alone never sustain operations. Our monthly reporting focuses on organic search growth, Google Business calls, WhatsApp inquiries, and qualified client proposals.',
          ],
        },
      ],
    },
    {
      id: 'social-media-and-seo-solutions',
      title: 'Complete Guide: Google Business Account, WhatsApp Setup & On-Page SEO',
      author: 'Shivay Digital Kashipur',
      publishedLabel: 'Knowledge Base',
      readTime: '4 min read',
      topic: 'Social & Search',
      coverImage: AGENCY_ASSETS.portfolioEcommerce,
      coverAlt: 'Responsive website displaying structured SEO catalog on laptop and smartphone',
      excerpt:
        'How combining verified local search profiles, WhatsApp service catalogs, and On-Page SEO generates daily organic leads.',
      sections: [
        {
          heading: 'Three Foundational Pillars Every Business Needs',
          paragraphs: [
            '1. A verified Google Business Account (GBP) capturing high-intent local Map searches. 2. A structured WhatsApp Business Catalog displaying packages and instant quick replies. 3. Fast mobile-first On-Page SEO pages built to capture inbound inquiries organically.',
          ],
        },
      ],
    },
    {
      id: 'chatbot-automation-playbooks',
      title: 'Daily Enquiry, FAQ & Agent ChatBots: Automating 24/7 Client Intake',
      author: 'Shivay Digital Kashipur',
      publishedLabel: 'Knowledge Base',
      readTime: '4 min read',
      topic: 'Automation & ChatBot',
      coverImage: AGENCY_ASSETS.heroStudio,
      coverAlt: 'Shivay Digital Agency team planning automation and ChatBot workflows',
      excerpt:
        'A practical breakdown of how FAQ bots, Daily Enquiry bots, and Email/WhatsApp workflows eliminate repetitive manual follow-ups.',
      sections: [
        {
          heading: 'Choosing the Right ChatBot Architecture',
          paragraphs: [
            'An FAQ ChatBot resolves pricing and timeline questions instantly; a Daily Enquiry ChatBot collects project requirements 24/7; and an Automation Agent ChatBot connects directly to email follow-ups, data sheets, and WhatsApp support.',
          ],
        },
      ],
    },
  ];
}

export function getLegalDocuments(lang: Language): Record<LegalDocument['id'], LegalDocument> {
  if (lang === 'hi') {
    return {
      privacy: {
        id: 'privacy',
        title: 'गोपनीयता नीति (Privacy Policy)',
        updated: 'जनवरी 2026 से प्रभावी',
        body: [
          'Shivay Digital Marketing Agency केवल वही संपर्क विवरण एकत्र करती है जो आप स्वेच्छा से हमारे परामर्श, फ्री ऑडिट या संपर्क फॉर्म के माध्यम से सबमिट करते हैं—जैसे आपका नाम, ईमेल, कंपनी का नाम और प्रोजेक्ट विवरण।',
          'हम इस जानकारी का उपयोग केवल आपके अनुरोधित ऑडिट, सेवा प्रस्ताव तैयार करने और संवाद करने के लिए करते हैं। हम आपका डेटा किसी तीसरे पक्ष को बेचते या साझा नहीं करते हैं।',
          'अपने डेटा से जुड़े किसी भी प्रश्न या बदलाव के लिए hello@shivayagency.com पर संपर्क करें।',
        ],
      },
      terms: {
        id: 'terms',
        title: 'सेवा की शर्तें (Terms of Service)',
        updated: 'जनवरी 2026 से प्रभावी',
        body: [
          'एजेंसी की सेवाएं—जैसे सोशल मीडिया मैनेजमेंट, कंटेंट क्रिएशन, WhatsApp सेटअप, GBP, वेब एजेंसी, SEO, ऑटोमेशन और पर्सनल ChatBot—स्पष्ट स्कोप और टाइमलाइन के आधार पर प्रदान की जाती हैं।',
          'मासिक रिटेनर, डिलीवरेबल्स और भुगतान नियम प्रत्येक क्लाइंट के अनुमोदित प्रोजेक्ट प्रस्ताव (Statement of Work) द्वारा निर्धारित होते हैं।',
        ],
      },
      cookies: {
        id: 'cookies',
        title: 'कुकी नीति (Cookie Policy)',
        updated: 'जनवरी 2026 से प्रभावी',
        body: [
          'यह वेबसाइट केवल आपकी चुनी हुई भाषा (हिंदी/अंग्रेजी) और थीम (Dark/Light Mode) की प्राथमिकता सुरक्षित रखने के लिए आवश्यक ब्राउज़र स्टोरेज का उपयोग करती है। किसी भी अवांछित थर्ड-पार्टी विज्ञापन ट्रैकर का उपयोग नहीं किया जाता।',
        ],
      },
      accessibility: {
        id: 'accessibility',
        title: 'सुगम्यता वक्तव्य (Accessibility Statement)',
        updated: 'जनवरी 2026 से प्रभावी',
        body: [
          'Shivay Digital Marketing Agency मोबाइल, एंड्रॉइड और डेस्कटॉप पर WCAG 2.1 AA पठनीयता, कीबोर्ड नेविगेशन और स्पष्ट कंट्रास्ट बनाए रखने के लिए प्रतिबद्ध है।',
          'यदि आपको वेबसाइट उपयोग करने में कोई कठिनाई आती है, तो कृपया hello@shivayagency.com या +91 92596 38078 पर संपर्क करें।',
        ],
      },
    };
  }

  return {
    privacy: {
      id: 'privacy',
      title: 'Privacy Policy',
      updated: 'Effective January 2026',
      body: [
        'Shivay Digital Marketing Agency collects only the contact details you voluntarily submit through our consultation, free audit, and inquiry forms, including your name, business email address, company name, and project notes.',
        'We use this information solely to respond to requested audits, prepare service proposals, and communicate regarding active engagements. We do not sell, rent, or broker client contact records to third parties.',
        'To request inspection, correction, or deletion of your inquiry data, write to hello@shivayagency.com.',
      ],
    },
    terms: {
      id: 'terms',
      title: 'Terms of Service',
      updated: 'Effective January 2026',
      body: [
        'Agency engagements—spanning Social Media Management, Content Creation, WhatsApp Business Setup, Google Business Account, Web Agency Services, On-Page SEO, Automation, and Personal ChatBots—follow documented diagnostic audits and implementation scopes.',
        'Ongoing retainer deliverables, timelines, and intellectual property assignments are governed by each client’s executed Statement of Work.',
      ],
    },
    cookies: {
      id: 'cookies',
      title: 'Cookie Policy',
      updated: 'Effective January 2026',
      body: [
        'This site uses essential functional browser storage strictly to remember your selected language (English / Hindi) and theme mode (Dark / Light) during your visit. No intrusive third-party behavioral ad trackers are active on this site.',
      ],
    },
    accessibility: {
      id: 'accessibility',
      title: 'Accessibility Statement',
      updated: 'Effective January 2026',
      body: [
        'Shivay Digital Marketing Agency is committed to maintaining WCAG 2.1 AA legibility, keyboard-navigable controls, Android mobile responsiveness, and reduced-motion support across all viewports.',
        'If you encounter an accessibility barrier while browsing our services or knowledge base, please reach out at hello@shivayagency.com or +91 92596 38078.',
      ],
    },
  };
}

export function getFreeAuditGuide(lang: Language): FreeAuditGuide {
  if (lang === 'hi') {
    return {
      title: 'फ्री डिजिटल ग्रोथ ऑडिट (Complete Audit Brief)',
      subtitle: 'बिना किसी शुल्क के अपनी वेबसाइट, सोशल मीडिया, Google मैप और WhatsApp ऑटोमेशन की पूरी जांच प्राप्त करें।',
      intro:
        'जैसे ही आप फ्री ऑडिट अनुरोध सबमिट करते हैं, हमारी टीम 4 मुख्य बिंदुओं पर आपके बिज़नेस का पूरा विश्लेषण तैयार करती है—ताकि आपको साफ पता चले कि ग्राहक कहां छूट रहे हैं और लीड कैसे बढ़ाएं:',
      auditPillars: [
        {
          index: '01',
          title: 'वेबसाइट, मोबाइल अनुभव और On-Page SEO जांच',
          whatWeCheck:
            'मोबाइल/एंड्रॉइड लोडिंग स्पीड, टाइटल-मेटा टैग, प्रोडक्ट सर्च, और ग्राहक लीड-कैप्चर फॉर्म की कमियों की पूरी रिपोर्ट।',
          clientBenefit: 'गूगल सर्च से अधिक ऑर्गेनिक विज़िटर और वेबसाइट से सीधी पूछताछ।',
        },
        {
          index: '02',
          title: 'Google Business Account (GBP) और लोकल विज़िबिलिटी',
          whatWeCheck:
            'आपके Google Map लिस्टिंग की कैटेगरी, लोकल कीवर्ड्स, फोटो, रिव्यू स्कोर और कॉल-बैक लिंक की जांच।',
          clientBenefit: 'आसपास के खोजने वाले ग्राहकों से सीधे फोन कॉल्स और मैप विज़िट।',
        },
        {
          index: '03',
          title: 'सोशल मीडिया रील्स, कंटेंट और ब्रांडिंग समीक्षा',
          whatWeCheck:
            'बायो, पोस्ट/कैरोसेल क्वालिटी, रील्स हुक्स, थंबनेल और मासिक कंटेंट कैलेंडर के अंतर की पहचान।',
          clientBenefit: 'दर्शकों को फॉलोअर और फिर पेड ग्राहक बनाने वाली कंटेंट रणनीति।',
        },
        {
          index: '04',
          title: 'WhatsApp Business, ऑटोमेशन और ChatBot अवसर',
          whatWeCheck:
            'कैटलॉग सेटअप, तुरंत जवाब देने की क्षमता, Daily Enquiry / FAQ ChatBot और फॉलो-अप ऑटोमेशन का आकलन।',
          clientBenefit: '24×7 तेज़ रिप्लाई और हर हफ्ते टीम के समय की भारी बचत।',
        },
      ],
      deliverablesIncluded: [
        '4-स्तरीय वीडियो/PDF ऑडिट चेकलिस्ट रिपोर्ट',
        'आपकी प्राथमिकता के अनुसार 30-दिन का एक्शन प्लान',
        'WhatsApp या ईमेल पर सीधी स्पष्ट व्याख्या (बिना किसी बाध्यता के)',
      ],
    };
  }

  return {
    title: 'Free Digital Growth Audit (Full Diagnostic Brief)',
    subtitle:
      'Get a complete, no-obligation breakdown of where your business is losing inquiries across Web, Search, Social, WhatsApp, and Automation.',
    intro:
      'Every Free Audit inspects 4 high-impact conversion pillars so you immediately understand what works, what leaks leads, and exact actions to grow client inquiries:',
    auditPillars: [
      {
        index: '01',
        title: 'Website, Android Mobile UX & On-Page SEO Check',
        whatWeCheck:
          'Mobile page speed, metadata structure, broken navigation, product/service search clarity, and lead-capture form friction.',
        clientBenefit: 'Turn existing search & ad visitors into direct consultation requests.',
      },
      {
        index: '02',
        title: 'Google Business Account (GBP) & Local Search Check',
        whatWeCheck:
          'Verified local categories, service descriptions, geotagged photos, review velocity, and local Map pack ranking.',
        clientBenefit: 'Capture high-intent local phone calls and Map directions before competitors.',
      },
      {
        index: '03',
        title: 'Social Media, Reels Hooks & Content Positioning',
        whatWeCheck:
          'Profile positioning, carousel visual hierarchy, Reels hook retention, thumbnail clarity, and bio-to-WhatsApp conversion flow.',
        clientBenefit: 'Convert passive social reach into active DMs and inbound leads.',
      },
      {
        index: '04',
        title: 'WhatsApp Business, Automation & ChatBot Readiness',
        whatWeCheck:
          'Service catalog clarity, instant greeting & quick replies, FAQ/Daily Enquiry ChatBot fit, and automated email follow-up gaps.',
        clientBenefit: 'Deliver 24/7 response speed and save 20–40+ hours weekly on manual triage.',
      },
    ],
    deliverablesIncluded: [
      'Complete 4-pillar diagnostic checklist tailored to your brand',
      'Prioritized 30-day implementation roadmap across relevant services',
      'Direct walkthrough delivered via WhatsApp or business email within 24 hours',
    ],
  };
}

export type PageKnowledgeKey =
  | 'home'
  | 'services'
  | 'portfolio'
  | 'gallery'
  | 'about'
  | 'contact';

export function getPageKnowledgeBase(pageKey: PageKnowledgeKey, lang: Language): KnowledgeBaseContent {
  const content: Record<Language, Record<PageKnowledgeKey, KnowledgeBaseContent>> = {
    en: {
      home: {
        kicker: 'Agency Knowledge Base · Platform Overview',
        heading: 'How Shivay Digital Agency Solves Everyday Business Growth Bottlenecks',
        whatThisPageIs:
          'Welcome to Shivay Growth Studio (Daily Solutions Agency). Everything on this platform is structured so business owners immediately see our 8 service pillars, inspect real outcomes in our Portfolio & Gallery, run a Free Growth Audit, or connect instantly on WhatsApp.',
        problemsSolved: [
          {
            problem: 'Scattered online presence with zero consistent leads',
            solution: 'Unified Social Media Reels, On-Page SEO, Google Business Profile & fast Web Apps.',
          },
          {
            problem: 'Slow manual replies on WhatsApp, DMs & website forms',
            solution: 'Automated WhatsApp Catalogs, Email Follow-Ups & 24/7 Personal/Agent ChatBots.',
          },
          {
            problem: 'Clients unsure which service fits their current stage',
            solution: 'Clear Problem-to-Outcome Portfolio & free 4-pillar Growth Audit breakdown.',
          },
        ],
        relatedArticleIds: ['challenges-into-leads', 'social-media-and-seo-solutions'],
      },
      services: {
        kicker: 'Service Knowledge Base · Scope & Clarity',
        heading: 'Understanding All 8 Service Pillars & Client Problems Solved',
        whatThisPageIs:
          'Each service on this page maps directly to concrete business bottlenecks—from daily social content and creative design assets to Google Business setup, full Web Agency builds, and automated Agent ChatBots.',
        problemsSolved: [
          {
            problem: 'Need complete branding, courses, UGC ads, brochures & blogs',
            solution: 'Content Creation Studio builds unified design systems, AI avatars & digital collateral.',
          },
          {
            problem: 'Missing local phone calls and messy manual WhatsApp chats',
            solution: 'Google Business Account (GBP) + WhatsApp Business Catalog with instant quick replies.',
          },
          {
            problem: 'Visitors leave website without submitting contact details',
            solution: 'Web Agency Services with AI Lead Capture, Powered Search & Personal ChatBots.',
          },
        ],
        relatedArticleIds: ['effective-digital-marketing-strategies', 'chatbot-automation-playbooks'],
      },
      portfolio: {
        kicker: 'Portfolio Knowledge Base · Lead Proof',
        heading: 'How Every Case Study Helps Clients Evaluate Real ROI',
        whatThisPageIs:
          'Our Portfolio is organized by service discipline—Web & E-Commerce, Brand & Content, Video & Reels, WhatsApp & Google Business, and Automation & ChatBots—showing the exact challenge, agency implementation, and measurable result.',
        problemsSolved: [
          {
            problem: 'Hard to judge agency capability from vague mockups',
            solution: 'Every project shows real KPI lift (+184% revenue, +165% leads, 42 hrs/wk saved).',
          },
          {
            problem: 'Need clarity on which services match your industry',
            solution: 'Filter across all 5 disciplines and jump directly into any project’s recommended scope.',
          },
        ],
        relatedArticleIds: ['challenges-into-leads', 'effective-digital-marketing-strategies'],
      },
      gallery: {
        kicker: 'Gallery Knowledge Base · Visual Proof & Blueprints',
        heading: 'Inside Our Studio Workspace, Official Emblem & Planning Blueprints',
        whatThisPageIs:
          'Browse full-size production imagery from our studio loft, Kashipur growth hub, official SHIVAY GROWTH STUDIO crest, client deliverables, and the original handwritten agency architecture blueprints.',
        problemsSolved: [
          {
            problem: 'Want to verify real team production workflow before partnering',
            solution: 'Inspect studio photography, camera rigs, team reviews, and full-size planning blueprints.',
          },
          {
            problem: 'Need easy navigation across visual proof and services',
            solution: 'Every gallery frame links straight to its live case study or service specification.',
          },
        ],
        relatedArticleIds: ['effective-digital-marketing-strategies', 'social-media-and-seo-solutions'],
      },
      about: {
        kicker: 'Agency Knowledge Base · Mission & Delivery',
        heading: 'Kashipur Roots, Transparent Execution & Bilingual Client Access',
        whatThisPageIs:
          'Shivay Digital Marketing Agency combines dedicated strategy from Kashipur, Uttarakhand with global execution standards—delivering mobile-friendly, multilingual, measurable marketing systems built to generate client proposals.',
        problemsSolved: [
          {
            problem: 'Agencies that speak jargon without clear business outcomes',
            solution: 'Plain-language bilingual (English & Hindi) strategy tied directly to leads and hours saved.',
          },
          {
            problem: 'Lack of ongoing technical & content support after launch',
            solution: 'Integrated maintenance, monthly performance reports, and responsive WhatsApp support.',
          },
        ],
        relatedArticleIds: ['challenges-into-leads', 'chatbot-automation-playbooks'],
      },
      contact: {
        kicker: 'Contact Knowledge Base · Next Steps',
        heading: 'What Happens When You Contact Us or Request a Free Audit',
        whatThisPageIs:
          'Whether you submit our structured inquiry form, open a Free Growth Audit, or message us directly on WhatsApp, our team reviews your channels within 1 business day with clear next steps.',
        problemsSolved: [
          {
            problem: 'Waiting weeks just to receive a simple project quote',
            solution: '1-business-day response SLA with tailored scope recommendations or direct WhatsApp chat.',
          },
          {
            problem: 'Unsure what details to prepare before reaching out',
            solution: 'Pick your exact service interest or launch the Free Audit guide to review our checklist.',
          },
        ],
        relatedArticleIds: ['social-media-and-seo-solutions', 'chatbot-automation-playbooks'],
      },
    },
    hi: {
      home: {
        kicker: 'एजेंसी नॉलेज बेस · संपूर्ण मार्गदर्शन',
        heading: 'Shivay डिजिटल एजेंसी व्यवसाय की रोज़मर्रा की ग्रोथ समस्याओं को कैसे हल करती है',
        whatThisPageIs:
          'Shivay Growth Studio (Daily Solutions Agency) में आपका स्वागत है। यह पूरी वेबसाइट एक आसान नॉलेज-बेस फॉर्मेट में बनाई गई है ताकि हर क्लाइंट मोबाइल या डेस्कटॉप पर सभी 8 सेवाएं, रियल पोर्टफोलियो, गैलरी, फ्री ग्रोथ ऑडिट और WhatsApp संपर्क तुरंत समझ सके।',
        problemsSolved: [
          {
            problem: 'बिखरी ऑनलाइन उपस्थिति और नियमित ग्राहक पूछताछ (Leads) की कमी',
            solution: 'सोशल मीडिया रील्स, ऑन-पेज SEO, Google बिज़नेस प्रोफाइल और तेज़ वेब ऐप्स का एकीकृत सिस्टम।',
          },
          {
            problem: 'WhatsApp, DM और वेबसाइट फॉर्म पर धीमे जवाब के कारण ग्राहक खोना',
            solution: 'WhatsApp बिज़नेस कैटलॉग, ऑटोमेटेड ईमेल फॉलो-अप और 24/7 पर्सनल/एजेंट ChatBots।',
          },
          {
            problem: 'यह तय न कर पाना कि आपके बिज़नेस के लिए कौन-सी सेवा सबसे ज़रूरी है',
            solution: 'स्पष्ट पोर्टफोलियो केस स्टडी और होम पेज पर उपलब्ध 4-स्तरीय फ्री डिजिटल ग्रोथ ऑडिट।',
          },
        ],
        relatedArticleIds: ['challenges-into-leads', 'social-media-and-seo-solutions'],
      },
      services: {
        kicker: 'सेवा नॉलेज बेस · कार्यक्षेत्र और लाभ',
        heading: 'सभी 8 सेवा स्तंभ: कौन-सी सेवा आपके किस ग्राहक की समस्या हल करती है',
        whatThisPageIs:
          'इस पेज पर दी गई हर सेवा किसी ठोस व्यावसायिक समस्या को हल करती है—चाहे वह रोज़ाना की रील्स और कंटेंट क्रिएशन हो, Google बिज़नेस रैंकिंग हो, आधुनिक ई-कॉमर्स वेबसाइट हो या स्वचालित ChatBot सिस्टम।',
        problemsSolved: [
          {
            problem: 'ब्रांड लोगो, ब्रोशर, कोर्स, UGC विज्ञापन और ब्लॉग सामग्री की कमी',
            solution: 'कंटेंट क्रिएशन स्टूडियो आपको एकसमान लोगो, ब्रोशर, AI अवतार और डिजिटल प्रोडक्ट तैयार करके देता है।',
          },
          {
            problem: 'लोकल ग्राहकों के फोन कॉल न आना और WhatsApp चैट अव्यवस्थित रहना',
            solution: 'Google बिज़नेस अकाउंट (GBP) + प्रोडक्ट कैटलॉग और क्विक रिप्लाई के साथ WhatsApp बिज़नेस।',
          },
          {
            problem: 'वेबसाइट विज़िटर्स का बिना पूछताछ किए बाहर निकल जाना',
            solution: 'AI लीड कैप्चर, पावर्ड सर्च और पर्सनल ChatBot से लैस वेब एजेंसी सेवाएं।',
          },
        ],
        relatedArticleIds: ['effective-digital-marketing-strategies', 'chatbot-automation-playbooks'],
      },
      portfolio: {
        kicker: 'पोर्टफोलियो नॉलेज बेस · वास्तविक परिणाम',
        heading: 'प्रत्येक प्रोजेक्ट केस स्टडी क्लाइंट को सही निर्णय लेने में कैसे मदद करती है',
        whatThisPageIs:
          'हमारा पोर्टफोलियो सभी 5 प्रमुख क्षेत्रों (वेब व ई-कॉमर्स, ब्रांड व कंटेंट, वीडियो व रील्स, WhatsApp व Google बिज़नेस, तथा ऑटोमेशन व ChatBot) के वास्तविक परिणाम, समस्या और समाधान को दर्शाता है।',
        problemsSolved: [
          {
            problem: 'केवल डिज़ाइन देखकर एजेंसी की वास्तविक क्षमता का अंदाज़ा न लग पाना',
            solution: 'हर केस स्टडी में स्पष्ट आंकड़े (+184% बिक्री, +165% लीड्स, 42 घंटे/सप्ताह बचत) दिए गए हैं।',
          },
          {
            problem: 'अपने उद्योग से मिलते-जुलते उदाहरण और संबंधित सेवा को ढूंढना',
            solution: 'फ़िल्टर बटन से श्रेणी चुनें और 1 क्लिक में उसी सेवा के प्रस्ताव पेज पर जाएं।',
          },
        ],
        relatedArticleIds: ['challenges-into-leads', 'effective-digital-marketing-strategies'],
      },
      gallery: {
        kicker: 'गैलरी नॉलेज बेस · स्टूडियो और ब्लूप्रिंट्स',
        heading: 'स्टूडियो वर्कस्पेस, आधिकारिक लोगो और एजेंसी प्लानिंग ब्लूप्रिंट्स',
        whatThisPageIs:
          'यहां आप हमारी टीम, काशीपुर रणनीतिक सत्र, आधिकारिक SHIVAY GROWTH STUDIO प्रतीक चिन्ह, क्लाइंट प्रोजेक्ट्स और हमारी एजेंसी के मूल प्लानिंग ब्लूप्रिंट नोट्स को फुल-साइज़ में देख सकते हैं।',
        problemsSolved: [
          {
            problem: 'जुड़ने से पहले एजेंसी के वास्तविक काम और कार्यशैली को देखना',
            solution: 'स्टूडियो फोटो, वीडियो रिग, टीम एनालिटिक्स और हस्तलिखित ब्लूप्रिंट्स का पारदर्शी प्रदर्शन।',
          },
          {
            problem: 'किसी भी विज़ुअल से सीधे उससे जुड़ी सेवा या प्रोजेक्ट तक पहुंचना',
            solution: 'हर गैलरी कार्ड सीधे संबंधित केस स्टडी या सेवा पेज से जुड़ा हुआ है।',
          },
        ],
        relatedArticleIds: ['effective-digital-marketing-strategies', 'social-media-and-seo-solutions'],
      },
      about: {
        kicker: 'एजेंसी नॉलेज बेस · कार्यप्रणाली',
        heading: 'काशीपुर से वैश्विक डिलीवरी: पारदर्शी परिणाम और द्विभाषी अनुभव',
        whatThisPageIs:
          'Shivay Digital Marketing Agency काशीपुर (उत्तराखंड) की समर्पित रणनीति को आधुनिक वेब इंजीनियरिंग और ऑटोमेशन के साथ जोड़ती है—ताकि हर क्लाइंट अपनी पसंदीदा भाषा (हिंदी या अंग्रेजी) में सब कुछ आसानी से समझ सके।',
        problemsSolved: [
          {
            problem: 'कठिन तकनीकी शब्दावली वाली एजेंसियां जिनसे वास्तविक लाभ समझ न आए',
            solution: 'सरल हिंदी और अंग्रेजी दोनों भाषाओं में स्पष्ट योजना, मासिक रिपोर्ट्स और मापने योग्य लीड्स।',
          },
          {
            problem: 'वेबसाइट या अभियान शुरू होने के बाद सपोर्ट न मिलना',
            solution: 'नियमित वेबसाइट मेंटेनेंस, मासिक प्रदर्शन रिपोर्ट और सीधा WhatsApp सहयोग।',
          },
        ],
        relatedArticleIds: ['challenges-into-leads', 'chatbot-automation-playbooks'],
      },
      contact: {
        kicker: 'संपर्क नॉलेज बेस · अगले कदम',
        heading: 'संपर्क या फ्री ऑडिट अनुरोध भेजने के बाद आगे की प्रक्रिया',
        whatThisPageIs:
          'चाहे आप हमारा प्रोजेक्ट फॉर्म भरें, होम पेज से फ्री ग्रोथ ऑडिट चुनें या सीधे WhatsApp पर मैसेज करें—हमारी टीम 1 कार्यदिवस के भीतर स्पष्ट समाधान और प्रस्ताव के साथ आपसे संपर्क करती है।',
        problemsSolved: [
          {
            problem: 'साधारण प्रोजेक्ट कोटेशन के लिए हफ्तों इंतज़ार करना पड़ना',
            solution: '1 कार्यदिवस में ईमेल या WhatsApp पर त्वरित प्रतिक्रिया और स्पष्ट स्कोप।',
          },
          {
            problem: 'बातचीत शुरू करने से पहले किन बातों की जांच करनी चाहिए यह पता न होना',
            solution: 'सेवा चयन सूची या फ्री ऑडिट गाइड की सहायता से अपनी प्राथमिकता आसानी से चुनें।',
          },
        ],
        relatedArticleIds: ['social-media-and-seo-solutions', 'chatbot-automation-playbooks'],
      },
    },
  };

  return content[lang][pageKey];
}
