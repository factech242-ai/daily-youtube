import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "silver": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#0284C7",
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "3M"
    },
    "fry": {
      "shirtColor": "#16A34A",
      "shirtShade": "#15803D",
      "hasBelt": true,
      "hasButtons": false,
      "hairStyle": "tuft",
      "hairColor": "#451A03",
      "badgeText": "FRY"
    }
  },
  "shots": [
    {
      "world": "chemistry_lab",
      "action": "sticky_note",
      "bgHex": 988970,
      "sign": [
        "3M LAB · 1968",
        "FAILED GLUE -> BILLIONS!",
        "yellow"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "silver",
          "x": -0.78,
          "behindDesk": true,
          "turn": 0.55,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.1
          }
        }
      ]
    },
    {
      "world": "chemistry_lab",
      "bgHex": 1976635,
      "sign": [
        "GOAL: SUPER GLUE",
        "FOR AIRPLANE WINGS",
        "blue"
      ],
      "actors": [
        {
          "id": "silver",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
          "emotion": "smug",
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
      "bgHex": 1976635,
      "board": {
        "style": "chalk",
        "header": "ACCIDENTAL FORMULA",
        "line1": "MICRO-SPHERES!",
        "line2": "STICKS & PEELS!",
        "footer": "ZERO RESIDUE LEFT!",
        "circle": true
      },
      "actors": [
        {
          "id": "silver",
          "x": 0,
          "turn": 0.1,
          "emotion": "skeptical",
          "sweat": true,
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.45
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 2036756,
      "sign": [
        "6 YEARS REJECTED!",
        "\"WHO WANTS WEAK GLUE?\"",
        "red"
      ],
      "actors": [
        {
          "id": "silver",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "wince",
          "sweat": true,
          "pose": {
            "leftArm": "clasp",
            "rightArm": "clasp"
          }
        },
        {
          "id": "fry",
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
      "world": "parliament_hall",
      "bgHex": 2495499,
      "sign": [
        "1974 · ART FRY",
        "BOOKMARKS FALLING!",
        "yellow"
      ],
      "actors": [
        {
          "id": "fry",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
          "emotion": "angry",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "hold_prop",
            "heldProp": "paper_slip",
            "heldHand": "right"
          }
        }
      ]
    },
    {
      "world": "chemistry_lab",
      "action": "sticky_note",
      "bgHex": 988970,
      "sign": [
        "CANARY YELLOW SCRAP!",
        "POST-IT NOTE BORN!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "silver",
          "x": -0.82,
          "behindDesk": true,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        },
        {
          "id": "fry",
          "x": 0.84,
          "behindDesk": true,
          "turn": -0.65,
          "emotion": "proud",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 988970,
      "sign": [
        "BOISE BLITZ · 1978",
        "90% REORDERED!",
        "green"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "fry",
          "x": -0.78,
          "turn": 0.55,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "cash_bag",
            "heldHand": "right"
          }
        },
        {
          "id": "silver",
          "x": 0.82,
          "turn": -0.55,
          "emotion": "proud",
          "pose": {
            "leftArm": "salute",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "chemistry_lab",
      "action": "sticky_note",
      "bgHex": 988970,
      "sign": [
        "WEAKEST GLUE EVER",
        "50 BILLION SOLD/YR!",
        "yellow"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
