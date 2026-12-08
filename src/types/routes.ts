import { type LegalDocument } from '../data/agencyData';

export type AppRoute =
  | { page: 'home' }
  | { page: 'services'; serviceId?: string }
  | { page: 'portfolio' }
  | { page: 'project'; projectId: string }
  | { page: 'gallery' }
  | { page: 'about' }
  | { page: 'blog' }
  | { page: 'post'; articleId: string }
  | { page: 'contact'; serviceId?: string }
  | { page: 'legal'; docId: LegalDocument['id'] }
  | { page: 'bakery' }
  | { page: 'medical' }
  | { page: 'gym' };

export function parseHashRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#/, '').trim();
  if (!cleaned || cleaned === '/') {
    return { page: 'home' };
  }

  const [pathPart, queryPart] = cleaned.split('?');
  const segments = pathPart.split('/').filter(Boolean);

  if (segments[0] === 'services') {
    const params = new URLSearchParams(queryPart || '');
    const serviceId = params.get('service') || undefined;
    return { page: 'services', serviceId };
  }

  if (segments[0] === 'portfolio') {
    if (segments[1]) {
      return { page: 'project', projectId: segments[1] };
    }
    return { page: 'portfolio' };
  }

  if (segments[0] === 'gallery') {
    return { page: 'gallery' };
  }

  if (segments[0] === 'about') {
    return { page: 'about' };
  }

  if (segments[0] === 'blog') {
    if (segments[1]) {
      return { page: 'post', articleId: segments[1] };
    }
    return { page: 'blog' };
  }

  if (segments[0] === 'contact') {
    const params = new URLSearchParams(queryPart || '');
    const serviceId = params.get('service') || undefined;
    return { page: 'contact', serviceId };
  }

  if (segments[0] === 'legal') {
    const docId = segments[1] as LegalDocument['id'] | undefined;
    if (
      docId === 'privacy' ||
      docId === 'terms' ||
      docId === 'cookies' ||
      docId === 'accessibility'
    ) {
      return { page: 'legal', docId };
    }
    return { page: 'legal', docId: 'privacy' };
  }

  if (segments[0] === 'bakery') {
    return { page: 'bakery' };
  }

  if (segments[0] === 'medical') {
    return { page: 'medical' };
  }

  if (segments[0] === 'gym') {
    return { page: 'gym' };
  }

  return { page: 'home' };
}

export function buildHashUrl(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'services':
      return route.serviceId
        ? `#/services?service=${encodeURIComponent(route.serviceId)}`
        : '#/services';
    case 'portfolio':
      return '#/portfolio';
    case 'project':
      return `#/portfolio/${encodeURIComponent(route.projectId)}`;
    case 'gallery':
      return '#/gallery';
    case 'about':
      return '#/about';
    case 'blog':
      return '#/blog';
    case 'post':
      return `#/blog/${encodeURIComponent(route.articleId)}`;
    case 'contact':
      return route.serviceId
        ? `#/contact?service=${encodeURIComponent(route.serviceId)}`
        : '#/contact';
    case 'legal':
      return `#/legal/${encodeURIComponent(route.docId)}`;
    case 'bakery':
      return '#/bakery';
    case 'medical':
      return '#/medical';
    case 'gym':
      return '#/gym';
  }
}

export function navigateTo(route: AppRoute) {
  window.location.hash = buildHashUrl(route);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
