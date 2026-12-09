// Morning light makes even ordinary routines feel newly arranged.
// A compact inspired-by perfume recipe, grouped by scent layer.
// Drops go into perfumer alcohol, then the blend rests before use.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Madam Moiselle-inspired DIY: drops orange6 mandarin6 bergamot8 orange-blossom5; Turkish-rose10 jasmine8 ylang-ylang5 mimosa5; patchouli7 white-musk7 vanilla5 vetiver3 tonka3 opoponax3 in 20ml perfumer alcohol. Seal cool/dark 3wk, shake daily. Patch-test; flammable, avoid eyes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
