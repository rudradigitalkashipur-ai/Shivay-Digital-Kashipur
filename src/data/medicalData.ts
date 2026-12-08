export interface MedicalDepartment {
  id: string;
  nameEn: string;
  nameHi: string;
  descriptionEn: string;
  descriptionHi: string;
  icon: string;
}

export interface MedicalDoctor {
  id: string;
  name: string;
  qualifications: string;
  specializationEn: string;
  specializationHi: string;
  departmentId: string;
  timingsEn: string;
  timingsHi: string;
  consultationFee: number;
  image: string;
}

export interface LabTest {
  id: string;
  nameEn: string;
  nameHi: string;
  category: string;
  price: number;
  sampleTypeEn: string;
  sampleTypeHi: string;
  turnaroundEn: string;
  turnaroundHi: string;
  descriptionEn: string;
  descriptionHi: string;
}

export interface PharmacyItem {
  id: string;
  nameEn: string;
  nameHi: string;
  category: string;
  price: number;
  prescriptionRequired: boolean;
  inStock: boolean;
  dosageEn: string;
  dosageHi: string;
}

export interface MedicalAppointment {
  id: string;
  clinicId: string;
  patientName: string;
  mobile: string;
  doctorId: string;
  departmentId: string;
  date: string;
  time: string;
  patientType: 'New' | 'Existing';
  status: 'Pending' | 'Confirmed' | 'Cancelled';
  notes?: string;
  createdAt: string;
}

export interface ClinicTenant {
  id: string;
  name: string;
  taglineEn: string;
  taglineHi: string;
  addressEn: string;
  addressHi: string;
  phone: string;
  email: string;
  emergencyPhone: string;
  visitingHoursEn: string;
  visitingHoursHi: string;
}

export const MOCK_CLINIC: ClinicTenant = {
  id: 'shivay-med-kashipur',
  name: 'Shivay Medical AI & Multispecialty Clinic',
  taglineEn: 'Advanced AI-Powered Healthcare & Receptionist Support',
  taglineHi: 'उन्नत AI-संचालित स्वास्थ्य सेवा और रिसेप्शनिस्ट सहायता',
  addressEn: 'Civil Lines, Near Main Chowk, Kashipur, Uttarakhand 244713',
  addressHi: 'सिविल लाइन्स, मुख्य चौक के पास, काशीपुर, उत्तराखंड 244713',
  phone: '+91 73024 51931',
  email: 'care@shivaymedical.ai',
  emergencyPhone: '108 / +91 92596 38078',
  visitingHoursEn: 'Mon - Sat: 8:00 AM - 9:00 PM, Sun: 9:00 AM - 2:00 PM',
  visitingHoursHi: 'सोम - शनि: सुबह 8:00 - रात्रि 9:00, रवि: सुबह 9:00 - दोपहर 2:00',
};

export const MOCK_DEPARTMENTS: MedicalDepartment[] = [
  {
    id: 'dept-general',
    nameEn: 'General Medicine & Family Practice',
    nameHi: 'सामान्य चिकित्सा एवं परिवार परामर्श',
    descriptionEn: 'Comprehensive diagnostics, fever, seasonal infections, and chronic disease management.',
    descriptionHi: 'व्यापक निदान, बुखार, मौसमी संक्रमण और पुरानी बीमारियों का प्रबंधन।',
    icon: 'Stethoscope',
  },
  {
    id: 'dept-cardio',
    nameEn: 'Cardiology & BP Clinic',
    nameHi: 'हृदय रोग एवं रक्तचाप क्लिनिक',
    descriptionEn: 'ECG, blood pressure profiling, heart checkups, and preventive cardiology.',
    descriptionHi: 'ECG, ब्लड प्रेशर प्रोफाइलिंग, हृदय जांच और निवारक कार्डियोलॉजी।',
    icon: 'HeartPulse',
  },
  {
    id: 'dept-pediatrics',
    nameEn: 'Pediatrics & Vaccination',
    nameHi: 'बाल रोग एवं टीकाकरण',
    descriptionEn: 'Child healthcare, growth monitoring, developmental checks, and complete immunization.',
    descriptionHi: 'बाल स्वास्थ्य देखभाल, विकास निगरानी, और संपूर्ण टीकाकरण।',
    icon: 'Baby',
  },
  {
    id: 'dept-ortho',
    nameEn: 'Orthopedics & Physiotherapy',
    nameHi: 'हड्डी रोग एवं फिजियोथेरेपी',
    descriptionEn: 'Joint pain, arthritis care, fracture management, and rehabilitation therapy.',
    descriptionHi: 'जोड़ों का दर्द, गठिया देखभाल, फ्रैक्चर प्रबंधन और पुनर्वास थेरेपी।',
    icon: 'Bone',
  },
  {
    id: 'dept-gyne',
    nameEn: 'Obstetrics & Gynecology',
    nameHi: 'प्रसूति एवं स्त्री रोग',
    descriptionEn: 'Prenatal care, maternity counseling, women wellness, and reproductive health.',
    descriptionHi: 'प्रसव पूर्व देखभाल, मातृत्व परामर्श, महिला स्वास्थ्य और प्रजनन स्वास्थ्य।',
    icon: 'UserCheck',
  },
];

