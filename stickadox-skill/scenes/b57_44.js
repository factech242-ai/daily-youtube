import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "eng": {
      "shirtColor": "#EA580C",
      "shirtShade": "#9A3412",
      "hasBelt": true,
      "hasButtons": false,
      "hatStyle": "hard_hat",
      "hatColor": "#FACC15",
      "mustache": true,
      "hairColor": "#292524",
      "badgeText": "ENG"
    },
    "guest": {
      "shirtColor": "#1E293B",
      "shirtShade": "#0F172A",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#DC2626",
      "hatStyle": "top_hat",
      "hatColor": "#111827",
      "hairColor": "#451A03"
    }
  },
  "shots": [
    {
      "world": "soil_cutaway",
      "bgHex": 165063,
      "sign": [
        "CHICAGO · 1856",
        "LIFTED ENTIRE CITY 10 FT!",
        "yellow"
      ]
    },
    {
      "world": "oslo_street",
      "bgHex": 1976635,
      "sign": [
        "SWAMPY MUD STREETS",
        "ZERO SEWER DRAINAGE!",
        "red"
      ],
      "fx": "rain",
      "actors": [
        {
          "id": "guest",
          "x": 0,
          "turn": 0.15,
          "emotion": "wince",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 2498841,
      "board": {
        "style": "chalk",
        "header": "CHESBROUGH’S PLAN",
        "line1": "DON’T DEMOLISH CITY",
        "line2": "JACK UP BUILDINGS!",
        "footer": "+10 FT NEW STREET LEVEL!",
        "circle": true
      },
      "actors": [
        {
          "id": "eng",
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
      "world": "soil_cutaway",
      "bgHex": 223649,
      "sign": [
        "PIPES ON TOP OF MUD",
        "NEW FOUNDATION BELOW!",
        "blue"
      ]
    },
    {
      "world": "oslo_street",
      "bgHex": 1451576,
      "sign": [
        "600 MEN · 6,000 JACKS",
        "TURNED AT EVERY WHISTLE!",
        "gold"
      ],
      "actors": [
        {
          "id": "eng",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "proud",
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
        "35,000 TONS HOISTED",
        "ZERO BROKEN WINDOWS!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "eng",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "salute",
            "rightArm": "hips"
          }
        },
        {
          "id": "guest",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "kitchen_diner",
      "bgHex": 1976635,
      "sign": [
        "GUESTS ATE DINNER",
        "WHILE HOTEL ROSE UP!",
        "yellow"
      ],
      "actors": [
        {
          "id": "guest",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
          "emotion": "happy_closed",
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
      "world": "soil_cutaway",
      "bgHex": 165063,
      "sign": [
        "RAISING OF CHICAGO",
        "WILDEST ENGINEERING FEAT",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
