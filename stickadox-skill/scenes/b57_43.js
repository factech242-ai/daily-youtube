import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "larry": {
      "shirtColor": "#2563EB",
      "shirtShade": "#1D4ED8",
      "hasBelt": true,
      "hasButtons": false,
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "DEV"
    },
    "sean": {
      "shirtColor": "#16A34A",
      "shirtShade": "#15803D",
      "hasBelt": true,
      "hasButtons": false,
      "hairStyle": "tuft",
      "hairColor": "#451A03",
      "badgeText": "PHD"
    }
  },
  "shots": [
    {
      "world": "vintage_computer",
      "bgHex": 988970,
      "sign": [
        "STANFORD · 1997",
        "NAMED BY A SPELLING TYPO",
        "yellow"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "larry",
          "x": -0.8,
          "turn": 0.65,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.15
          }
        },
        {
          "id": "sean",
          "x": 0.84,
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
      "world": "vintage_computer",
      "bgHex": 1976635,
      "sign": [
        "ORIGINAL NAME: 1996",
        "\"BACKRUB\" SEARCH!",
        "red"
      ],
      "actors": [
        {
          "id": "larry",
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
      "bgHex": 1323814,
      "board": {
        "style": "chalk",
        "header": "MATH INSPIRATION",
        "line1": "GOOGOL = 10^100",
        "line2": "1 + 100 ZEROS!",
        "footer": "MASSIVE WEB DATA!"
      },
      "actors": [
        {
          "id": "larry",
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
      "world": "lab_chalkboard",
      "bgHex": 269073,
      "board": {
        "style": "terminal",
        "header": "DOMAIN CHECK TYPO!",
        "line1": "MEANT: GOOGOL.COM",
        "line2": "TYPED: GOOGLE.COM",
        "footer": "STATUS: AVAILABLE!",
        "circle": true
      },
      "actors": [
        {
          "id": "sean",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "wide_shock",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "point",
            "pointAngle": -0.35
          }
        },
        {
          "id": "larry",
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
      "world": "mission_control",
      "action": "button_slam",
      "bgHex": 988970,
      "sign": [
        "SEPT 15, 1997",
        "REGISTERED INSTANTLY!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "larry",
          "x": -0.4,
          "behindDesk": true,
          "turn": 0.72,
          "emotion": "happy_closed",
          "slamButton": true,
          "pose": {
            "leftArm": "hips",
            "rightArm": "slam_button"
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 988970,
      "sign": [
        "$100,000 FIRST CHECK",
        "MADE OUT TO \"GOOGLE\"",
        "gold"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "larry",
          "x": -0.8,
          "turn": 0.65,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "cash_bag",
            "heldHand": "right"
          }
        },
        {
          "id": "sean",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 1976635,
      "sign": [
        "8.5 BILLION SEARCHES/DAY",
        "OFFICIAL ENGLISH VERB!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "larry",
          "x": 0,
          "turn": 0.15,
          "emotion": "proud",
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
        "GOOGOL -> GOOGLE",
        "$2 TRILLION TYPO",
        "yellow"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
