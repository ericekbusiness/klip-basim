import React from 'react'
import { Composition } from 'remotion'
import { ViralKlip, ViralKlipProps } from './ViralKlip'

const ornek: ViralKlipProps = {
  video: 'klipler/ornek.mp4', bas: 0, sure: 10, kamera: null,
  kelimeler: [{ w: 'Deneme', s: 0.2, e: 0.8 }, { w: 'altyazı', s: 0.8, e: 1.4 }],
  kanca: 'bunu kimse beklemiyordu', vurgular: [{ sn: 3, tur: 'zoom' }], kunye: 'kick.com/ornek',
}

export const RemotionRoot: React.FC = () => (
  <Composition
    id="ViralKlip"
    component={ViralKlip}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={300}
    defaultProps={ornek}
    calculateMetadata={({ props }) => ({ durationInFrames: Math.max(30, Math.round(props.sure * 30)) })}
  />
)
