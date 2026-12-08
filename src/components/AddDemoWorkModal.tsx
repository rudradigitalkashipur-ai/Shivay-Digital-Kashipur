import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { ImagePlus, Link2, Plus, Save, Trash2, X } from 'lucide-react';
import type { PortfolioCategory, PortfolioProject } from '../data/agencyData';
import { usePreferences } from '../context/PreferencesContext';
import { sanitizeExternalUrl, useDemoWork } from '../context/DemoWorkContext';

interface AddDemoWorkModalProps {
  open: boolean;
  onClose: () => void;
  editingProject?: PortfolioProject | null;
}

const CATEGORIES: PortfolioCategory[] = [
  'Web & E-Commerce',
  'Brand & Content',
  'Video & Reels',
  'WhatsApp & Google Business',
  'Automation & ChatBot',
];

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 1000;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(typeof reader.result === 'string' ? reader.result : '');
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error('Could not decode image'));
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      } else {
        reject(new Error('Invalid file data'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export function AddDemoWorkModal({ open, onClose, editingProject }: AddDemoWorkModalProps) {
  const { language } = usePreferences();
  const { addDemoWork, updateDemoWork } = useDemoWork();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<PortfolioCategory>('Web & E-Commerce');
  const [client, setClient] = useState('');
  const [industry, setIndustry] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [demoHtml, setDemoHtml] = useState('');
  const [image, setImage] = useState('');
  const [metricValue, setMetricValue] = useState('');
  const [metricLabel, setMetricLabel] = useState('');
  const [timeframe, setTimeframe] = useState('2026');
  const [summary, setSummary] = useState('');
  const [deliverablesText, setDeliverablesText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (editingProject) {
      setTitle(editingProject.title);
      setCategory(editingProject.category);
      setClient(editingProject.client);
      setIndustry(editingProject.industry);
      setDemoUrl(editingProject.demoUrl || '');
      setDemoHtml(editingProject.demoHtml || '');
      setImage(editingProject.image);
      setMetricValue(editingProject.metricValue);
      setMetricLabel(editingProject.metricLabel);
      setTimeframe(editingProject.timeframe);
      setSummary(editingProject.summary);
      setDeliverablesText(editingProject.deliverables.join(', '));
    } else {
      setTitle('');
      setCategory('Web & E-Commerce');
      setClient('');
      setIndustry('');
      setDemoUrl('');
      setDemoHtml('');
      setImage('');
      setMetricValue('');
      setMetricLabel('');
      setTimeframe('2026');
      setSummary('');
      setDeliverablesText('');
    }
    setError(null);
  }, [open, editingProject]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const dataUrl = await compressImageFile(file);
      setImage(dataUrl);
    } catch {
      setError(
        language === 'hi'
          ? 'यह इमेज लोड नहीं हो सकी। कृपया दूसरी इमेज चुनें।'
          : 'Unable to load this image file. Please choose another image.'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError(
        language === 'hi'
          ? 'कृपया अपने डेमो प्रोजेक्ट का नाम लिखें।'
          : 'Please enter a title for your demo project.'
      );
      return;
    }
    if (!summary.trim() || summary.trim().length < 8) {
      setError(
        language === 'hi'
          ? 'कृपया प्रोजेक्ट का कम से कम 8 अक्षरों का विवरण लिखें।'
          : 'Please enter a brief project summary (at least 8 characters).'
      );
      return;
    }
    if (demoUrl.trim() && !sanitizeExternalUrl(demoUrl)) {
      setError(
        language === 'hi'
          ? 'कृपया एक वैध डेमो लिंक (https://...) दर्ज करें।'
          : 'Please enter a valid demo link (https://...).'
      );
      return;
    }

    const deliverables = deliverablesText
      .split(/[\n,]+/)
      .map((item) => item.trim())
      .filter(Boolean);

    const payload = {
      title,
      category,
      client,
      industry,
      summary,
      solution: summary,
      challenge: '',
      metricValue,
      metricLabel,
      timeframe,
      image,
      demoUrl,
      demoHtml,
      deliverables,
    };

    if (editingProject) {
      updateDemoWork(editingProject.id, payload);
    } else {
      addDemoWork(payload);
    }
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        editingProject
          ? language === 'hi'
            ? 'डेमो वर्क संपादित करें'
            : 'Edit Demo Work'
          : language === 'hi'
          ? 'अपना डेमो वर्क जोड़ें'
          : 'Add My Demo Work'
      }
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl my-auto max-h-[90vh] overflow-y-auto bg-white dark:bg-[#121212] text-[#0A0A0A] dark:text-[#F5F5F5] border border-neutral-300 dark:border-[#333333] rounded-card shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-[#121212]/95 backdrop-blur-sm border-b border-neutral-200 dark:border-[#2A2A2A]">
          <div>
            <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
              {language === 'hi'
                ? 'पोर्टफोलियो शोकेस · लोकल सेव'
                : 'Portfolio Showcase · Saved in Browser'}
            </p>
            <h2 className="font-display text-lg sm:text-xl font-bold">
              {editingProject
                ? language === 'hi'
                  ? 'डेमो वर्क अपडेट करें'
                  : 'Edit Demo Work'
                : language === 'hi'
                ? 'अपना बनाया हुआ डेमो वर्क जोड़ें'
                : 'Add Your Own Demo Work'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'hi' ? 'विंडो बंद करें' : 'Close dialog'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-control text-neutral-600 dark:text-[#A3A3A3] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] hover:bg-neutral-100 dark:hover:bg-[#222222] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="demo-title" className="block text-xs font-semibold mb-1.5">
                {language === 'hi' ? 'प्रोजेक्ट / डेमो का नाम *' : 'Demo Project Title *'}
              </label>
              <input
                id="demo-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  language === 'hi'
                    ? 'उदा. यश क्लॉथ हाउस ऑनलाइन स्टोर डेमो'
                    : 'e.g. Yash Cloth House Storefront Demo'
                }
                className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-control focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="demo-category" className="block text-xs font-semibold mb-1.5">
                {language === 'hi' ? 'सर्विस कैटेगरी' : 'Category'}
              </label>
              <select
                id="demo-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as PortfolioCategory)}
                className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-control focus:border-accent focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="demo-client" className="block text-xs font-semibold mb-1.5">
                {language === 'hi' ? 'क्लाइंट / ब्रांड नाम' : 'Client / Brand Name'}
              </label>
              <input
                id="demo-client"
                type="text"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                placeholder={language === 'hi' ? 'उदा. सेल्फ डेमो प्रोजेक्ट' : 'e.g. Yash Cloth House'}
                className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-control focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="demo-industry" className="block text-xs font-semibold mb-1.5">
                {language === 'hi' ? 'इंडस्ट्री / प्रकार' : 'Industry / Type'}
              </label>
              <input
                id="demo-industry"
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder={language === 'hi' ? 'उदा. रिटेल, सैलून, जिम' : 'e.g. Retail Apparel'}
                className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-control focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="demo-url" className="block text-xs font-semibold mb-1.5">
                {language === 'hi'
                  ? 'लाइव डेमो लिंक (वेबसाइट / रील / यूट्यूब)'
                  : 'Live Demo Link (Website / Reel / Video)'}
              </label>
              <div className="relative">
                <Link2
                  className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="demo-url"
                  type="url"
                  value={demoUrl}
                  onChange={(e) => setDemoUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-control focus:border-accent focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Image Upload or URL */}
          <div className="p-4 rounded-card bg-neutral-50 dark:bg-[#171717] border border-neutral-200 dark:border-[#2E2E2E] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold">
                {language === 'hi' ? 'डेमो स्क्रीनशॉट / इमेज' : 'Demo Screenshot / Cover Image'}
              </span>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors cursor-pointer">
                <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {uploading
                    ? language === 'hi'
                      ? 'लोड हो रहा है...'
                      : 'Loading...'
                    : language === 'hi'
                    ? 'डिवाइस से इमेज अपलोड करें'
                    : 'Upload From Device'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="sr-only"
                />
              </label>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder={
                  language === 'hi'
                    ? 'या किसी इमेज का URL पेस्ट करें (वैकल्पिक)'
                    : 'Or paste an image URL (optional)'
                }
                className="flex-1 px-3 py-2 text-xs bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-control focus:border-accent focus:outline-none"
              />
              {image && (
                <button
                  type="button"
                  onClick={() => setImage('')}
                  aria-label={language === 'hi' ? 'इमेज हटाएं' : 'Clear image'}
                  className="inline-flex items-center justify-center p-2 text-xs text-neutral-600 dark:text-[#B8B8B8] border border-neutral-300 dark:border-[#3A3A3A] rounded-control hover:border-accent cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {image && (
              <div className="aspect-video max-h-40 w-full overflow-hidden rounded-control border border-neutral-200 dark:border-[#2E2E2E] bg-neutral-100 dark:bg-[#0A0A0A]">
                <img
                  src={image}
                  alt={title || 'Demo preview'}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label htmlFor="demo-metric-val" className="block text-xs font-semibold mb-1.5">
                {language === 'hi' ? 'परिणाम / हाइलाइट' : 'Result / Highlight'}
              </label>
              <input
                id="demo-metric-val"
                type="text"
                value={metricValue}
                onChange={(e) => setMetricValue(e.target.value)}
                placeholder={language === 'hi' ? 'उदा. +3x लीड्स / Live' : 'e.g. Live Demo / +3x'}
                className="w-full px-3.5 py-2 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-control focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="demo-metric-lbl" className="block text-xs font-semibold mb-1.5">
                {language === 'hi' ? 'मेट्रिक लेबल' : 'Metric Label'}
              </label>
              <input
                id="demo-metric-lbl"
                type="text"
                value={metricLabel}
                onChange={(e) => setMetricLabel(e.target.value)}
                placeholder={language === 'hi' ? 'उदा. मोबाइल वेबसाइट' : 'e.g. Storefront Build'}
                className="w-full px-3.5 py-2 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-control focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="demo-timeframe" className="block text-xs font-semibold mb-1.5">
                {language === 'hi' ? 'साल / अवधि' : 'Year / Duration'}
              </label>
              <input
                id="demo-timeframe"
                type="text"
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                placeholder="2026"
                className="w-full px-3.5 py-2 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-control focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="demo-summary" className="block text-xs font-semibold mb-1.5">
              {language === 'hi' ? 'प्रोजेक्ट विवरण *' : 'What This Demo Shows *'}
            </label>
            <textarea
              id="demo-summary"
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder={
                language === 'hi'
                  ? 'बताएं कि आपने इस डेमो में क्या बनाया और यह क्लाइंट को कैसे मदद करता है...'
                  : 'Describe what you built in this demo and how it helps clients...'
              }
              className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-control focus:border-accent focus:outline-none resize-none"
            />
          </div>

          <div>
            <label htmlFor="demo-deliverables" className="block text-xs font-semibold mb-1.5">
              {language === 'hi'
                ? 'मुख्य फीचर्स (कॉमा से अलग लिखें)'
                : 'Included Features (comma-separated)'}
            </label>
            <input
              id="demo-deliverables"
              type="text"
              value={deliverablesText}
              onChange={(e) => setDeliverablesText(e.target.value)}
              placeholder={
                language === 'hi'
                  ? 'WhatsApp ऑर्डर बटन, मोबाइल-फर्स्ट डिज़ाइन, SEO सेटअप'
                  : 'WhatsApp Order Flow, Mobile-First UI, Fast Page Speed'
              }
              className="w-full px-3.5 py-2 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-control focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="demo-html" className="block text-xs font-semibold mb-1.5">
              {language === 'hi'
                ? 'कस्टम HTML डेमो कोड (वैकल्पिक — अगर आपके पास HTML फाइल/कोड है)'
                : 'Custom HTML Demo Code (optional — paste standalone HTML widget/page)'}
            </label>
            <textarea
              id="demo-html"
              rows={3}
              value={demoHtml}
              onChange={(e) => setDemoHtml(e.target.value)}
              placeholder="<!doctype html><html>...</html>"
              className="w-full px-3.5 py-2 font-mono text-xs bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-control focus:border-accent focus:outline-none resize-y"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
              {error}
            </p>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium border border-neutral-300 dark:border-[#404040] hover:border-accent rounded-control transition-colors cursor-pointer"
            >
              {language === 'hi' ? 'रद्द करें' : 'Cancel'}
            </button>
            <button
              type="submit"
              disabled={uploading}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors cursor-pointer disabled:opacity-60"
            >
              {editingProject ? (
                <Save className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Plus className="w-4 h-4" aria-hidden="true" />
              )}
              <span>
                {editingProject
                  ? language === 'hi'
                    ? 'डेमो अपडेट करें'
                    : 'Save Changes'
                  : language === 'hi'
                  ? 'पोर्टफोलियो में जोड़ें'
                  : 'Add to Portfolio'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
