// Built-in catalogue. DEFAULT_GAMES is what a fresh install starts with;
// SUGGESTED_GAMES show up under Settings → Suggested Games.
// Icons are fetched automatically from each game's website.
window.DEFAULT_GAMES = [
  { name: "Wordle",       url: "https://www.nytimes.com/games/wordle/index.html", group: "NYT Games" },
  { name: "Connections",  url: "https://www.nytimes.com/games/connections",       group: "NYT Games" },
  { name: "Strands",      url: "https://www.nytimes.com/games/strands",           group: "NYT Games" },
  { name: "Spelling Bee", url: "https://www.nytimes.com/puzzles/spelling-bee",    group: "NYT Games" },
  { name: "The Mini",     url: "https://www.nytimes.com/crosswords/game/mini",    group: "NYT Games" },
  { name: "Pips",         url: "https://www.nytimes.com/games/pips",              group: "NYT Games" },
  { name: "Letter Boxed", url: "https://www.nytimes.com/puzzles/letter-boxed",    group: "NYT Games" },
  { name: "Tiles",        url: "https://www.nytimes.com/puzzles/tiles",           group: "NYT Games" },
  { name: "Sudoku",       url: "https://www.nytimes.com/puzzles/sudoku",          group: "NYT Games" },

  { name: "Queens",       url: "https://www.linkedin.com/games/queens/",          group: "LinkedIn" },
  { name: "Tango",        url: "https://www.linkedin.com/games/tango/",           group: "LinkedIn" },
  { name: "Zip",          url: "https://www.linkedin.com/games/zip/",             group: "LinkedIn" },
  { name: "Mini Sudoku",  url: "https://www.linkedin.com/games/mini-sudoku/",     group: "LinkedIn" },
  { name: "Crossclimb",   url: "https://www.linkedin.com/games/crossclimb/",      group: "LinkedIn" },
  { name: "Pinpoint",     url: "https://www.linkedin.com/games/pinpoint/",        group: "LinkedIn" },

  { name: "Krillion",     url: "https://krillion.io/",                            group: "Other" },
  { name: "Fermi",        url: "https://fermi.gg/",                               group: "Other" },
  { name: "Semantle",     url: "https://semantle.com/",                           group: "Other" },
  { name: "Middle Word",  url: "https://middleword.com/",                         group: "Other" },
  { name: "Perceptle",    url: "https://perceptle.io/",                           group: "Other" },

  { name: "Bandle",       url: "https://bandle.app/",                             group: "Music" },
  { name: "שירדל",        url: "https://shirdle.app/",                            group: "Music" },
  { name: "נחשיר",        url: "https://guesssong.co.il/",                        group: "Music" },
];

window.SUGGESTED_GAMES = [
  { name: "NYT Crossword", url: "https://www.nytimes.com/crosswords",              group: "NYT Games" },
  { name: "Sumbreak",      url: "https://www.linkedin.com/games/sumbreak/",        group: "LinkedIn" },
  { name: "Wend",          url: "https://www.linkedin.com/games/wend/",            group: "LinkedIn" },
  { name: "Patches",       url: "https://www.linkedin.com/games/patches/",         group: "LinkedIn" },
  { name: "Worldle",       url: "https://worldlegame.io/",                         group: "Geography" },
  { name: "Globle",        url: "https://globle-game.com/",                        group: "Geography" },
  { name: "Travle",        url: "https://travle.earth/",                           group: "Geography" },
  { name: "Framed",        url: "https://framed.wtf/",                             group: "Movies" },
  { name: "Contexto",      url: "https://contexto.me/",                            group: "Words" },
  { name: "Quordle",       url: "https://www.merriam-webster.com/games/quordle/",  group: "Words" },
  { name: "Waffle",        url: "https://wafflegame.net/daily",                    group: "Words" },
  { name: "Nerdle",        url: "https://nerdlegame.com/",                         group: "Numbers" },
  { name: "Costcodle",     url: "https://costcodle.com/",                          group: "Other" },
  { name: "Metazooa",      url: "https://metazooa.com/",                           group: "Other" },
  { name: "Guardian Quick Crossword", url: "https://www.theguardian.com/crosswords/series/quick", group: "Crosswords" },
];

// Game-specific icons stored with the app, matched by link (without https://, www. or a
// trailing slash). These win over the website's generic icon, so every LinkedIn game gets
// its own picture instead of the LinkedIn logo. Games added by hand still fall back to
// the site's icon.
window.BUILTIN_ICONS = {
  "nytimes.com/games/wordle/index.html": "icons/games/wordle.png",
  "nytimes.com/games/wordle": "icons/games/wordle.png",
  "nytimes.com/games/connections": "icons/games/connections.png",
  "nytimes.com/games/strands": "icons/games/strands.png",
  "nytimes.com/puzzles/spelling-bee": "icons/games/spelling-bee.png",
  "nytimes.com/crosswords/game/mini": "icons/games/mini.png",
  "nytimes.com/games/pips": "icons/games/pips.png",
  "nytimes.com/puzzles/letter-boxed": "icons/games/letter-boxed.png",
  "nytimes.com/puzzles/tiles": "icons/games/tiles.png",
  "nytimes.com/puzzles/sudoku": "icons/games/sudoku.png",
  "nytimes.com/crosswords": "icons/games/crossword.png",
  "linkedin.com/games/queens": "icons/games/queens.png",
  "linkedin.com/games/tango": "icons/games/tango.png",
  "linkedin.com/games/zip": "icons/games/zip.png",
  "linkedin.com/games/mini-sudoku": "icons/games/mini-sudoku.png",
  "linkedin.com/games/crossclimb": "icons/games/crossclimb.png",
  "linkedin.com/games/pinpoint": "icons/games/pinpoint.png",
  "linkedin.com/games/sumbreak": "icons/games/sumbreak.png",
  "linkedin.com/games/wend": "icons/games/wend.png",
  "linkedin.com/games/patches": "icons/games/patches.png",
  "krillion.io": "icons/games/krillion.png",
  "fermi.gg": "icons/games/fermi.png",
  "semantle.com": "icons/games/semantle.png",
  "middleword.com": "icons/games/middleword.png",
  "perceptle.io": "icons/games/perceptle.png",
  "bandle.app": "icons/games/bandle.png",
  "shirdle.app": "icons/games/shirdle.png",
  "guesssong.co.il": "icons/games/guesssong.png",
};
