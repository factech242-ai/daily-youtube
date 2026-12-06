import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "coder": {
      "shirtColor": "#2563EB",
      "shirtShade": "#1D4ED8",
      "hasBelt": true,
      "hasButtons": false,
      "glasses": true,
      "hairStyle": "tuft",
      "hairColor": "#451A03",
      "badgeText": "CAM"
    },
    "pal": {
      "shirtColor": "#16A34A",
      "shirtShade": "#15803D",
      "hasBelt": true,
      "hasButtons": false,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "DEV"
    }
  },
  "shots": [
    {
      "world": "kitchen_diner",
      "bgHex": 1976635,
      "sign": [
        "CAMBRIDGE · 1991",
        "FIRST WEBCAM EVER!",
        "yellow"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "coder",
          "x": -0.78,
          "behindDesk": true,
          "turn": 0.55,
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
      "world": "kitchen_diner",
      "bgHex": 2495499,
      "sign": [
        "TROJAN ROOM POT",
        "3 FLOORS DOWNSTAIRS!",
        "blue"
      ],
      "actors": [
        {
          "id": "pal",
          "x": -0.78,
          "behindDesk": true,
          "turn": 0.6,
          "emotion": "deadpan",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "kitchen_diner",
      "bgHex": 2822672,
      "sign": [
        "POT IS EMPTY AGAIN!",
        "PROGRAMMERS FURIOUS",
        "red"
      ],
      "actors": [
        {
          "id": "coder",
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
      "world": "vintage_computer",
      "bgHex": 988970,
      "sign": [
        "GENIUS LAZY HACK:",
        "128x128 LIVE CAMERA!",
        "green"
      ],
      "fx": "sparks",
      "actors": [
        {
          "id": "coder",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "wrench",
            "heldHand": "right"
          }
        },
        {
          "id": "pal",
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
      "world": "lab_chalkboard",
      "bgHex": 269073,
      "board": {
        "style": "terminal",
        "header": "XCOFFEE · 1991",
        "line1": "3 FRAMES / MINUTE",
        "line2": "STATUS: POT FULL!",
        "footer": "ZERO WASTED TRIPS!",
        "circle": true
      },
      "actors": [
        {
          "id": "pal",
          "x": 0,
          "turn": 0.15,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        }
      ]
    },
    {
      "world": "vintage_computer",
      "bgHex": 988970,
      "sign": [
        "1993: PUT ON THE WEB",
        "2.4 MILLION VIEWERS!",
        "gold"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "coder",
          "x": -0.8,
          "turn": 0.65,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "wave_off"
          }
        },
        {
          "id": "pal",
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
      "world": "marble_hq",
      "bgHex": 1976635,
      "sign": [
        "2001 EBAY AUCTION",
        "SOLD FOR $5,000+!",
        "green"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "coder",
          "x": 0,
          "turn": 0.15,
          "emotion": "happy_closed",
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
        "ONE COFFEE POT",
        "BIRTHED LIVE STREAMING",
        "yellow"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
