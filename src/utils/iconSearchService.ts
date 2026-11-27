import type { PresetAppItem } from '../components/BrandIcons';

export interface DiscoveredIconResult extends PresetAppItem {
  sourceType: 'local_vector' | 'google_hd' | 'simple_icons' | 'duckduckgo' | 'generated';
  sourceLabel: string;
}

// Brand metadata directory mapping keywords to official domains, primary colors, and categories
export const BRAND_DIRECTORY: Record<
  string,
  {
    name: string;
    domain: string;
    url: string;
    category: 'Communication' | 'Productivity' | 'AI & Dev' | 'Social & Media' | 'Design & Tools';
    color: string;
    simpleIconSlug?: string;
    defaultProfiles: { label: string; color: string }[];
  }
> = {
  twitter: {
    name: 'Twitter (Classic)',
    domain: 'twitter.com',
    url: 'https://twitter.com',
    category: 'Social & Media',
    color: '#1DA1F2',
    simpleIconSlug: 'twitter',
    defaultProfiles: [
      { label: '@personal_handle', color: '#1DA1F2' },
      { label: '@company_news', color: '#06B6D4' },
    ],
  },
  x: {
    name: 'X (Twitter)',
    domain: 'x.com',
    url: 'https://x.com',
    category: 'Social & Media',
    color: '#FFFFFF',
    simpleIconSlug: 'x',
    defaultProfiles: [
      { label: 'Personal Feed', color: '#94A3B8' },
      { label: 'Brand Channel', color: '#3B82F6' },
    ],
  },
  facebook: {
    name: 'Facebook',
    domain: 'facebook.com',
    url: 'https://facebook.com',
    category: 'Social & Media',
    color: '#1877F2',
    simpleIconSlug: 'facebook',
    defaultProfiles: [
      { label: 'Personal Friends & Family', color: '#1877F2' },
      { label: 'Business Page & Ads Manager', color: '#3B82F6' },
    ],
  },
  instagram: {
    name: 'Instagram',
    domain: 'instagram.com',
    url: 'https://www.instagram.com',
    category: 'Social & Media',
    color: '#E1306C',
    simpleIconSlug: 'instagram',
    defaultProfiles: [
      { label: 'Personal Photo Feed', color: '#EC4899' },
      { label: 'Creator Studio / Brand Account', color: '#F59E0B' },
    ],
  },
  tiktok: {
    name: 'TikTok',
    domain: 'tiktok.com',
    url: 'https://www.tiktok.com',
    category: 'Social & Media',
    color: '#00F2FE',
    simpleIconSlug: 'tiktok',
    defaultProfiles: [
      { label: 'Personal FYP', color: '#00F2FE' },
      { label: 'Creator Account', color: '#FE2C55' },
    ],
  },
  threads: {
    name: 'Threads',
    domain: 'threads.net',
    url: 'https://www.threads.net',
    category: 'Social & Media',
    color: '#FFFFFF',
    simpleIconSlug: 'threads',
    defaultProfiles: [
      { label: 'Personal Profile', color: '#94A3B8' },
      { label: 'Brand Profile', color: '#3B82F6' },
    ],
  },
  bluesky: {
    name: 'Bluesky',
    domain: 'bsky.app',
    url: 'https://bsky.app',
    category: 'Social & Media',
    color: '#0285FF',
    simpleIconSlug: 'bluesky',
    defaultProfiles: [
      { label: 'Personal (@user.bsky.social)', color: '#0285FF' },
      { label: 'Custom Domain (@company.com)', color: '#38BDF8' },
    ],
  },
  linkedin: {
    name: 'LinkedIn',
    domain: 'linkedin.com',
    url: 'https://www.linkedin.com',
    category: 'Design & Tools',
    color: '#0A66C2',
    simpleIconSlug: 'linkedin',
    defaultProfiles: [
      { label: 'Executive Professional Profile', color: '#0A66C2' },
      { label: 'Talent & Recruiting Manager', color: '#10B981' },
    ],
  },
  youtube: {
    name: 'YouTube',
    domain: 'youtube.com',
    url: 'https://youtube.com',
    category: 'Social & Media',
    color: '#FF0000',
    simpleIconSlug: 'youtube',
    defaultProfiles: [
      { label: 'Personal Watchlist & Subs', color: '#EF4444' },
      { label: 'Creator Channel Studio', color: '#3B82F6' },
    ],
  },
  spotify: {
    name: 'Spotify Web',
    domain: 'spotify.com',
    url: 'https://open.spotify.com',
    category: 'Social & Media',
    color: '#1DB954',
    simpleIconSlug: 'spotify',
    defaultProfiles: [
      { label: 'Personal Daily Mix', color: '#10B981' },
      { label: 'Family Duo / Shared Plan', color: '#06B6D4' },
    ],
  },
  netflix: {
    name: 'Netflix',
    domain: 'netflix.com',
    url: 'https://www.netflix.com',
    category: 'Social & Media',
    color: '#E50914',
    simpleIconSlug: 'netflix',
    defaultProfiles: [
      { label: 'Personal Profile', color: '#EF4444' },
      { label: 'Shared Family Profile', color: '#8B5CF6' },
    ],
  },
  uber: {
    name: 'Uber',
    domain: 'uber.com',
    url: 'https://m.uber.com',
    category: 'Productivity',
    color: '#000000',
    simpleIconSlug: 'uber',
    defaultProfiles: [
      { label: 'Personal Rides & Eats', color: '#3B82F6' },
      { label: 'Uber for Business Corporate', color: '#10B981' },
    ],
  },
  airbnb: {
    name: 'Airbnb',
    domain: 'airbnb.com',
    url: 'https://www.airbnb.com',
    category: 'Productivity',
    color: '#FF5A5F',
    simpleIconSlug: 'airbnb',
    defaultProfiles: [
      { label: 'Guest Vacation Booking', color: '#FF5A5F' },
      { label: 'Host Dashboard & Listings', color: '#F59E0B' },
    ],
  },
  zoom: {
    name: 'Zoom Web',
    domain: 'zoom.us',
    url: 'https://zoom.us',
    category: 'Communication',
    color: '#2D8CFF',
    simpleIconSlug: 'zoom',
    defaultProfiles: [
      { label: 'Client Video Meetings', color: '#2D8CFF' },
      { label: 'Internal Team Standups', color: '#06B6D4' },
    ],
  },
  slack: {
    name: 'Slack',
    domain: 'slack.com',
    url: 'https://app.slack.com',
    category: 'Communication',
    color: '#ECB22E',
    simpleIconSlug: 'slack',
    defaultProfiles: [
      { label: 'Startup Workspace (HQ)', color: '#ECB22E' },
      { label: 'Client Collaboration Hub', color: '#F59E0B' },
    ],
  },
  discord: {
    name: 'Discord',
    domain: 'discord.com',
    url: 'https://discord.com/app',
    category: 'Communication',
    color: '#5865F2',
    simpleIconSlug: 'discord',
    defaultProfiles: [
      { label: 'Community / Gamer Handle', color: '#5865F2' },
      { label: 'Dev Server Admin', color: '#3B82F6' },
    ],
  },
  telegram: {
    name: 'Telegram Web',
    domain: 'telegram.org',
    url: 'https://web.telegram.org',
    category: 'Communication',
    color: '#229ED9',
    simpleIconSlug: 'telegram',
    defaultProfiles: [
      { label: 'Personal Telegram (@handle)', color: '#229ED9' },
      { label: 'Work Channel Admin', color: '#3B82F6' },
    ],
  },
  whatsapp: {
    name: 'WhatsApp Web',
    domain: 'whatsapp.com',
    url: 'https://web.whatsapp.com',
    category: 'Communication',
    color: '#25D366',
    simpleIconSlug: 'whatsapp',
    defaultProfiles: [
      { label: 'Personal Number (+1 555-0192)', color: '#25D366' },
      { label: 'Business Hotline (+1 555-0841)', color: '#F59E0B' },
    ],
  },
  chatgpt: {
    name: 'ChatGPT',
    domain: 'chatgpt.com',
    url: 'https://chatgpt.com',
    category: 'AI & Dev',
    color: '#10A37F',
    simpleIconSlug: 'openai',
    defaultProfiles: [
      { label: 'Personal Plus Account', color: '#10A37F' },
      { label: 'Team Work Workspace', color: '#3B82F6' },
    ],
  },
  claude: {
    name: 'Claude AI',
    domain: 'claude.ai',
    url: 'https://claude.ai',
    category: 'AI & Dev',
    color: '#D97706',
    simpleIconSlug: 'anthropic',
    defaultProfiles: [
      { label: 'Pro Personal Account', color: '#D97706' },
      { label: 'Enterprise Projects', color: '#8B5CF6' },
    ],
  },
  gemini: {
    name: 'Google Gemini',
    domain: 'gemini.google.com',
    url: 'https://gemini.google.com',
    category: 'AI & Dev',
    color: '#4E80EE',
    simpleIconSlug: 'google',
    defaultProfiles: [
      { label: 'user.personal@gmail.com', color: '#4E80EE' },
      { label: 'work.corp@google.com', color: '#10B981' },
    ],
  },
  perplexity: {
    name: 'Perplexity AI',
    domain: 'perplexity.ai',
    url: 'https://www.perplexity.ai',
    category: 'AI & Dev',
    color: '#20B2AA',
    simpleIconSlug: 'perplexity',
    defaultProfiles: [
      { label: 'Pro Research Desk', color: '#20B2AA' },
      { label: 'Quick Query User', color: '#3B82F6' },
    ],
  },
  github: {
    name: 'GitHub',
    domain: 'github.com',
    url: 'https://github.com',
    category: 'AI & Dev',
    color: '#FFFFFF',
    simpleIconSlug: 'github',
    defaultProfiles: [
      { label: 'Personal Open Source (@user)', color: '#94A3B8' },
      { label: 'Work Enterprise Organization', color: '#3B82F6' },
    ],
  },
  gitlab: {
    name: 'GitLab',
    domain: 'gitlab.com',
    url: 'https://gitlab.com',
    category: 'AI & Dev',
    color: '#FC6D26',
    simpleIconSlug: 'gitlab',
    defaultProfiles: [
      { label: 'Personal Repositories', color: '#FC6D26' },
      { label: 'Enterprise CI/CD Pipelines', color: '#8B5CF6' },
    ],
  },
  vercel: {
    name: 'Vercel',
    domain: 'vercel.com',
    url: 'https://vercel.com',
    category: 'AI & Dev',
    color: '#FFFFFF',
    simpleIconSlug: 'vercel',
    defaultProfiles: [
      { label: 'Hobby Deployments', color: '#94A3B8' },
      { label: 'Production Enterprise Team', color: '#3B82F6' },
    ],
  },
  supabase: {
    name: 'Supabase',
    domain: 'supabase.com',
    url: 'https://supabase.com/dashboard',
    category: 'AI & Dev',
    color: '#3ECF8E',
    simpleIconSlug: 'supabase',
    defaultProfiles: [
      { label: 'Production DB Cluster', color: '#3ECF8E' },
      { label: 'Staging / Local Emulators', color: '#F59E0B' },
    ],
  },
  notion: {
    name: 'Notion',
    domain: 'notion.so',
    url: 'https://www.notion.so',
    category: 'Productivity',
    color: '#FFFFFF',
    simpleIconSlug: 'notion',
    defaultProfiles: [
      { label: 'Life Dashboard & Notes', color: '#94A3B8' },
      { label: 'Team Wiki & Roadmap', color: '#3B82F6' },
    ],
  },
  figma: {
    name: 'Figma',
    domain: 'figma.com',
    url: 'https://www.figma.com',
    category: 'Design & Tools',
    color: '#F24E1E',
    simpleIconSlug: 'figma',
    defaultProfiles: [
      { label: 'Personal UI/UX Portfolio', color: '#EC4899' },
      { label: 'Design System Enterprise', color: '#3B82F6' },
    ],
  },
  canva: {
    name: 'Canva',
    domain: 'canva.com',
    url: 'https://www.canva.com',
    category: 'Design & Tools',
    color: '#00C4CC',
    simpleIconSlug: 'canva',
    defaultProfiles: [
      { label: 'Social Graphics (Pro)', color: '#00C4CC' },
      { label: 'Brand Templates Team', color: '#8B5CF6' },
    ],
  },
  stripe: {
    name: 'Stripe',
    domain: 'stripe.com',
    url: 'https://dashboard.stripe.com',
    category: 'Design & Tools',
    color: '#635BFF',
    simpleIconSlug: 'stripe',
    defaultProfiles: [
      { label: 'Live Production Payments', color: '#635BFF' },
      { label: 'Test Mode Sandbox', color: '#F59E0B' },
    ],
  },
  paypal: {
    name: 'PayPal',
    domain: 'paypal.com',
    url: 'https://www.paypal.com',
    category: 'Design & Tools',
    color: '#00457C',
    simpleIconSlug: 'paypal',
    defaultProfiles: [
      { label: 'Personal Wallet', color: '#00457C' },
      { label: 'Merchant Business Account', color: '#0079C1' },
    ],
  },
  shopify: {
    name: 'Shopify',
    domain: 'shopify.com',
    url: 'https://admin.shopify.com',
    category: 'Design & Tools',
    color: '#96BF48',
    simpleIconSlug: 'shopify',
    defaultProfiles: [
      { label: 'Store 1 (Retail E-Commerce)', color: '#96BF48' },
      { label: 'Store 2 (Wholesale B2B)', color: '#3B82F6' },
    ],
  },
  amazon: {
    name: 'Amazon',
    domain: 'amazon.com',
    url: 'https://www.amazon.com',
    category: 'Design & Tools',
    color: '#FF9900',
    simpleIconSlug: 'amazon',
    defaultProfiles: [
      { label: 'Personal Prime Orders', color: '#FF9900' },
      { label: 'Seller Central Dashboard', color: '#3B82F6' },
    ],
  },
  apple: {
    name: 'Apple iCloud',
    domain: 'icloud.com',
    url: 'https://www.icloud.com',
    category: 'Productivity',
    color: '#A2AAAD',
    simpleIconSlug: 'apple',
    defaultProfiles: [
      { label: 'personal.appleid@icloud.com', color: '#A2AAAD' },
      { label: 'developer@apple.corp', color: '#3B82F6' },
    ],
  },
  dropbox: {
    name: 'Dropbox',
    domain: 'dropbox.com',
    url: 'https://www.dropbox.com',
    category: 'Productivity',
    color: '#0061FF',
    simpleIconSlug: 'dropbox',
    defaultProfiles: [
      { label: 'Personal Cloud Files', color: '#0061FF' },
      { label: 'Business Team Folder', color: '#10B981' },
    ],
  },
  adobe: {
    name: 'Adobe Creative Cloud',
    domain: 'adobe.com',
    url: 'https://creativecloud.adobe.com',
    category: 'Design & Tools',
    color: '#FF0000',
    simpleIconSlug: 'adobe',
    defaultProfiles: [
      { label: 'All Apps Photography / Video', color: '#FF0000' },
      { label: 'Enterprise Design Assets', color: '#3B82F6' },
    ],
  },
};

