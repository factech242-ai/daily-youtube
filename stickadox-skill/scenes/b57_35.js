import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "astro": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "collarRing": true,
      "nasaPatch": true,
      "hasBelt": true,
      "hasButtons": false,
      "hairStyle": "parted",
      "hairColor": "#292524"
    },
    "fisher": {
      "shirtColor": "#2563EB",
      "shirtShade": "#1D4ED8",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#FACC15",
      "glasses": true,
      "hairStyle": "tuft",
      "hairColor": "#451A03",
      "badgeText": "PEN"
    }
  },
  "shots": [
    {
      "world": "mars_space",
      "bgHex": 461332,
      "sign": [
        "SPACE PEN MYTH",
        "100% BUSTED!",
        "red"
      ],
      "actors": [
        {
          "id": "astro",
          "x": 0,
          "y": 0.45,
          "turn": 0.15,
          "emotion": "skeptical",
          "pose": {
            "leftArm": "zeroG_float",
            "rightArm": "wave_off",
            "zeroG": true
          }
        }
      ]
    },
    {
      "world": "mission_control",
      "bgHex": 988970,
      "sign": [
        "1960s REALITY:",
        "BOTH SIDES USED PENCILS",
        "blue"
      ],
      "actors": [
        {
          "id": "astro",
          "x": -0.35,
          "behindDesk": true,
          "turn": 0.55,
          "emotion": "deadpan",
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
      "world": "mars_space",
      "bgHex": 1705992,
      "shake": 0.04,
      "sign": [
        "ZERO-G HAZARD!",
        "FLAMMABLE WOOD TIPS",
        "red"
      ],
      "fx": "fire",
      "actors": [
        {
          "id": "astro",
          "x": 0,
          "y": 0.45,
          "turn": -0.2,
          "emotion": "wide_shock",
          "sweat": true,
          "pose": {
            "leftArm": "shield_blast",
            "rightArm": "shield_blast",
            "zeroG": true
          }
        }
      ]
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 2362128,
      "board": {
        "style": "terminal",
        "header": "GRAPHITE DANGER!",
        "line1": "FLOATING LEAD DUST",
        "line2": "= COCKPIT FIRE RISK!",
        "footer": "SPARKS IN PURE OXYGEN!",
        "circle": true
      },
      "fx": "sparks",
      "actors": [
        {
          "id": "astro",
          "x": 0,
          "turn": 0.15,
          "emotion": "teeth_panic",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "head_clutch"
          }
        }
      ]
    },
    {
      "world": "chemistry_lab",
      "bgHex": 988970,
      "sign": [
        "PAUL FISHER · 1965",
        "PRIVATELY FUNDED PEN!",
        "gold"
      ],
      "actors": [
        {
          "id": "fisher",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
          "emotion": "smug",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.15
          }
        }
      ]
    },
    {
      "world": "mars_space",
      "bgHex": 461332,
      "sign": [
        "PRESSURIZED NITROGEN",
        "WRITES IN ZERO-G!",
        "green"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "astro",
          "x": 0,
          "y": 0.45,
          "turn": 0.15,
          "emotion": "happy_closed",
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
        "ONLY $2.95 PER PEN!",
        "NASA & USSR BOTH BOUGHT",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "fisher",
          "x": -0.8,
          "turn": 0.65,
          "emotion": "proud",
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
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "salute",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "mars_space",
      "bgHex": 461332,
      "sign": [
        "NO MILLIONS WASTED",
        "REAL SPACE SAFETY!",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
