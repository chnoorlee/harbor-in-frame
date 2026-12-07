export const FERRY_DOCKS = [
  {
    id: 'central-pier', type: 'ferry', bank: 'island', region: '香港島', name: '中環天星碼頭',
    lon: 0, lat: -14.1, berthLon: 1.9, berthLat: -8.5,
    note: '走到碼頭登船，可搭天星小輪到尖沙咀。',
  },
  {
    id: 'tsim-sha-tsui-pier', type: 'ferry', bank: 'kowloon', region: '九龍', name: '尖沙咀天星碼頭',
    lon: 8.6, lat: 14.55, berthLon: 6.6, berthLat: 8.15,
    note: '碼頭旁是鐘樓，沿海濱向東可走到星光大道。',
  },
];

export const HARBOUR_SITES = [
  ...FERRY_DOCKS,
  { id: 'central-promenade', region: '香港島', name: '中環海濱長廊', lon: -9.3, lat: -14.35, note: '沿碼頭西面走，欄杆外便是維港。' },
  { id: 'ifc', region: '香港島', name: '國際金融中心二期', lon: -14, lat: -20.8, note: '看中環海濱後面那座收窄到塔冠的銀藍色高樓。' },
  { id: 'bank-of-china', region: '香港島', name: '中銀大廈', lon: 10.2, lat: -25.8, note: '大廈把三角形玻璃立面疊成不同高度，塔頂有兩支天線。' },
  { id: 'hsbc-main-building', region: '香港島', name: '滙豐總行大廈', lon: 6, lat: -38, note: '銀色鋼架托起一組組辦公樓層，樓下留出可以穿過的架空廣場。' },
  { id: 'observation-wheel', region: '香港島', name: '香港摩天輪', lon: 13.6, lat: -13.5, note: '白色輪架和紅色車廂，從尖沙咀海邊也看得到。' },
  { id: 'convention-centre', region: '香港島', name: '香港會議展覽中心', lon: 34, lat: -13.1, note: '灣仔海角上的會展中心有一層層向海伸出的弧形屋頂。' },
  { id: 'bauhinia', region: '香港島', name: '金紫荊廣場', lon: 44, lat: -13.8, note: '海濱廣場上有一朵金色紫荊，位置就在會展中心旁。' },
  { id: 'tamar-park', region: '香港島', name: '添馬公園', lon: 23, lat: -18.1, note: '開闊草坪接到維港南岸，可以在這裏歇一會。' },
  { id: 'east-coast-boardwalk', region: '香港島', name: '東岸板道', lon: 63, lat: -19.6, note: '沿港島北岸向東，棧道跟着海岸轉彎。' },
  { id: 'monster-building', region: '香港島', name: '鰂魚涌怪獸大廈', lon: 79, lat: -32, note: '五座相連的住宅圍出兩個天井，冷氣機、窗格與晾衣層層疊向天空。' },
  { id: 'peak-tower', region: '香港島', name: '凌霄閣', lon: -36.5, lat: -35.5, note: '凌霄閣的屋頂向兩側上揚，山腰的步道從這裡分岔。' },
  { id: 'lugard-road', region: '香港島', name: '盧吉道觀景徑', lon: -29, lat: -30.1, note: '循盧吉道和夏力道走一圈，可以從山上望向維港。' },
  { id: 'peak-pavilion', region: '香港島', name: '獅子亭', lon: -23, lat: -33.2, note: '靠山邊的亭子有紅柱和兩層綠色屋檐。' },
  { id: 'clock-tower', region: '九龍', name: '前九廣鐵路鐘樓', lon: 11.95, lat: 16.1, note: '紅磚鐘樓曾是九廣鐵路終點站的一部分，緊鄰天星碼頭。' },
  { id: 'tsim-sha-tsui-promenade', region: '九龍', name: '尖沙咀海濱長廊', lon: 22, lat: 16.3, note: '從碼頭沿這條步道走，可依次經過文化中心和海旁博物館。' },
  { id: 'cultural-centre', region: '九龍', name: '香港文化中心', lon: 18.4, lat: 20.4, note: '沿海濱抬頭，可看到文化中心粉色斜屋頂接成的輪廓。' },
  { id: 'space-museum', region: '九龍', name: '香港太空館', lon: 29.5, lat: 23.1, note: '太空館的半球天象廳像一枚白色的蛋。' },
  { id: 'art-museum', region: '九龍', name: '香港藝術館', lon: 32.5, lat: 18.2, note: '階梯形石紋外牆層層伸向海濱，旁邊就是星光大道。' },
  { id: 'avenue-of-stars', region: '九龍', name: '星光大道', lon: 46, lat: 16.6, note: '沿着海旁欄杆找電影人的掌印，再看看旁邊的電影攝影機雕塑。' },
  { id: 'm-plus', region: '九龍', name: 'M+ 博物館', lon: -41.0, lat: 24.5, note: '西九海旁的深色橫樓上托着一整塊發光立面。' },
  { id: 'icc', region: '九龍', name: '環球貿易廣場', lon: -30.8, lat: 35.7, note: '西九天際線最高的一筆，玻璃外牆在塔身轉角處向內收。' },
  { id: 'west-kowloon-art-park', region: '九龍', name: '西九藝術公園', lon: -46, lat: 18.5, note: '沿着草坡、步道和樹蔭走，可以望到對岸港島。' },
  { id: 'palace-museum', region: '九龍', name: '香港故宮文化博物館', lon: -55, lat: 23, note: '博物館在西九文化區向海的一端，以層層外挑的輪廓面向海港。' },
];

function bump(lon, centre, width) {
  return Math.exp(-(((lon-centre)/width)**2));
}

export function harbourShoreAt(lon) {
  const longitude=((lon+180)%360+360)%360-180;
  const south=-13.2 + 2.9*bump(longitude,1.0,20) + 4.15*bump(longitude,34,13)
    - 5.2*bump(longitude,-57,19) - 3.3*bump(longitude,72,16);
  const north=18.1 - 7.4*bump(longitude,8.4,19) - 4.5*bump(longitude,46,17)
    - 2.7*bump(longitude,-36,19) + 3.1*bump(longitude,69,18);
  return {south,north};
}