/**
 * Normalizes input string to a clean domain candidate
 */
export function extractDomainFromQuery(query: string): { domain: string; cleanName: string } {
  const clean = query.trim().toLowerCase();

  // If directly entered a URL
  if (/^https?:\/\//i.test(clean) || clean.includes('.')) {
    try {
      const url = clean.startsWith('http') ? clean : `https://${clean}`;
      const parsed = new URL(url);
      const host = parsed.hostname.replace(/^www\./, '');
      const name = host.split('.')[0];
      return {
        domain: host,
        cleanName: name.charAt(0).toUpperCase() + name.slice(1),
      };
    } catch {
      // fallback
    }
  }

  // Check known directory first
  if (BRAND_DIRECTORY[clean]) {
    return {
      domain: BRAND_DIRECTORY[clean].domain,
      cleanName: BRAND_DIRECTORY[clean].name,
    };
  }

  // Common keyword prefix/suffix stripping (e.g. "twitter app" -> "twitter")
  const stripped = clean
    .replace(/\b(app|web|online|login|site|portal|dashboard)\b/g, '')
    .trim()
    .replace(/[^a-z0-9]/g, '');

  if (BRAND_DIRECTORY[stripped]) {
    return {
      domain: BRAND_DIRECTORY[stripped].domain,
      cleanName: BRAND_DIRECTORY[stripped].name,
    };
  }

  const guessedDomain = `${stripped || clean}.com`;
  const guessedName = (stripped || clean).charAt(0).toUpperCase() + (stripped || clean).slice(1);
  return { domain: guessedDomain, cleanName: guessedName };
}

