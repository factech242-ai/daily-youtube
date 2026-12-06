import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "petrov": {
      "shirtColor": "#334155",
      "shirtShade": "#1E293B",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "guard_cap",
      "hatColor": "#334155",
      "headset": true,
      "hairColor": "#292524",
      "badgeText": "COL"
    },
    "gen": {
      "shirtColor": "#475569",
      "shirtShade": "#1E293B",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "guard_cap",
      "hatColor": "#1E293B",
      "mustache": true,
      "hairColor": "#CBD5E1",
      "badgeText": "GEN"
    }
  },
  "shots": [
    {
      "world": "mission_control",
      "bgHex": 1968912,
      "sign": [
        "MOSCOW BUNKER · 1983",
        "1 MAN SAVED THE WORLD",
        "red"
      ],
      "fx": "alarm",
      "actors": [
        {
          "id": "petrov",
          "x": -0.35,
          "behindDesk": true,
          "turn": 0.55,
          "emotion": "wide_shock",
          "sweat": true,
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.1
          }
        }
      ]
    },
    {
      "world": "vintage_computer",
      "bgHex": 2362128,
      "shake": 0.04,
      "sign": [
        "12:15 AM · SIRENS BLARE",
        "EARLY WARNING TRIGGERED",
        "red"
      ],
      "fx": "alarm",
      "actors": [
        {
          "id": "petrov",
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
      "world": "lab_chalkboard",
      "bgHex": 1968912,
      "board": {
        "style": "terminal",
        "header": "OKO SATELLITE ALERT",
        "line1": "5 MISSILES INBOUND!",
        "line2": "LAUNCH CONFIRMED!",
        "footer": "HIGHEST RELIABILITY!",
        "circle": true
      },
      "fx": "alarm",
      "actors": [
        {
          "id": "petrov",
          "x": 0,
          "turn": 0.15,
          "emotion": "wide_shock",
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
      "world": "mission_control",
      "bgHex": 2362128,
      "shake": 0.04,
      "sign": [
        "STRICT PROTOCOL:",
        "CALL NUCLEAR STRIKE!",
        "red"
      ],
      "fx": "alarm",
      "actors": [
        {
          "id": "petrov",
          "x": -0.4,
          "behindDesk": true,
          "turn": 0.72,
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
      "bgHex": 988970,
      "board": {
        "style": "chalk",
        "header": "PETROV’S LOGIC:",
        "line1": "REAL STRIKE = 500+",
        "line2": "ONLY 5 = GLITCH!",
        "footer": "TRUST HUMAN INSTINCT!",
        "circle": true
      },
      "actors": [
        {
          "id": "petrov",
          "x": 0,
          "turn": 0.15,
          "emotion": "skeptical",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.45
          }
        }
      ]
    },
    {
      "world": "mission_control",
      "bgHex": 988970,
      "sign": [
        "\"FALSE ALARM!\"",
        "20 MINUTES OF SILENCE",
        "yellow"
      ],
      "actors": [
        {
          "id": "petrov",
          "x": -0.35,
          "behindDesk": true,
          "turn": 0.55,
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
      "world": "parliament_hall",
      "bgHex": 401433,
      "sign": [
        "SUNLIGHT ON CLOUDS!",
        "ZERO MISSILES LAUNCHED",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "petrov",
          "x": -0.8,
          "behindDesk": true,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        },
        {
          "id": "gen",
          "x": 0.84,
          "behindDesk": true,
          "turn": -0.65,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "head_clutch"
          }
        }
      ]
    },
    {
      "world": "mission_control",
      "bgHex": 988970,
      "sign": [
        "STANISLAV PETROV",
        "SAVED 8 BILLION LIVES",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
