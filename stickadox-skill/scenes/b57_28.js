import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "chef": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "beanie",
      "hatColor": "#F8FAFC",
      "mustache": true,
      "hairColor": "#1C1917",
      "badgeText": "CHEF"
    },
    "diner": {
      "shirtColor": "#1E293B",
      "shirtShade": "#0F172A",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#DC2626",
      "hatStyle": "top_hat",
      "hatColor": "#111827",
      "hairColor": "#292524"
    }
  },
  "shots": [
    {
      "world": "kitchen_diner",
      "bgHex": 1976635,
      "sign": [
        "SARATOGA · 1853",
        "INVENTED OUT OF SPITE!",
        "yellow"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "chef",
          "x": -0.82,
          "behindDesk": true,
          "turn": 0.65,
          "emotion": "angry",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.1
          }
        },
        {
          "id": "diner",
          "x": 0.84,
          "behindDesk": true,
          "turn": -0.65,
          "emotion": "smug",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "kitchen_diner",
      "bgHex": 2495499,
      "sign": [
        "\"TOO THICK & SOGGY!\"",
        "SENT BACK TWICE!",
        "red"
      ],
      "actors": [
        {
          "id": "diner",
          "x": 0.65,
          "behindDesk": true,
          "turn": -0.6,
          "emotion": "angry",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        },
        {
          "id": "chef",
          "x": -0.78,
          "behindDesk": true,
          "turn": 0.6,
          "emotion": "skeptical",
          "sweat": true,
          "pose": {
            "leftArm": "crossed",
            "rightArm": "crossed"
          }
        }
      ]
    },
    {
      "world": "kitchen_diner",
      "bgHex": 2822672,
      "shake": 0.04,
      "sign": [
        "CHEF GEORGE CRUM",
        "SNAPPED IN THE KITCHEN",
        "red"
      ],
      "fx": "fire",
      "actors": [
        {
          "id": "chef",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
          "emotion": "angry",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "head_clutch"
          }
        }
      ]
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 2498841,
      "board": {
        "style": "chalk",
        "header": "PETTY REVENGE RECIPE",
        "line1": "PAPER-THIN SLICES",
        "line2": "FRIED CRISP + SALT!",
        "footer": "IMPOSSIBLE TO FORK!",
        "circle": true
      },
      "actors": [
        {
          "id": "chef",
          "x": 0,
          "turn": 0.15,
          "emotion": "smug",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.45
          }
        }
      ]
    },
    {
      "world": "kitchen_diner",
      "bgHex": 1976635,
      "sign": [
        "THE ULTIMATE PRANK",
        "SERVED HOT!",
        "yellow"
      ],
      "actors": [
        {
          "id": "chef",
          "x": -0.82,
          "behindDesk": true,
          "turn": 0.68,
          "emotion": "smug",
          "pose": {
            "leftArm": "crossed",
            "rightArm": "crossed"
          }
        },
        {
          "id": "diner",
          "x": 0.84,
          "behindDesk": true,
          "turn": -0.68,
          "emotion": "skeptical",
          "pose": {
            "leftArm": "hips",
            "rightArm": "bite_prop",
            "heldProp": "sandwich",
            "heldHand": "right"
          }
        }
      ]
    },
    {
      "world": "kitchen_diner",
      "bgHex": 988970,
      "sign": [
        "ONE GIANT CRUNCH...",
        "\"BRING ME MORE!\"",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "diner",
          "x": 0.82,
          "behindDesk": true,
          "turn": -0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "salute",
            "rightArm": "hips"
          }
        },
        {
          "id": "chef",
          "x": -0.82,
          "behindDesk": true,
          "turn": 0.65,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 988970,
      "sign": [
        "SARATOGA CHIPS",
        "$30 BILLION INDUSTRY!",
        "gold"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "chef",
          "x": 0,
          "turn": 0.15,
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
      "world": "kitchen_diner",
      "bgHex": 1976635,
      "sign": [
        "PETTIEST PRANK EVER",
        "WORLDS FAVORITE SNACK",
        "yellow"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
