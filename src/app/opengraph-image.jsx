import { ImageResponse } from 'next/og';

export const alt = 'TOTAL SPORTS — Live Sports Auction & Broadcast Platform';
export const size = {
  width: 1200,
  height: 630
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 64px',
          background: 'linear-gradient(135deg, #070A0F 0%, #0F172A 55%, #1A2233 100%)',
          color: '#FFFFFF',
          fontFamily: 'sans-serif'
        }}
      >
        {/* Top Row: Shield Brand + Live Pill */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '58px',
                height: '58px',
                borderRadius: '16px',
                background: '#0F172A',
                border: '3px solid #D9F94D',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
                fontWeight: 800,
                color: '#D9F94D'
              }}
            >
              TS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', fontSize: '28px', fontWeight: 800, letterSpacing: '1px' }}>
                TOTAL&nbsp;<span style={{ color: '#D9F94D' }}>SPORTS</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '2px',
                  color: '#94A3B8',
                  textTransform: 'uppercase'
                }}
              >
                AUCTION PLATFORM
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '10px 20px',
              borderRadius: '999px',
              background: '#D9F94D',
              color: '#0F172A',
              fontSize: '16px',
              fontWeight: 800,
              letterSpacing: '1px'
            }}
          >
            LIVE AUCTION &amp; PROJECTOR
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '980px' }}>
          <div
            style={{
              display: 'flex',
              fontSize: '60px',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-1px'
            }}
          >
            Clubs, bidding, and live broadcast together.
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '26px',
              color: '#CBD5E1',
              lineHeight: 1.4
            }}
          >
            Real-time club purse tracking, 1200px broadcast player cards, 11s/7s/5s formations,
            and synced dual-screen stage projector.
          </div>
        </div>

        {/* Bottom Feature Pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {['Live Auction Console', 'Dual-Screen Projector', 'Card Studio', 'Squad Formations'].map(
            (item) => (
              <div
                key={item}
                style={{
                  display: 'flex',
                  padding: '10px 20px',
                  borderRadius: '999px',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.18)',
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#F8FAFC'
                }}
              >
                {item}
              </div>
            )
          )}
        </div>
      </div>
    ),
    {
      ...size
    }
  );
}
