// Web3Forms delivers submissions to the inbox the access key was created for.
// The key is a public alias for that inbox, not a secret.
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = 'a1defc99-83d2-4fbb-95a5-867773880e12';

export async function sendWebsiteForm(subject: string, fields: Record<string, string>): Promise<void> {
  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject,
      from_name: 'Tesseracton website',
      ...fields,
    }),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.success) throw new Error('Submission failed');
}
