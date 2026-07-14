const fallbackSiteUrl = 'https://tesseracton.com';

export function getSiteUrl(): URL {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!configuredUrl) {
    return new URL(fallbackSiteUrl);
  }

  const absoluteUrl = /^https?:\/\//i.test(configuredUrl)
    ? configuredUrl
    : `https://${configuredUrl}`;

  try {
    return new URL(absoluteUrl);
  } catch {
    return new URL(fallbackSiteUrl);
  }
}
