import { MathUtils, Vector3 } from 'three';

export const RADIUS = 18;

export function normalAt(lon, lat) {
  const longitude = MathUtils.degToRad(lon);
  const latitude = MathUtils.degToRad(lat);
  const latitudeScale = Math.cos(latitude);
  return new Vector3(Math.sin(longitude) * latitudeScale, Math.sin(latitude), Math.cos(longitude) * latitudeScale);
}

export const stops = [
  { id: 'pier', lon: -0.3, lat: -15.15, name: '中環碼頭', person: '周伯', guide: '去舊郵筒旁找周伯，認領今晚的第一封信。' },
  { id: 'tram', lon: 18.5, lat: -22.4, name: '叮叮電車', person: '阿澄', guide: '沿電車軌找阿澄，把信送到叮叮候車亭。' },
  { id: 'blue', lon: 49, lat: -25.5, name: '灣仔藍屋', person: '蓮姨', guide: '在藍屋找蓮姨，認出信封上的那扇木門。' },
  { id: 'market', lon: 32.5, lat: 31.8, name: '街市夜檔', person: '美姐', guide: '乘天星小輪到九龍，趕在收檔前把信交給美姐。' },
  { id: 'peak', lon: -29, lat: -33.5, name: '太平山頂', person: '守山人', guide: '渡海回中環，循山徑送信給守山人。' },
  { id: 'lighthouse', lon: -65, lat: -20.8, name: '海角燈塔', person: '航標阿新', guide: '把最後一封信送給阿新，讓港灣聽見大家的晚安。' }
];
