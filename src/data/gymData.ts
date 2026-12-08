export interface GymMembershipPlan {
  id: string;
  nameEn: string;
  nameHi: string;
  duration: 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly';
  price: number;
  facilities: string[];
}

export interface GymAdmissionRequest {
  id: string;
  fullName: string;
  mobile: string;
  planId: string;
  joiningDate: string;
  goal: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  createdAt: string;
}

export interface GymMember {
  id: string;
  fullName: string;
  mobile: string;
  planName: string;
  startDate: string;
  expiryDate: string;
  status: 'Active' | 'Expiring Soon' | 'Expired';
}

export const GYM_BRAND = {
  name: 'Shivay Fitness Club',
  taglineEn: 'Elite Fitness Training & AI Coaching Platform',
  taglineHi: 'उत्कृष्ट फिटनेस ट्रेनिंग और AI कोचिंग प्लेटफॉर्म',
  address: 'Civil Lines, Near Main Stadium, Kashipur, Uttarakhand 244713',
  phone: '+91 73024 51931',
  whatsappNumber: '917302451931',
  email: 'fitness@shivaygrowth.studio',
  timings: 'Mon - Sat: 5:30 AM - 10:00 PM, Sun: 7:00 AM - 12:00 PM',
};

export const INITIAL_GYM_PLANS: GymMembershipPlan[] = [
  {
    id: 'plan-monthly',
    nameEn: 'Monthly Standard',
    nameHi: 'मासिक स्टैंडर्ड प्लान',
    duration: 'Monthly',
    price: 1499,
    facilities: ['Gym Floor Access', 'Cardio & Weights', 'Locker Room'],
  },
  {
    id: 'plan-quarterly',
    nameEn: 'Quarterly Pro',
    nameHi: 'क्वाटरली प्रो (3 महीने)',
    duration: 'Quarterly',
    price: 3999,
    facilities: ['Full Gym Access', '1 Personal Trainer Session', 'Diet Consultation', 'Steam Bath'],
  },
  {
    id: 'plan-half',
    nameEn: 'Half-Yearly Elite',
    nameHi: 'छमाही एलीट (6 महीने)',
    duration: 'Half-Yearly',
    price: 6999,
    facilities: ['Full Access', 'Monthly Fitness Assessment', 'Diet & Nutrition Plan', 'Guest Passes (2)'],
  },
  {
    id: 'plan-yearly',
    nameEn: 'Annual VIP Mastery',
    nameHi: 'वार्षिक वीआईपी मास्टर (12 महीने)',
    duration: 'Yearly',
    price: 11999,
    facilities: ['VIP Full Access', 'Dedicated PT Coach', 'Customized Diet & Workout AI', 'Locker & Steam Access'],
  },
];

export const WORKOUT_TEMPLATES = [
  {
    id: 'wk-1',
    category: 'Beginner',
    titleEn: 'Full Body Foundation (Beginner)',
    titleHi: 'फुल बॉडी फाउंडेशन (शुरुआती)',
    duration: '45 mins',
    exercises: ['Bodyweight Squats (3x12)', 'Push-ups on Knees (3x10)', 'Dumbbell Rows (3x12)', 'Plank Hold (3x30s)'],
  },
  {
    id: 'wk-2',
    category: 'Intermediate',
    titleEn: 'Upper Body Hypertrophy (Intermediate)',
    titleHi: 'अपर बॉडी हाइपरट्रॉफी (मध्यवर्ती)',
    duration: '60 mins',
    exercises: ['Bench Press (4x10)', 'Lat Pulldown (4x12)', 'Overhead Shoulder Press (3x10)', 'Bicep Curls & Tricep Pushdowns (3x15)'],
  },
];
