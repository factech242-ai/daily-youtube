import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "driver": {
      "shirtColor": "#1D4ED8",
      "shirtShade": "#1E3A8A",
      "hasBelt": true,
      "hasButtons": false,
      "hatStyle": "beanie",
      "hatColor": "#FACC15",
      "hairColor": "#451A03",
      "badgeText": "SWE"
    },
    "cop": {
      "shirtColor": "#1E3A5F",
      "shirtShade": "#0F172A",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "guard_cap",
      "hatColor": "#1E3A5F",
      "mustache": true,
      "hairColor": "#292524",
      "badgeText": "POL"
    }
  },
  "shots": [
    {
      "world": "roadside",
      "bgHex": 165063,
      "sign": [
        "SWEDEN · SEPT 3, 1967",
        "LEFT -> RIGHT OVERNIGHT!",
        "yellow"
      ],
      "actors": [
        {
          "id": "driver",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "point",
            "pointAngle": -0.1
          }
        },
        {
          "id": "cop",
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
      "world": "lab_chalkboard",
      "bgHex": 2498841,
      "board": {
        "style": "chalk",
        "header": "SWEDEN’S BIG PROBLEM",
        "line1": "90% LEFT-WHEEL CARS",
        "line2": "DRIVING ON LEFT LANE!",
        "footer": "NEIGHBORS ALL DROVE RIGHT!",
        "circle": true
      },
      "actors": [
        {
          "id": "driver",
          "x": 0,
          "turn": 0.15,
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
      "world": "parliament_hall",
      "bgHex": 1839627,
      "sign": [
        "OPERATION DAGEN H",
        "5:00 AM SHARP SWITCH",
        "gold"
      ],
      "actors": [
        {
          "id": "cop",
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
      "world": "roadside",
      "bgHex": 988970,
      "sign": [
        "4:50 AM · FULL STOP!",
        "RADIO COUNTDOWN LIVE",
        "red"
      ],
      "fx": "alarm",
      "actors": [
        {
          "id": "cop",
          "x": 0,
          "turn": 0.1,
          "emotion": "angry",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "wave_off"
          }
        }
      ]
    },
    {
      "world": "roadside",
      "bgHex": 223649,
      "sign": [
        "5:00 AM · CROSS OVER!",
        "EVERY CAR SHIFTS RIGHT",
        "yellow"
      ],
      "actors": [
        {
          "id": "driver",
          "x": -0.85,
          "moveX": 1.55,
          "walk": true,
          "turn": 0.78,
          "emotion": "wince",
          "sweat": true,
          "pose": {
            "leftArm": "rest",
            "rightArm": "rest"
          }
        }
      ]
    },
    {
      "world": "oslo_street",
      "bgHex": 1451576,
      "sign": [
        "360,000 SIGNS FLIPPED",
        "STOCKHOLM JAMMED!",
        "yellow"
      ],
      "actors": [
        {
          "id": "driver",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "teeth_panic",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "head_clutch"
          }
        },
        {
          "id": "cop",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "wide_shock",
          "sweat": true,
          "pose": {
            "leftArm": "point",
            "rightArm": "hips",
            "pointAngle": -0.15
          }
        }
      ]
    },
    {
      "world": "roadside",
      "bgHex": 165063,
      "sign": [
        "ZERO FATALITIES!",
        "CRASHES ACTUALLY DROPPED",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "driver",
          "x": -0.8,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "wave_off"
          }
        },
        {
          "id": "cop",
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
      "world": "roadside",
      "bgHex": 165063,
      "sign": [
        "DAGEN H · 1967",
        "SMOOTHEST FLIP IN HISTORY",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