/**
 * Generates official Google high-resolution (128x128) favicon URL for any domain
 */
export function getGoogleFaviconUrl(domain: string, size: number = 128): string {
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=${size}`;
}

/**
 * Generates DuckDuckGo favicon URL for fallback
 */
export function getDuckDuckGoFaviconUrl(domain: string): string {
  return `https://icons.duckduckgo.com/ip3/${encodeURIComponent(domain)}.ico`;
}

/**
 * Generates Simple Icons official SVG URL from CDN
 */
export function getSimpleIconsSvgUrl(slug: string): string {
  const cleanSlug = slug.toLowerCase().replace(/[^a-z0-9]/g, '');
  return `https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/${cleanSlug}.svg`;
}

/**
 * Performs universal brand icon discovery simulation over 3 seconds
 * Resolves with authentic local presets and dynamically fetched online brand assets
 */
export async function perform3SecondIconSearch(
  query: string,
  localPresets: PresetAppItem[],
  onProgress?: (progress: number, stageText: string) => void
): Promise<DiscoveredIconResult[]> {
  const cleanQ = query.toLowerCase().trim();
  if (!cleanQ) return [];

  const { domain, cleanName } = extractDomainFromQuery(cleanQ);
  const matchedBrand = BRAND_DIRECTORY[cleanQ] || Object.values(BRAND_DIRECTORY).find((b) =>
    b.name.toLowerCase().includes(cleanQ) || b.domain.toLowerCase().includes(cleanQ)
  );

  const brandColor = matchedBrand?.color || '#3B82F6';
  const targetUrl = matchedBrand?.url || `https://${domain}`;
  const category = matchedBrand?.category || 'Social & Media';

  // 3-Second Progressive Timer Simulation
  const totalDuration = 2800; // ~2.8s
  const interval = 100;
  let elapsed = 0;

  await new Promise<void>((resolve) => {
    const timer = setInterval(() => {
      elapsed += interval;
      const progress = Math.min(100, Math.round((elapsed / totalDuration) * 100));

      let stage = `Scanning brand icon databases for "${cleanQ}"...`;
      if (progress > 30 && progress <= 70) {
        stage = `Fetching official high-definition icon assets from ${domain}...`;
      } else if (progress > 70) {
        stage = `Verifying authentic multi-account vectors for ${cleanName}...`;
      }

      onProgress?.(progress, stage);

      if (elapsed >= totalDuration) {
        clearInterval(timer);
        resolve();
      }
    }, interval);
  });

  const results: DiscoveredIconResult[] = [];

  // 1. Check local preset matches first (High-fidelity SVGs)
  const localMatches = localPresets.filter((item) =>
    item.name.toLowerCase().includes(cleanQ) ||
    item.id.toLowerCase().includes(cleanQ) ||
    item.url.toLowerCase().includes(cleanQ) ||
    (cleanQ === 'twitter' && (item.id === 'x_twitter' || item.name.toLowerCase().includes('twitter')))
  );

  localMatches.forEach((match) => {
    results.push({
      ...match,
      sourceType: 'local_vector',
      sourceLabel: 'Local Vector Icon',
    });
  });

  // 2. Add Google 128px HD Favicon (Works for any website worldwide!)
  const googleHdUrl = getGoogleFaviconUrl(domain, 128);
  results.push({
    id: `discovered_google_${cleanQ}_${Date.now()}`,
    name: `${cleanName} (HD Web Icon)`,
    url: targetUrl,
    category,
    color: brandColor,
    iconUrl: googleHdUrl,
    sourceType: 'google_hd',
    sourceLabel: 'Google 128px HD Favicon',
    defaultProfiles: matchedBrand?.defaultProfiles || [
      { label: 'Personal Account', color: brandColor },
      { label: 'Work / Team Profile', color: '#10B981' },
    ],
  });

  // 3. Add Simple Icons CDN Official SVG if slug available
  const simpleSlug = matchedBrand?.simpleIconSlug || cleanQ.replace(/[^a-z0-9]/g, '');
  if (simpleSlug) {
    const simpleSvg = getSimpleIconsSvgUrl(simpleSlug);
    results.push({
      id: `discovered_cdn_${cleanQ}_${Date.now()}`,
      name: `${cleanName} (Official Vector)`,
      url: targetUrl,
      category,
      color: brandColor,
      iconUrl: simpleSvg,
      sourceType: 'simple_icons',
      sourceLabel: 'Official Brand Vector (CDN)',
      defaultProfiles: matchedBrand?.defaultProfiles || [
        { label: 'Primary Account', color: brandColor },
        { label: 'Secondary Profile', color: '#F59E0B' },
      ],
    });
  }

  // 4. Add DuckDuckGo Direct Domain Icon
  results.push({
    id: `discovered_ddg_${cleanQ}_${Date.now()}`,
    name: `${cleanName} (Direct Domain)`,
    url: targetUrl,
    category,
    color: brandColor,
    iconUrl: getDuckDuckGoFaviconUrl(domain),
    sourceType: 'duckduckgo',
    sourceLabel: 'Domain .ico Asset',
    defaultProfiles: matchedBrand?.defaultProfiles || [
      { label: 'Account #1', color: brandColor },
      { label: 'Account #2', color: '#8B5CF6' },
    ],
  });

  return results;
}
