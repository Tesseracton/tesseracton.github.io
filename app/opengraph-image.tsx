import { ImageResponse } from 'next/og';

export const alt = 'Tesseracton regulated compute and infrastructure compliance';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Rendered once at build time for the static export.
export const dynamic = 'force-static';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: 'center',
        background: 'radial-gradient(circle at 70% 20%, #1e3a8a 0%, #0f172a 35%, #07090e 75%)',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'sans-serif',
        height: '100%',
        justifyContent: 'center',
        padding: '80px',
        textAlign: 'center',
        width: '100%',
      }}
    >
      <div style={{ color: '#38bdf8', display: 'flex', fontSize: 28, fontWeight: 700, letterSpacing: 6, marginBottom: 28 }}>
        TESSERACTON
      </div>
      <div style={{ display: 'flex', fontSize: 64, fontWeight: 800, lineHeight: 1.08, maxWidth: 1000 }}>
        Cryptographic proof for regulated compute
      </div>
      <div style={{ color: '#94a3b8', display: 'flex', fontSize: 28, marginTop: 32 }}>
        Continuous hardware attestation · Infrastructure compliance · Confidential AI
      </div>
    </div>,
    size,
  );
}
