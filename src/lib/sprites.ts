// Hand-drawn pixel sprites for the walking strip at the foot of every page, one character per pixel.
// '.' is transparent; every other character is a key into the sprite's palette.
// A frame is a stack of layers drawn in order, so the walk cycle shares one head
// and torso and only the legs (and, for the sip, the arm) change.

export interface Layer { at: number; rows: string[] }
export interface Sprite { width: number; height: number; palette: Record<string, string>; frames: Layer[][] }

export function composeFrame(s: Sprite, layers: Layer[]): string[] {
  const grid = Array.from({ length: s.height }, () => [...'.'.repeat(s.width)]);
  for (const { at, rows } of layers) rows.forEach((row, i) => [...row].forEach((ch, x) => {
    if (ch !== '.' && grid[at + i] && x < s.width) grid[at + i][x] = ch;
  }));
  return grid.map((r) => r.join(''));
}

// ── Chris: dark curly hair, full beard, black tee, jeans, coffee in hand ──────
const HEAD = [
  '.....h.hh.hh.h........',
  '....hHhhHhhHhhh.......',
  '...hhhHhhhhhHhhh......',
  '..hHhhhhHhhhhhHhh.....',
  '..hhhhHhhhhHhhhhh.....',
  '..hHhhhhhhhhhhhhhh....',
  '..hhhhhhsssshhsshh....',
  '..hhhhhssssssssssh....',
  '..hhhhSsbbbsssbbbs....',
  '..hhhSSssesssssess....',
  '...hhSssssssssssSs....',
  '...hhbsssssssssSSs....',
  '....bbbbbsssssbbbb....',
  '....bbbbbbbmmmbbbb....',
  '.....bbbbbbbbbbbbb....',
  '......bbbbbbbbbbb.....',
  '........bbbbbbb.......',
];
const TORSO = [
  '.....tttttttttttt.....',
  '....ttttttttttttttt...',
  '...TTtttttttttttttTT..',
  '...TTtttttttttttttTT..',
  '...ssttttttttttttttss.',
  '...ssttttttttttttt.sCC',
  '...sstttttttttttt.sCCC',
  '...sstttttttttttt.sccc',
  '...sstttttttttttt..ccc',
  '....ttttttttttttt..CC.',
];
const LID = { at: 21, rows: ['....................ll', '...................lll'] };
const LEGS_CONTACT = [
  '.....rrrrrrrrrrrr.....',
  '.....jjjjjjjjjjjj.....',
  '....jjjjjjJjjjjjjj....',
  '....jjjjj....jjjjj....',
  '...jjjjj......jjjjj...',
  '...jjjj........jjjj...',
  '..nnnnn........nnnnn..',
  '.wwwww.........nnnnnn.',
  '...............wwwwww.',
];
const LEGS_CONTACT_B = [
  '.....rrrrrrrrrrrr.....',
  '.....jjjjjjjjjjjj.....',
  '....JJJJJjjjjjjjjj....',
  '....JJJJJ....jjjjj....',
  '...JJJJJ......jjjjj...',
  '...JJJJ........jjjj...',
  '..nnnnn........nnnnn..',
  '.wwwww.........nnnnnn.',
  '...............wwwwww.',
];
const LEGS_PASS = [
  '.....rrrrrrrrrrrr.....',
  '.....jjjjjjjjjjjj.....',
  '......jjjjjjjjjjj.....',
  '......jjjjjjjjjjj.....',
  '......jjjjjJjjjj......',
  '......jjjjjJjjjj......',
  '......jjjjjJjjjj......',
  '......nnnnnnnnnn......',
  '......nnnnnnnnnnn.....',
  '......wwwwwwwwwww.....',
];
// the sip: the front arm comes up and the cup meets the beard
const TORSO_SIP = [
  '.....tttttttttttt.....',
  '....tttttttttttttTT...',
  '...TTttttttttttttTT...',
  '...TTtttttttttttTT....',
  '...sstttttttttttss....',
  '...sstttttttttttss....',
  '...ssttttttttttttss...',
  '...sstttttttttttt.....',
  '...sstttttttttttt.....',
  '....ttttttttttttt.....',
];
const SIP_CUP = { at: 11, rows: [
  '..................ll..',
  '................lCCl..',
  '...............sCCCC..',
  '...............sccc...',
  '..............ssccc...',
  '..............ss......',
  '..............s.......',
  '.............ss.......',
] };

// contact frames sit one pixel lower than passing frames: the walk bobs
const up = (rows: string[], at: number) => ({ at, rows });
const contact = (l: string[]) => [up(HEAD, 1), up(TORSO, 18), { ...LID, at: 22 }, up(l, 28)];
const passing = [up(HEAD, 0), up(TORSO, 17), LID, up(LEGS_PASS, 27)];

export const HERO: Sprite = {
  width: 22,
  height: 37,
  palette: {
    h: '#3b2b47', H: '#66507a', b: '#33263e', s: '#e2a57a', S: '#bd7d55', e: '#1a1320', m: '#9c5446',
    t: '#2e3142', T: '#464b62', j: '#5584bf', J: '#3e6596', r: '#7a4a2c',
    n: '#2a2632', w: '#f0f0f0', c: '#a5683d', C: '#f4ecdf', l: '#5a3d2b',
  },
  frames: [
    contact(LEGS_CONTACT),
    passing,
    contact(LEGS_CONTACT_B),
    passing,
    [up(HEAD, 0), up(TORSO_SIP, 17), SIP_CUP, up(LEGS_PASS, 27)],
  ],
};

// ── Archie: Boston terrier, bat ears, white blaze and muzzle, red collar ──────
const DOG_TOP = [
  '..........K....K....',
  '.........KpK..KpK...',
  '.........KppK.KpK...',
  '.........kkkkwkkkk..',
  '........kkkkkwkkkkk.',
  '........kWekkwkWekk.',
  '........kkkkwwwkkkk.',
  '.K.......kkwwnwwkk..',
  '..k......kwwwwwwwk..',
  '..KKKKKKKrrrrryrr...',
  '.kkkkkkkkkkkwwww....',
  '.kkkkkkkkkkwwwww....',
  '..kkkkkkkkkwwww.....',
];
const DOG_LEGS_A = [
  '..kk...kk..ww.ww....',
  '.kk.....kk.ww..ww...',
  '.ww......ww.ww..ww..',
];
const DOG_LEGS_A2 = [
  '...kk.kk....wwww....',
  '...kk.kk...ww..ww...',
  '...ww.ww...ww..ww...',
];
const DOG_LEGS_B = [
  '...kkkk.....wwww....',
  '...kkkk.....wwww....',
  '...kkk......www.....',
  '...www......www.....',
];
export const DOG: Sprite = {
  width: 20,
  height: 17,
  palette: { k: '#2d2836', K: '#524a5e', p: '#e08f8f', w: '#f2eee6', W: '#ffffff', e: '#0e0b12', n: '#0e0b12', r: '#c63c2c', y: '#f0c040' },
  frames: [
    [{ at: 1, rows: DOG_TOP }, { at: 14, rows: DOG_LEGS_A }],
    [{ at: 0, rows: DOG_TOP }, { at: 13, rows: DOG_LEGS_B }],
    [{ at: 1, rows: DOG_TOP }, { at: 14, rows: DOG_LEGS_A2 }],
    [{ at: 0, rows: DOG_TOP }, { at: 13, rows: DOG_LEGS_B }],
  ],
};
