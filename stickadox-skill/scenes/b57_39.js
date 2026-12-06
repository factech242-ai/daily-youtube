import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "inv": {
      "shirtColor": "#2563EB",
      "shirtShade": "#1D4ED8",
      "hasBelt": true,
      "hasButtons": false,
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "INV"
    },
    "ibm": {
      "shirtColor": "#1E293B",
      "shirtShade": "#0F172A",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#38BDF8",
      "hairStyle": "parted",
      "hairColor": "#451A03",
      "badgeText": "IBM"
    }
  },
  "shots": [
    {
      "world": "chemistry_lab",
      "bgHex": 988970,
      "sign": [
        "NEW JERSEY · 1957",
        "FAILED 3D WALLPAPER!",
        "yellow"
      ],
      "actors": [
        {
          "id": "inv",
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
      "world": "chemistry_lab",
      "bgHex": 1976635,
      "sign": [
        "2 SHOWER CURTAINS",
        "+ HEAT-SEALING MACHINE",
        "blue"
      ],
      "fx": "sparks",
      "actors": [
        {
          "id": "inv",
          "x": 0,
          "behindDesk": true,
          "turn": -0.2,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "wrench",
            "heldHand": "right"
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 1976635,
      "sign": [
        "PITCH TO DESIGNERS:",
        "BUBBLY LIVING ROOMS!",
        "gold"
      ],
      "actors": [
        {
          "id": "inv",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "clipboard",
            "heldHand": "right"
          }
        },
        {
          "id": "ibm",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "skeptical",
          "pose": {
            "leftArm": "crossed",
            "rightArm": "crossed"
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 2362128,
      "sign": [
        "ZERO BUYERS!",
        "TOTAL WALLPAPER FLOP",
        "red"
      ],
      "actors": [
        {
          "id": "inv",
          "x": 0,
          "turn": 0.15,
          "emotion": "wince",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "head_clutch"
          }
        }
      ]
    },
    {
      "world": "small_town",
      "bgHex": 223649,
      "sign": [
        "PLAN B: GREENHOUSES",
        "FLOPPED AGAIN!",
        "red"
      ],
      "actors": [
        {
          "id": "inv",
          "x": 0,
          "turn": -0.2,
          "emotion": "deadpan",
          "sweat": true,
          "pose": {
            "leftArm": "clasp",
            "rightArm": "clasp"
          }
        }
      ]
    },
    {
      "world": "vintage_computer",
      "bgHex": 988970,
      "sign": [
        "1960 · IBM 1401",
        "NEEDED SAFE PACKAGING!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "ibm",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.15
          }
        },
        {
          "id": "inv",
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
      "world": "warehouse",
      "action": "crate_roll",
      "bgHex": 988970,
      "sign": [
        "ZERO BROKEN UNITS!",
        "BILLION-DOLLAR HIT",
        "green"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "inv",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "cash_bag",
            "heldHand": "right"
          }
        }
      ]
    },
    {
      "world": "warehouse",
      "action": "crate_roll",
      "bgHex": 1976635,
      "sign": [
        "FAILED WALLPAPER",
        "WORLDS #1 PACKING WRAP",
        "yellow"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
