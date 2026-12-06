import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "inmate": {
      "shirtColor": "#EA580C",
      "shirtShade": "#C2410C",
      "hasBelt": true,
      "hasButtons": false,
      "hairStyle": "tuft",
      "hairColor": "#292524",
      "badgeText": "INM"
    },
    "jogger": {
      "shirtColor": "#334155",
      "shirtShade": "#1E293B",
      "hasBelt": true,
      "hasButtons": false,
      "hairStyle": "tuft",
      "hairColor": "#292524"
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
      "badgeText": "COP"
    }
  },
  "shots": [
    {
      "world": "warehouse",
      "action": "crate_roll",
      "bgHex": 1976635,
      "sign": [
        "LOUISIANA · 2006",
        "MAILED OUT OF PRISON!",
        "yellow"
      ],
      "actors": [
        {
          "id": "inmate",
          "x": 0.85,
          "turn": -0.65,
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
      "world": "warehouse",
      "bgHex": 1976635,
      "sign": [
        "PRISON MAIL WORKSHOP",
        "SECRET BREATHING POD",
        "gold"
      ],
      "actors": [
        {
          "id": "inmate",
          "x": -0.45,
          "turn": 0.45,
          "emotion": "smug",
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
      "world": "warehouse",
      "bgHex": 988970,
      "sign": [
        "HIDDEN IN MAILBAGS",
        "WAIT FOR PICKUP...",
        "blue"
      ],
      "actors": [
        {
          "id": "cop",
          "x": 0.85,
          "turn": -0.55,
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
      "world": "warehouse",
      "action": "crate_roll",
      "bgHex": 1516884,
      "sign": [
        "FORKLIFTED OUTSIDE!",
        "PAST RAZOR-WIRE FENCE",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "cop",
          "x": 0.92,
          "turn": -0.55,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "roadside",
      "bgHex": 165063,
      "sign": [
        "LUNCH BREAK ESCAPE!",
        "SLICED OPEN & RAN",
        "yellow"
      ],
      "actors": [
        {
          "id": "jogger",
          "x": -0.75,
          "moveX": 1.4,
          "walk": true,
          "turn": 0.78,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "rest",
            "rightArm": "rest"
          }
        }
      ]
    },
    {
      "world": "roadside",
      "bgHex": 223649,
      "sign": [
        "STOPPED BY POLICE!",
        "DASHCAM INTERROGATION",
        "red"
      ],
      "actors": [
        {
          "id": "cop",
          "x": -0.82,
          "turn": 0.68,
          "emotion": "skeptical",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.05
          }
        },
        {
          "id": "jogger",
          "x": 0.82,
          "turn": -0.68,
          "emotion": "smug",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "roadside",
      "bgHex": 165063,
      "sign": [
        "TOTAL POKER FACE!",
        "COP LET HIM GO!",
        "green"
      ],
      "actors": [
        {
          "id": "cop",
          "x": -0.85,
          "turn": 0.68,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "wave_off"
          }
        },
        {
          "id": "jogger",
          "x": 0.55,
          "moveX": 0.65,
          "walk": true,
          "turn": 0.75,
          "emotion": "smug",
          "pose": {
            "leftArm": "rest",
            "rightArm": "rest"
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 1976635,
      "sign": [
        "18 MONTHS ON THE RUN",
        "ESCAPED BY US MAIL",
        "gold"
      ],
      "actors": [
        {
          "id": "cop",
          "x": 0,
          "turn": 0,
          "emotion": "wide_shock",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "head_clutch"
          }
        }
      ]
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
