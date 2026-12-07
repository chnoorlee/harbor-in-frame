export const stops = [
  {
    id: 'pier', name: '中環碼頭', english: 'Central Pier', x: 10, z: 20, color: '#2c7469',
    frame: { x: 15, z: 26, lift: 1.4, width: 32 },
    story: '看渡輪緩緩離岸。綠白船身掠過水面，航跡好一會兒才消散。'
  },
  {
    id: 'tram', name: '叮叮電車', english: 'Hong Kong Tram', x: 20, z: 3, color: '#a55e31',
    frame: { x: 21, z: .62, lift: 1.55, width: 25 },
    story: '叮叮！雙層電車駛過街口。坐在上層前排，整條街像一部慢慢播放的電影。'
  },
  {
    id: 'blue', name: '灣仔藍屋', english: 'Blue House', x: -15, z: 7, color: '#49659c',
    frame: { x: -17, z: 4.5, lift: 2.2, width: 20 },
    story: '沿着灣仔的街巷抬頭，就見到這幢搶眼的藍色唐樓。試把陽台和街角都留在畫面裡。'
  },
  {
    id: 'peak', name: '太平山頂', english: 'Victoria Peak', x: -16, z: -13, color: '#517a48',
    frame: { x: -18.7, z: -15.35, lift: 1.5, width: 34 },
    story: '走到高處，港口、樓宇和航道都收進視野。海風比街上涼了一點。'
  }
];

export function stamp(stop) {
  const canvas = document.createElement('canvas');
  canvas.width = 106;
  canvas.height = 90;
  const ctx = canvas.getContext('2d');
  const rect = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  const shape = (points, color) => {
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  };
  rect(0, 0, 106, 90, '#dce9d4');
  ctx.beginPath();
  ctx.arc(81, 23, 15, 0, Math.PI * 2);
  ctx.fillStyle = '#f2b56e';
  ctx.fill();
  rect(0, 61, 106, 29, '#90c2aa');
  if (stop.id === 'pier') {
    shape([[14, 57], [93, 57], [85, 74], [28, 74]], '#2b6556');
    rect(28, 43, 55, 14, '#fcf2d8');
    rect(40, 31, 37, 12, '#3b8777');
    rect(54, 21, 4, 10, '#4b6544');
    for (let x = 34; x < 82; x += 9) rect(x, 47, 5, 5, '#52877b');
    for (let x = 9; x < 95; x += 25) rect(x, 79, 16, 2, '#e7eed3');
  } else if (stop.id === 'tram') {
    rect(15, 69, 77, 2, '#5f6b55');
    rect(24, 25, 59, 42, '#b5693d');
    rect(27, 22, 53, 5, '#6d6144');
    rect(29, 44, 47, 4, '#f2d896');
    rect(46, 16, 4, 7, '#5c5b48');
    for (let x = 30; x <= 70; x += 10) {
      rect(x, 31, 7, 9, '#f5e7b9');
      rect(x, 52, 7, 8, '#f5e7b9');
    }
    rect(31, 67, 9, 5, '#43534a');
    rect(68, 67, 9, 5, '#43534a');
  } else if (stop.id === 'blue') {
    rect(15, 25, 72, 50, '#507eac');
    rect(13, 23, 76, 5, '#274e6b');
    rect(21, 70, 60, 5, '#305a76');
    for (let y = 34; y < 64; y += 14) {
      for (let x = 25; x < 78; x += 14) rect(x, y, 9, 8, '#ece3b8');
      rect(18, y + 9, 66, 2, '#2b5474');
    }
  } else {
    shape([[0, 69], [24, 44], [43, 54], [66, 23], [106, 64], [106, 90], [0, 90]], '#659877');
    shape([[0, 83], [30, 53], [49, 66], [76, 48], [106, 71], [106, 90], [0, 90]], '#39795f');
    rect(63, 37, 24, 6, '#f1dc99');
    rect(70, 43, 10, 8, '#d4cb92');
  }
  canvas.setAttribute('aria-hidden', 'true');
  return canvas;
}

export async function exportPostcard(photos) {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 865;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#faf4df';
  ctx.fillRect(0, 0, 1280, 865);
  ctx.fillStyle = '#244e43';
  ctx.fillRect(30, 30, 1220, 805);
  ctx.fillStyle = '#faf4df';
  ctx.fillRect(33, 33, 1214, 799);
  ctx.fillStyle = '#23473c';
  ctx.font = 'bold 49px "Microsoft JhengHei", sans-serif';
  ctx.fillText('海風留影', 72, 109);
  ctx.font = 'italic 36px Georgia, serif';
  ctx.fillText('Harbor in Frame', 302, 107);
  ctx.font = 'bold 16px monospace';
  ctx.fillText('HONG KONG ISLAND', 980, 103);
  const images = await Promise.all(stops.map(async (stop) => {
    const image = new Image();
    image.src = photos[stop.id];
    await image.decode();
    return image;
  }));
  images.forEach((image, i) => {
    const x = 72 + (i % 2) * 581;
    const y = 144 + Math.floor(i / 2) * 331;
    const visibleHeight = Math.round(image.width / 1.89);
    ctx.drawImage(image, 0, (image.height - visibleHeight) / 2, image.width, visibleHeight, x, y, 555, 293);
    ctx.fillStyle = stops[i].color;
    ctx.font = 'bold 18px "Microsoft JhengHei", sans-serif';
    ctx.fillText(stops[i].name, x, y + 316);
    ctx.font = '15px Georgia, serif';
    ctx.fillText(stops[i].english, x + 116, y + 316);
  });
  const link = document.createElement('a');
  link.download = 'harbor-in-frame-postcard.jpg';
  link.href = canvas.toDataURL('image/jpeg', .93);
  link.click();
}
