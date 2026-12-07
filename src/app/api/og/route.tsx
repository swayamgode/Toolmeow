import { ImageResponse } from 'next/og';
import type { NextRequest } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get('title') || 'Free Browser Tools — Fast, Private, Zero Uploads').slice(0, 90);
  const subtitle = (searchParams.get('subtitle') || '100% Client-Side • Zero Uploads • Instant Execution').slice(0, 100);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #EEF2FF 0%, #FAF5FF 50%, #FCE7F3 100%)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                background: '#111116',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
                fontWeight: 800,
              }}
            >
              TM
            </div>
            <div style={{ fontSize: '34px', fontWeight: 800, color: '#0B0B0F', letterSpacing: '-0.02em' }}>
              ToolMeow<span style={{ color: '#4F46E5' }}>.</span>
            </div>
          </div>

          <div
            style={{
              padding: '10px 22px',
              borderRadius: '999px',
              background: '#DCFCE7',
              color: '#166534',
              fontSize: '20px',
              fontWeight: 700,
            }}
          >
            Runs Locally in Browser
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '1020px' }}>
          <div
            style={{
              fontSize: title.length > 48 ? '52px' : '64px',
              fontWeight: 800,
              color: '#0B0B0F',
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: '26px', fontWeight: 500, color: '#4B5563' }}>
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '2px solid rgba(11,11,15,0.08)',
            paddingTop: '24px',
            fontSize: '22px',
            color: '#4F46E5',
            fontWeight: 700,
          }}
        >
          <span>www.toolmeow.in</span>
          <span style={{ color: '#5B5B66', fontWeight: 600 }}>46+ Free Private Tools</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