export const MOCK_DOCTORS: MedicalDoctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. R. K. Sharma, MBBS, MD',
    qualifications: 'MBBS (AIIMS Delhi), MD - General Medicine',
    specializationEn: 'Senior General Physician & Diabetologist',
    specializationHi: 'वरिष्ठ जनरल फिजीशियन एवं डायबिटीज विशेषज्ञ',
    departmentId: 'dept-general',
    timingsEn: 'Mon - Sat: 9:00 AM - 2:00 PM, 5:00 PM - 8:00 PM',
    timingsHi: 'सोम - शनि: सुबह 9:00 - दोपहर 2:00, शाम 5:00 - रात 8:00',
    consultationFee: 500,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'doc-2',
    name: 'Dr. Sunita Aggarwal, DM',
    qualifications: 'MBBS, MD, DM - Cardiology (PGI)',
    specializationEn: 'Consultant Cardiologist & Hypertension Specialist',
    specializationHi: 'सलाहकार हृदय रोग विशेषज्ञ एवं उच्च रक्तचाप विशेषज्ञ',
    departmentId: 'dept-cardio',
    timingsEn: 'Mon, Wed, Fri: 10:00 AM - 3:00 PM',
    timingsHi: 'सोम, बुध, शुक्र: सुबह 10:00 - दोपहर 3:00',
    consultationFee: 800,
    image: 'https://images.unsplash.com/photo-1594824813576-92a013d2f232?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'doc-3',
    name: 'Dr. Amitabh Verma, DCH',
    qualifications: 'MBBS, DCH - Pediatrics',
    specializationEn: 'Child Specialist & Neonatologist',
    specializationHi: 'बाल एवं नवजात शिशु रोग विशेषज्ञ',
    departmentId: 'dept-pediatrics',
    timingsEn: 'Tue - Sat: 11:00 AM - 4:00 PM',
    timingsHi: 'मंगल - शनि: सुबह 11:00 - शाम 4:00',
    consultationFee: 500,
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'doc-4',
    name: 'Dr. Priya N. Roy, MS',
    qualifications: 'MBBS, MS - Orthopedic Surgery',
    specializationEn: 'Joint Replacement & Spine Surgeon',
    specializationHi: 'जोड़ प्रत्यारोपण एवं रीढ़ की हड्डी के सर्जन',
    departmentId: 'dept-ortho',
    timingsEn: 'Mon, Thu, Sat: 2:00 PM - 7:00 PM',
    timingsHi: 'सोम, गुरु, शनि: दोपहर 2:00 - शाम 7:00',
    consultationFee: 700,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
  },
];

