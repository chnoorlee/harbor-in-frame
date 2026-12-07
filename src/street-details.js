// Small, reusable street props. Every item is instanced through the world's batch.
// Offsets stay local to existing shops, leaving the mail route and shoreline clear.
function localParts(at, x, z, y, scale) {
  return (shape, color, px, py, pz, w, h, d, yaw = 0) =>
    at(shape, color, x + px * scale, y + py * scale, z + pz * scale,
      w * scale, h * scale, d * scale, yaw, true);
}

export function newspaperRack(at, x = 0, z = 0, y = 0, scale = 1) {
  const part = localParts(at, x, z, y, scale);
  for(const side of [-1,1]) part('box','#526f61',side*.24,.34,0,.035,.68,.035);
  for(const row of [0,1,2]) {
    const level=.12+row*.20;
    part('box','#788477',0,level,.045,.54,.045,.27);
    for(const side of [-1,1]) {
      const px=side*.13;
      part('box','#e8dab7',px,level+.075,.08,.22,.14,.055);
      part('box',row===1?'#a05d48':'#42645c',px,level+.12,.112,.18,.024,.009);
      part('box','#9b9a81',px,level+.08,.112,.17,.012,.009);
      part('box','#9b9a81',px,level+.05,.112,.17,.012,.009);
    }
  }
  part('softbox','#49695c',0,.72,0,.60,.10,.12);
}

export function stripedBag(at, x = 0, z = 0, y = 0, scale = 1) {
  const part = localParts(at, x, z, y, scale);
  part('softbox','#b9c6b6',0,.18,0,.39,.34,.22);
  for(const [i,color] of ['#5e8c9c','#e2d7bc','#ab6457','#e2d7bc','#5e8c9c'].entries()) {
    for(const side of [-1,1]) part('box',color,(i-2)*.073,.18,side*.113,.073,.28,.009);
  }
  for(const side of [-1,1]) {
    part('box','#557f8a',side*.105,.395,0,.035,.11,.034);
  }
  part('box','#557f8a',0,.445,0,.24,.035,.035);
}

export function produceCrate(at, x = 0, z = 0, y = 0, scale = 1) {
  const part = localParts(at, x, z, y, scale);
  part('box','#8a6c4d',0,.035,0,.52,.07,.38);
  for(const side of [-1,1]) {
    for(const row of [0,1]) {
      part('box','#b49261',0,.10+row*.09,side*.18,.54,.055,.033);
      part('box','#aa895b',side*.25,.10+row*.09,0,.035,.055,.37);
    }
    for(const end of [-1,1]) part('box','#80694e',side*.235,.15,end*.16,.042,.28,.042);
  }
  for(let i=0;i<5;i++) {
    const px=(i%3-1)*.15;
    const pz=(i<3?-.065:.07);
    part('leaf',i%2?'#82a177':'#b9b682',px,.20,pz,.16,.17,.16,i*.7);
    part('leaf','#4e7b59',px+.025,.275,pz,.11,.08,.11,i*.7);
  }
}

export function bambooSteamer(at, x = 0, z = 0, y = 0, scale = 1) {
  const part = localParts(at, x, z, y, scale);
  for(const level of [0,1]) {
    part('drum','#b7905e',0,.065+level*.115,0,.41,.105,.41);
    part('drum','#d6b37e',0,.115+level*.115,0,.43,.028,.43);
  }
  part('drum','#e0c398',0,.244,0,.37,.025,.37);
  for(const px of [-.105,0,.105]) part('box','#b09064',px,.26,0,.018,.012,.29);
  for(const [px,pz] of [[-.075,-.025],[.06,-.065],[.03,.07]]) {
    part('leaf','#f0dcba',px,.293,pz,.13,.10,.13);
  }
}

export function eggWaffle(at, x = 0, z = 0, y = 0, scale = 1) {
  const part = localParts(at, x, z, y, scale);
  part('box','#e5ceb0',0,.025,0,.27,.045,.33,-.12);
  for(let row=0;row<3;row++) for(let col=0;col<3;col++) {
    part('leaf',(col+row)%2?'#d99e55':'#e3b369',-.08+col*.08,.065,-.10+row*.09,.085,.065,.093);
  }
}

export function foldingStool(at, x = 0, z = 0, y = 0, scale = 1) {
  const part = localParts(at, x, z, y, scale);
  part('softbox','#ad6150',0,.28,0,.32,.075,.27);
  for(const side of [-1,1]) {
    part('box','#64756a',side*.115,.135,0,.035,.24,.23);
    part('box','#b8bca3',side*.115,.13,0,.05,.035,.24);
  }
  part('box','#526c60',0,.065,0,.25,.028,.031);
}
