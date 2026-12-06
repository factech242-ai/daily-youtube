import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "geo": {
      "shirtColor": "#16A34A",
      "shirtShade": "#15803D",
      "hasBelt": true,
      "hasButtons": false,
      "hatStyle": "beanie",
      "hatColor": "#B45309",
      "glasses": true,
      "hairColor": "#292524",
      "badgeText": "SWI"
    },
    "astro": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "collarRing": true,
      "nasaPatch": true,
      "hasBelt": true,
      "hasButtons": false,
      "hairStyle": "parted",
      "hairColor": "#451A03"
    }
  },
  "shots": [
    {
      "world": "small_town",
      "action": "dog_mayor",
      "bgHex": 165063,
      "sign": [
        "SWISS ALPS · 1941",
        "DOG BURRS -> VELCRO!",
        "yellow"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "geo",
          "x": -0.92,
          "turn": 0.65,
          "emotion": "skeptical",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.1
          }
        }
      ]
    },
    {
      "world": "small_town",
      "action": "dog_mayor",
      "bgHex": 223649,
      "sign": [
        "BURDOCK SEEDS",
        "CLUNG TO EVERYTHING!",
        "green"
      ],
      "actors": [
        {
          "id": "geo",
          "x": 0.92,
          "turn": -0.65,
          "emotion": "angry",
          "sweat": true,
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "chemistry_lab",
      "bgHex": 988970,
      "sign": [
        "UNDER THE MICROSCOPE",
        "SECRET OF NATURE",
        "blue"
      ],
      "actors": [
        {
          "id": "geo",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "clipboard",
            "heldHand": "right"
          }
        }
      ]
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 2498841,
      "board": {
        "style": "chalk",
        "header": "BIOMIMICRY DESIGN",
        "line1": "TINY NYLON HOOKS",
        "line2": "+ SOFT FABRIC LOOPS",
        "footer": "VELVET + CROCHET = VELCRO!",
        "circle": true
      },
      "actors": [
        {
          "id": "geo",
          "x": 0,
          "turn": 0.15,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.45
          }
        }
      ]
    },
    {
      "world": "chemistry_lab",
      "bgHex": 1976635,
      "sign": [
        "10 YEARS OF TESTING",
        "FASHION BOSSES LAUGHED",
        "yellow"
      ],
      "actors": [
        {
          "id": "geo",
          "x": 0,
          "behindDesk": true,
          "turn": -0.25,
          "emotion": "wince",
          "sweat": true,
          "pose": {
            "leftArm": "clasp",
            "rightArm": "clasp"
          }
        }
      ]
    },
    {
      "world": "mars_space",
      "bgHex": 461332,
      "sign": [
        "NASA APOLLO ADOPTION!",
        "ZERO-G GEAR STRAPS",
        "gold"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "astro",
          "x": 0,
          "y": 0.45,
          "turn": 0.18,
          "emotion": "proud",
          "pose": {
            "leftArm": "zeroG_float",
            "rightArm": "salute",
            "zeroG": true
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 988970,
      "sign": [
        "SHOES · SPACE · HOSPITALS",
        "GLOBAL INVENTION!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "geo",
          "x": -0.8,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "cash_bag",
            "heldHand": "right"
          }
        },
        {
          "id": "astro",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "proud",
          "pose": {
            "leftArm": "salute",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "small_town",
      "action": "dog_mayor",
      "bgHex": 165063,
      "sign": [
        "INSPIRED BY ONE HIKE",
        "VELCRO CHANGED EARTH",
        "yellow"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
