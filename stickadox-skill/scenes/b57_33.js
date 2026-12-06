import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "mason": {
      "shirtColor": "#B45309",
      "shirtShade": "#78350F",
      "hasBelt": true,
      "hasButtons": false,
      "hatStyle": "hard_hat",
      "hatColor": "#FACC15",
      "mustache": true,
      "hairColor": "#1C1917",
      "badgeText": "MING"
    },
    "sci": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#2563EB",
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "LAB"
    }
  },
  "shots": [
    {
      "world": "castle_walls",
      "bgHex": 1973067,
      "sign": [
        "GREAT WALL · 1400s",
        "HELD UP BY STICKY RICE!",
        "gold"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "mason",
          "x": -0.78,
          "turn": 0.65,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        }
      ]
    },
    {
      "world": "castle_walls",
      "bgHex": 2822672,
      "shake": 0.05,
      "sign": [
        "EARTHQUAKES & WINTERS",
        "NEEDED SUPER MORTAR",
        "yellow"
      ],
      "actors": [
        {
          "id": "mason",
          "x": 0,
          "turn": -0.25,
          "emotion": "skeptical",
          "sweat": true,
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
      "world": "kitchen_diner",
      "bgHex": 2495499,
      "sign": [
        "SECRET INGREDIENT:",
        "BOILED STICKY RICE!",
        "gold"
      ],
      "actors": [
        {
          "id": "mason",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
          "emotion": "smug",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.1
          }
        }
      ]
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 1323814,
      "board": {
        "style": "chalk",
        "header": "ANCIENT COMPOSITE",
        "line1": "STICKY RICE STARCH",
        "line2": "+ SLAKED LIME = ROCK!",
        "footer": "NANO-CRYSTAL SEAL!",
        "circle": true
      },
      "actors": [
        {
          "id": "sci",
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
      "bgHex": 988970,
      "sign": [
        "MODERN LAB PROOF:",
        "ULTRA-DENSE CRYSTALS!",
        "blue"
      ],
      "fx": "sparks",
      "actors": [
        {
          "id": "sci",
          "x": -0.8,
          "behindDesk": true,
          "turn": 0.65,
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
      "world": "castle_walls",
      "bgHex": 1973067,
      "sign": [
        "600 YEARS LATER:",
        "NOT EVEN WEEDS GROW!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "mason",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "wave_off"
          }
        },
        {
          "id": "sci",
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
      "world": "castle_walls",
      "bgHex": 2495499,
      "shake": 0.04,
      "sign": [
        "SO INDESTRUCTIBLE:",
        "STALLED BULLDOZERS!",
        "yellow"
      ],
      "actors": [
        {
          "id": "sci",
          "x": 0,
          "turn": 0.15,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "head_clutch"
          }
        }
      ]
    },
    {
      "world": "castle_walls",
      "bgHex": 1973067,
      "sign": [
        "STICKY RICE MORTAR",
        "ANCIENT GENIUS",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
