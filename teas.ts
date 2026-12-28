interface Tea {
  name: string;
  kind: string;
  origin: string;
  minutes: number;
}

export const teas: Tea[] = [
  { name: 'Assam', kind: 'Black tea', origin: 'India', minutes: 4 },
  { name: 'Sencha', kind: 'Green tea', origin: 'Japan', minutes: 2 },
  { name: 'Dragon Well', kind: 'Green tea', origin: 'China', minutes: 3 },
  { name: 'Tieguanyin', kind: 'Oolong tea', origin: 'China', minutes: 3 },
  { name: 'Silver Needle', kind: 'White tea', origin: 'China', minutes: 5 },
  { name: 'Rooibos', kind: 'Herbal tea', origin: 'South Africa', minutes: 6 },
];
