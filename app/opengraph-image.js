import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'MAPID Platform: spatial AI you can just ask';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  const logo = fs.readFileSync(path.join(process.cwd(), 'public', 'mapid-logo.png')).toString('base64');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#ffffff',
          color: '#121212',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${logo}`} width={316} height={67} alt="" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 30, fontWeight: 600, color: '#1b659d' }}>MAPID Platform</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.03em', maxWidth: 980 }}>
            Spatial AI you can just ask.
          </div>
          <div style={{ fontSize: 30, lineHeight: 1.35, color: '#5c5c5c', maxWidth: 960 }}>
            Ask in plain words. MAPID runs the GIS, checks the accuracy and delivers the map or dashboard you need.
          </div>
        </div>
        <div style={{ display: 'flex', height: 10, width: '100%', borderRadius: 6, background: '#1b659d' }} />
      </div>
    ),
    size
  );
}
