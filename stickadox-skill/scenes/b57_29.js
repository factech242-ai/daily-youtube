import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "driver": {
      "shirtColor": "#1E3A5F",
      "shirtShade": "#0F172A",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "guard_cap",
      "hatColor": "#1E293B",
      "mustache": true,
      "hairColor": "#292524",
      "badgeText": "CAR"
    },
    "duke": {
      "shirtColor": "#1D4ED8",
      "shirtShade": "#1E3A8A",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "top_hat",
      "hatColor": "#111827",
      "mustache": true,
      "hairColor": "#451A03",
      "badgeText": "AUS"
    },
    "plotter": {
      "shirtColor": "#334155",
      "shirtShade": "#1E293B",
      "hasBelt": true,
      "hasButtons": false,
      "hatStyle": "beanie",
      "hatColor": "#1E293B",
      "hairColor": "#1C1917"
    }
  },
  "shots": [
    {
      "world": "oslo_street",
      "bgHex": 1976635,
      "sign": [
        "SARAJEVO · JUNE 1914",
        "ONE WRONG TURN -> WWI",
        "red"
      ]
    },
    {
      "world": "oslo_street",
      "bgHex": 2495499,
      "sign": [
        "MORNING ESCAPE!",
        "BOMB ATTACK MISSED",
        "yellow"
      ],
      "actors": [
        {
          "id": "duke",
          "x": -0.78,
          "turn": 0.65,
          "emotion": "wide_shock",
          "sweat": true,
          "pose": {
            "leftArm": "shield_blast",
            "rightArm": "shield_blast"
          }
        },
        {
          "id": "driver",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "wince",
          "sweat": true,
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        }
      ]
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 2498841,
      "board": {
        "style": "paper",
        "header": "ROUTE CHANGE MEMO",
        "line1": "NEW SAFE ROAD ->",
        "line2": "NEVER TOLD DRIVER!",
        "footer": "OLD MAP STILL USED!",
        "circle": true
      },
      "actors": [
        {
          "id": "driver",
          "x": 0,
          "turn": 0.15,
          "emotion": "skeptical",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "compass_map",
            "heldHand": "right"
          }
        }
      ]
    },
    {
      "world": "roadside",
      "bgHex": 1976635,
      "shake": 0.05,
      "sign": [
        "WRONG STREET TURN!",
        "ENGINE STALLED DEAD",
        "red"
      ],
      "fx": "alarm",
      "actors": [
        {
          "id": "driver",
          "x": -0.82,
          "turn": 0.68,
          "emotion": "teeth_panic",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "head_clutch"
          }
        },
        {
          "id": "duke",
          "x": 0.84,
          "turn": -0.68,
          "emotion": "angry",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.1
          }
        }
      ]
    },
    {
      "world": "oslo_street",
      "bgHex": 2036756,
      "sign": [
        "5 FEET AWAY:",
        "CHANCE ENCOUNTER!",
        "red"
      ],
      "actors": [
        {
          "id": "plotter",
          "x": 0,
          "turn": -0.35,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.15
          }
        }
      ]
    },
    {
      "world": "oslo_street",
      "bgHex": 2821646,
      "shake": 0.05,
      "sign": [
        "STALLED MOTORCADE",
        "HISTORY CHANGED",
        "red"
      ],
      "fx": "rain",
      "actors": [
        {
          "id": "driver",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "wide_shock",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "head_clutch"
          }
        },
        {
          "id": "plotter",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "deadpan",
          "pose": {
            "leftArm": "crossed",
            "rightArm": "crossed"
          }
        }
      ]
    },
    {
      "world": "parliament_hall",
      "bgHex": 1839627,
      "sign": [
        "ALLIANCES TRIGGERED",
        "30 NATIONS AT WAR",
        "gold"
      ],
      "actors": [
        {
          "id": "duke",
          "x": 0,
          "behindDesk": true,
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
      "world": "roadside",
      "bgHex": 1976635,
      "sign": [
        "ONE WRONG TURN · 1914",
        "RESHAPED THE 20TH CENTURY",
        "gold"
      ]
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
