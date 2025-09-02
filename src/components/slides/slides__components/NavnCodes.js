export const klasserNavn = {
  1525: "Mediegrafiker",
  1465: "Webudvikler",
  1890: "Teknisk Design",
  c3d: "Det Digitale Design",
};

export const teachersNavn = {
  be: "Brian",
  tsj: "Torben",
  dow: "Dorthe",
  kbr: "Kristian",
  shl: "Steen",
  han: "Henrik",
  ssh: "Steffen",
  nf: "Nicolas",
  miry: "Michael",
  lase: "Lasse",
  cns: "Claus",
  mhp: "Michael",
  henj: "Henrik",
  aij: "Anders",
  mfbp: "Morten",
  sta: "Lone",
  klba: "Klavs",
  nas: "Naseem",
  kala: "Karsten",
  pdh: "Pernille",
  mabj: "Martin",
  lac: "Lasse",
  joro: "Jon",
  olp: "Ole",
  clu: "Carsten",
  cch: "Chris",
  pel: "Peter",
  phl: "Peter",
  tan: "Tanja",
  sw: "--",
  ram: "--",
  anis: "Anita",
  amd: "Amel",
  btk: "Brian",
  nha: "Niels",
  ridy: "Rika",
  jln: "???",
  chne: "Christina",
};


export const getClassNameFactory = (map) => {
  // Prefer longest codes first (avoid 146 matching when code is 1465)
  const entriesByLen = Object.entries(map).sort(
    (a, b) => b[0].length - a[0].length,
  );
  const normalizedMap = Object.fromEntries(
    entriesByLen.map(([k, v]) => [String(parseInt(k, 10)), v]),
  );

  return (value) => {
    const str = String(value);

    // 1) exact match
    if (map[str]) return map[str];

    // 2) substring match (e.g. "1525-MG")
    const sub = entriesByLen.find(([code]) => str.includes(code));
    if (sub) return sub[1];

    // 3) numeric-normalized match (handles leading zeros like "00329")
    const digits = (str.match(/\d+/g) || []).join("");
    if (digits) {
      const norm = String(parseInt(digits, 10));
      if (normalizedMap[norm]) return normalizedMap[norm];
    }

    // fallback: show original
    return str;
  };
};