export const MOCK_LAB_TESTS: LabTest[] = [
  {
    id: 'lab-1',
    nameEn: 'Complete Blood Count (CBC with ESR)',
    nameHi: 'पूर्ण रक्त गणना (CBC)',
    category: 'Hematology',
    price: 350,
    sampleTypeEn: 'Venous Blood (2ml)',
    sampleTypeHi: 'नस का खून (2 मि.ली.)',
    turnaroundEn: '6 Hours',
    turnaroundHi: '6 घंटे',
    descriptionEn: 'Evaluates overall health and detects disorders such as anemia, infection, and leukemia.',
    descriptionHi: 'समग्र स्वास्थ्य का मूल्यांकन करता है और एनीमिया, संक्रमण जैसी विकारों का पता लगाता है।',
  },
  {
    id: 'lab-2',
    nameEn: 'Advanced Diabetes Profile (Fasting Sugar + HbA1c)',
    nameHi: 'डायबिटीज प्रोफाइल (Fasting Sugar + HbA1c)',
    category: 'Biochemistry',
    price: 650,
    sampleTypeEn: 'Fasting Blood Sample',
    sampleTypeHi: 'खाली पेट रक्त का नमूना',
    turnaroundEn: '12 Hours',
    turnaroundHi: '12 घंटे',
    descriptionEn: 'Measures average blood glucose levels over the past 3 months for diabetic monitoring.',
    descriptionHi: 'पिछले 3 महीनों में औसत रक्त शर्करा के स्तर को मापता है।',
  },
  {
    id: 'lab-3',
    nameEn: 'Thyroid Function Test (T3, T4, TSH)',
    nameHi: 'थायराइड फ़ंक्शन टेस्ट (T3, T4, TSH)',
    category: 'Hormones',
    price: 750,
    sampleTypeEn: 'Blood Serum',
    sampleTypeHi: 'रक्त सीरम',
    turnaroundEn: '24 Hours',
    turnaroundHi: '24 घंटे',
    descriptionEn: 'Assesses thyroid gland function for metabolism, fatigue, and weight regulation.',
    descriptionHi: 'मेटाबोलिज्म, थकान और वजन नियंत्रण के लिए थायराइड ग्रंथि के कार्य का आकलन करता है।',
  },
  {
    id: 'lab-4',
    nameEn: 'Liver Function Test (LFT)',
    nameHi: 'लिवर फ़ंक्शन टेस्ट (LFT)',
    category: 'Biochemistry',
    price: 600,
    sampleTypeEn: 'Blood Serum',
    sampleTypeHi: 'रक्त सीरम',
    turnaroundEn: '12 Hours',
    turnaroundHi: '12 घंटे',
    descriptionEn: 'Checks liver health, enzymes, bilirubin, and protein levels.',
    descriptionHi: 'लिवर के स्वास्थ्य, एंजाइमों, बिलीरुबिन और प्रोटीन के स्तर की जांच करता है।',
  },
];

export const MOCK_PHARMACY: PharmacyItem[] = [
  {
    id: 'med-1',
    nameEn: 'Paracetamol 650mg (Dolo 650)',
    nameHi: 'पैरासिटामोल 650mg (Dolo 650)',
    category: 'Pain & Fever',
    price: 32,
    prescriptionRequired: false,
    inStock: true,
    dosageEn: '1 tablet 3 times daily after food if fever/pain persists',
    dosageHi: 'बुखार/दर्द होने पर भोजन के बाद दिन में 3 बार 1 गोली',
  },
  {
    id: 'med-2',
    nameEn: 'Pantoprazole 40mg (Pan-40)',
    nameHi: 'पैंटोप्राजोल 40mg (Pan-40)',
    category: 'Gastric & Acidity',
    price: 85,
    prescriptionRequired: true,
    inStock: true,
    dosageEn: '1 tablet in the morning empty stomach',
    dosageHi: 'सुबह खाली पेट 1 गोली',
  },
  {
    id: 'med-3',
    nameEn: 'Amoxicillin & Clavulanic Acid 625mg',
    nameHi: 'अमॉक्सिसिलिन और क्लावुलैनिक एसिड 625mg',
    category: 'Antibiotics',
    price: 195,
    prescriptionRequired: true,
    inStock: true,
    dosageEn: 'As prescribed by physician (Strictly with Rx)',
    dosageHi: 'चिकित्सक के निर्देशानुसार (केवल पर्चे के साथ)',
  },
  {
    id: 'med-4',
    nameEn: 'Multivitamin & Antioxidant Capsules',
    nameHi: 'मल्टीविटामिन और एंटीऑक्सीडेंट कैप्सूल',
    category: 'Wellness',
    price: 150,
    prescriptionRequired: false,
    inStock: true,
    dosageEn: '1 capsule daily after breakfast',
    dosageHi: 'नाश्ते के बाद रोजाना 1 कैप्सूल',
  },
];
