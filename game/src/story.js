// Story data for The Last Light of Gullrock: the four scenes, every hotspot a player can click,
// the objects Mara can carry, and the lines she and old Tomás say. Pure data — puzzles.js decides
// what a click does, paint-*.js draw what is listed here.

export const SCENE_DOCK = 'dock';
export const SCENE_COTTAGE = 'cottage';
export const SCENE_SHORE = 'shore';
export const SCENE_LAMP = 'lamp';

export const ITEMS = {
  matches: { name: 'Matches', blurb: 'A dry box of storm matches.' },
  oilcan: { name: 'Oil can', blurb: 'Lamp oil, half full. Smells of paraffin and patience.' },
  lantern: { name: 'Lantern', blurb: 'Mara’s hand lantern. It wants oil, then a flame.' },
  lanternLit: { name: 'Lit lantern', blurb: 'A steady little sun, swinging from Mara’s hand.' },
  cloth: { name: 'Linen cloth', blurb: 'Soft, clean, and exactly lens-sized.' },
  crank: { name: 'Crank handle', blurb: 'Heavy brass. It winds the lamp’s clockwork.' },
  brassKey: { name: 'Brass key', blurb: 'Cold from the tide pool. It opens the lamp-room door.' },
};

/** Hotspots per scene: id, the label the cursor shows, its rectangle, and where Mara stands to use it. */
export const HOTSPOTS = {
  dock: [
    { id: 'tomas', label: 'Talk to Tomás', rect: [150, 300, 130, 210], standX: 300, marker: [215, 330] },
    { id: 'boat', label: 'Look at the rowboat', rect: [430, 380, 260, 110], standX: 540, marker: [560, 420] },
    { id: 'notice', label: 'Read the harbour notice', rect: [800, 250, 120, 130], standX: 845, marker: [860, 290] },
    { id: 'toCottage', label: 'Go to the keeper’s cottage', rect: [980, 220, 260, 300], standX: 1060, marker: [1110, 300] },
    { id: 'toShore', label: 'Walk to the rocky shore', rect: [0, 500, 200, 90], standX: 90, marker: [70, 540] },
  ],
  cottage: [
    { id: 'drawer', label: 'Open the desk drawer', rect: [120, 330, 190, 120], standX: 215, marker: [215, 370] },
    { id: 'logbook', label: 'Read the keeper’s logbook', rect: [330, 300, 150, 90], standX: 400, marker: [405, 330] },
    { id: 'shelf', label: 'Take from the shelf', rect: [540, 170, 230, 110], standX: 650, marker: [655, 210] },
    { id: 'tableLantern', label: 'Take the lantern', rect: [820, 300, 130, 130], standX: 880, marker: [885, 340] },
    { id: 'towel', label: 'Take the linen cloth', rect: [990, 210, 110, 130], standX: 1040, marker: [1045, 255] },
    { id: 'rug', label: 'Look under the rug', rect: [420, 500, 300, 70], standX: 560, marker: [570, 525] },
    { id: 'toDock', label: 'Step out to the dock', rect: [1140, 240, 120, 290], standX: 1180, marker: [1200, 330] },
  ],
  shore: [
    { id: 'tidepool', label: 'Search the tide pool', rect: [180, 430, 300, 120], standX: 330, marker: [330, 480] },
    { id: 'gull', label: 'Watch the gull', rect: [560, 240, 120, 110], standX: 610, marker: [620, 275] },
    { id: 'lampDoor', label: 'Open the lamp-room door', rect: [880, 230, 170, 290], standX: 940, marker: [965, 330] },
    { id: 'toDockFromShore', label: 'Walk back to the dock', rect: [0, 500, 170, 90], standX: 80, marker: [60, 540] },
  ],
  lamp: [
    { id: 'lens', label: 'The great lens', rect: [430, 130, 420, 300], standX: 560, marker: [640, 260] },
    { id: 'mechanism', label: 'The clockwork mechanism', rect: [880, 330, 230, 170], standX: 960, marker: [995, 400] },
    { id: 'window', label: 'Look out at the storm', rect: [90, 150, 200, 230], standX: 200, marker: [190, 240] },
    { id: 'toShoreFromLamp', label: 'Climb down to the shore', rect: [1130, 380, 130, 170], standX: 1180, marker: [1195, 450] },
  ],
};

/** Where Mara's feet rest in each scene, and how tall she stands there. */
export const FLOOR = {
  dock: { y: 508, scale: 1.0 },
  cottage: { y: 522, scale: 1.05 },
  shore: { y: 515, scale: 1.0 },
  lamp: { y: 522, scale: 1.05 },
};

export const OBJECTIVES = {
  start: 'Goal: light the great lamp before the storm reaches Gullrock.',
  metTomas: 'Goal: find a light, then search the tide pool for the brass key.',
  lanternLit: 'Goal: search the tide pool by lantern light.',
  keyFound: 'Goal: unlock the lamp-room door on the rocky shore.',
  inLamp: 'Goal: ready the lamp — fit the crank, clean the lens, then wind it up.',
  done: 'The light is lit. Gullrock is safe tonight.',
};

/** Tomás remembers: his lines follow what Mara has actually done. */
export function tomasLines(state) {
  if (state.flags.lampLit) return [
    ['Tomás', 'There she burns! Look at that beam cut the rain, Mara.'],
    ['Tomás', 'My boy’s boat will see it from ten miles out. You’ve saved more than a lamp tonight.'],
  ];
  if (state.flags.keyFound) return [
    ['Tomás', 'You found my key! Cold fingers, warm heart, eh?'],
    ['Tomás', 'Lamp-room door’s up the shore path. Mind the crank — she winds stiff after a gale.'],
  ];
  if (state.flags.lanternLit) return [
    ['Tomás', 'A lit lantern! Now the tide pool will give up its secrets.'],
    ['Tomás', 'Key fell by the big flat rock. Brass, about so long.'],
  ];
  if (state.flags.metTomas) return [
    ['Tomás', 'Still no light? Cottage, Mara. Oil, matches, and your lantern — in that order.'],
    ['Tomás', 'And mind: the great lamp wants its crank and a clean lens before it’ll shine.'],
  ];
  return [
    ['Tomás', 'Mara! Storm’s an hour out and the great lamp’s dark.'],
    ['Tomás', 'I dropped the lamp-room key in the tide pool, and these old eyes can’t see a thing down there.'],
    ['Mara', 'Then I’ll bring the light to the pool, Tomás. Hold the dock.'],
  ];
}
