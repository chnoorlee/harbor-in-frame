const paving = '#b9ae93';
const grass = '#829b51';
const deepGrass = '#617e47';

function parkTree({ drum, taper }, x, z, height, green) {
  drum(x, height * .22, z, .037, .055, height * .62, '#776149', 6);
  taper(x, height * .68, z, height * .52, height * .59, height * .46, green);
  taper(x + .07, height * .49, z - .045, height * .36, height * .40, height * .38, green);
}

function palaceMuseum({ box }) {
  const sandstone = '#c8a372';
  const bronze = '#936a50';
  const gold = '#d3ad73';
  const glass = '#495e60';

  box(0, -.015, .04, 2.06, .10, 1.43, paving);
  box(0, .01, -1.44, 2.43, .27, 1.60, '#8e8979');
  box(0, .28, -1.50, 1.97, .58, 1.31, '#9b8974');
  box(0, .30, -.826, .63, .54, .045, '#635146');
  box(0, .28, -.797, .44, .42, .018, '#a25243');
  box(0, .51, -.75, .68, .06, .15, '#d7b394');
  box(-.66, .35, -.823, .42, .18, .026, glass);
  box(.66, .35, -.823, .42, .18, .026, glass);

  box(-.14, .66, -1.44, 2.29, .24, 1.48, bronze);
  box(-.19, .89, -1.51, 2.49, .29, 1.62, sandstone);
  box(.27, 1.08, -1.56, 1.80, .18, 1.41, glass);
  box(.06, 1.30, -1.63, 2.76, .31, 1.74, gold);
  box(.18, 1.54, -1.68, 2.60, .20, 1.62, sandstone);
  box(.28, 1.67, -1.70, 2.43, .10, 1.56, '#e0c092');
  for (const y of [1.24, 1.34]) {
    box(.06, y, -.754, 2.76, .025, .02, '#af895e');
    box(-1.326, y, -1.63, .024, .025, 1.74, '#ad845f');
  }
}

function westKowloonArtPark(site) {
  const { box, drum } = site;
  box(0, -.02, .10, 2.27, .12, .50, paving, -.13);
  box(-.13, .063, -.40, 1.60, .22, .69, grass, .16);
  drum(-.71, .069, -.58, .43, .43, .24, grass, 10);
  drum(.31, .071, -.57, .38, .38, .23, grass, 10);

  parkTree(site, -.96, -.57, .56, '#64844e');
  parkTree(site, -.68, -.91, .67, '#779751');
  parkTree(site, -.29, -.92, .47, '#5e7f4e');
  for (const x of [-.70, .42]) {
    box(x, .12, -.14, .34, .055, .13, '#97714f', -.17);
    for (const side of [-.11, .11]) box(x + side, .015, -.14, .043, .16, .08, '#8c8875');
  }

  box(.74, .064, -1.08, 1.04, .25, .68, '#a09b88');
  box(.77, .46, -1.09, .82, .25, .56, '#607774');
  for (const x of [.46, 1.06]) box(x, .27, -1.13, .09, .29, .09, '#adb6a5');
  box(.74, .61, -1.09, 1.08, .11, .68, '#ddd9bd');
  box(.55, .45, -.793, .19, .21, .02, '#a4b7a2');
  box(.99, .45, -.793, .12, .21, .02, '#a4b7a2');
}

function tamarPark(site) {
  const { box } = site;
  box(0, -.03, -.01, 1.15, .12, 2.16, grass);
  box(0, -.025, .84, 1.15, .125, .34, deepGrass);
  for (const x of [-.78, .78]) {
    box(x, -.035, -.02, .36, .12, 2.20, paving);
    parkTree(site, x * 1.35, -.10, .53, '#77924d');
    parkTree(site, x * 1.35, -.68, .67, '#68854b');
  }

  const frontage = '#667e83';
  const glass = '#789799';
  const back = -1.61;
  for (const x of [-.88, .88]) {
    box(x, .79, back, .48, 1.83, .63, frontage);
    for (const edge of [-.14, 0, .14]) box(x + edge, .85, back + .323, .025, 1.62, .027, '#9cad9f');
  }
  box(0, 1.83, back, 2.22, .45, .66, glass);
  box(0, 2.08, back, 2.27, .08, .69, '#b3b9a5');
  for (const y of [1.74, 1.88, 2.00]) box(0, y, back + .337, 2.19, .019, .022, '#b6bda9');
}

function bauhiniaSquare({ box, drum }) {
  const x = -.62;
  const z = -.49;
  box(0, -.025, 0, 1.76, .12, 1.27, '#bcb099');
  drum(x, .065, z, .32, .36, .17, '#915e54', 8);
  drum(x, .16, z, .23, .26, .08, '#a87a66', 8);
  drum(x, .35, z, .071, .11, .33, '#bf904a', 8);
  for (let i = 0; i < 5; i++) {
    const angle = i * Math.PI * 2 / 5;
    const axisX = Math.cos(angle);
    const axisZ = Math.sin(angle);
    box(x + axisX * .095, .48, z + axisZ * .095, .29, .12, .14, '#c59750', -angle);
    box(x + axisX * .151, .56, z + axisZ * .151, .25, .10, .18, '#e1b85e', -angle);
    box(x + axisX * .182, .63, z + axisZ * .182, .19, .075, .195, '#f0c96d', -angle);
  }
  drum(x, .62, z, .073, .075, .10, '#c7984e', 8);
}

export function addHarbourParks(bind) {
  palaceMuseum(bind(-55, 23));
  westKowloonArtPark(bind(-46, 18.5));
  tamarPark(bind(23, -18.1, Math.PI));
  bauhiniaSquare(bind(44, -13.8, Math.PI));
}
