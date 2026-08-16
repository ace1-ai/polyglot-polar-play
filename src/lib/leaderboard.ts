const BOTS = [
  { name: "Nanook", flag: "🇳🇴", base: 4820 },
  { name: "Yuki", flag: "🇯🇵", base: 4410 },
  { name: "Amira", flag: "🇸🇦", base: 3980 },
  { name: "Luca", flag: "🇮🇹", base: 3610 },
  { name: "Mei", flag: "🇨🇳", base: 3320 },
  { name: "Sofia", flag: "🇪🇸", base: 2980 },
  { name: "Dilnoza", flag: "🇺🇿", base: 2640 },
  { name: "Kwame", flag: "🇳🇬", base: 2310 },
  { name: "Anya", flag: "🇺🇦", base: 1990 },
  { name: "Thiago", flag: "🇵🇹", base: 1720 },
  { name: "Nok", flag: "🇹🇭", base: 1450 },
  { name: "Elif", flag: "🇹🇷", base: 1180 },
  { name: "Georgi", flag: "🇧🇬", base: 940 },
  { name: "Rina", flag: "🇮🇩", base: 720 },
];

export type Row = { name: string; flag: string; xp: number; me?: boolean };

export function buildBoard(tick: number, myName: string, myXp: number): Row[] {
  const rows: Row[] = BOTS.map((b, i) => ({
    name: b.name,
    flag: b.flag,
    xp: b.base + Math.floor((Math.sin(tick / 3 + i) + 1) * 40) + tick * ((i % 4) + 1),
  }));
  rows.push({ name: myName, flag: "🐻‍❄️", xp: myXp, me: true });
  return rows.sort((a, b) => b.xp - a.xp);
}
