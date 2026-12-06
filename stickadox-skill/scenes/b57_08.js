import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "nasa": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#1D4ED8",
      "headset": true,
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "NASA"
    },
    "lock": {
      "shirtColor": "#2563EB",
      "shirtShade": "#1D4ED8",
      "hasBelt": true,
      "hasButtons": false,
      "hairStyle": "tuft",
      "hairColor": "#451A03",
      "badgeText": "DEV"
    }
  },
  "shots": [
    {
      "world": "mars_space",
      "action": "orbiter_burn",
      "bgHex": 591890,
      "accentHex": 16347926,
      "sign": [
        "MARS ORBITER · 1999",
        "$125 MILLION LOST",
        "red"
      ],
      "fx": "fire"
    },
    {
      "world": "mars_space",
      "bgHex": 461332,
      "accentHex": 15357964,
      "sign": [
        "9 MONTHS TO MARS",
        "APPROACHING ORBIT",
        "gold"
      ]
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 2498841,
      "board": {
        "style": "chalk",
        "header": "THRUSTER MATH",
        "line1": "TEAM A: POUNDS",
        "line2": "TEAM B: NEWTONS",
        "footer": "DIFFERENT UNITS!"
      },
      "actors": [
        {
          "id": "lock",
          "x": -0.82,
          "turn": 0.62,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "clipboard",
            "heldHand": "right"
          }
        },
        {
          "id": "nasa",
          "x": 0.84,
          "turn": -0.62,
          "emotion": "smug",
          "pose": {
            "leftArm": "point",
            "rightArm": "hips",
            "pointAngle": -0.18
          }
        }
      ]
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 2495508,
      "board": {
        "style": "chalk",
        "header": "CONVERSION ERROR!",
        "line1": "1 LB = 4.45 N",
        "line2": "4.45x TOO LOW!",
        "footer": "NEVER CONVERTED!",
        "circle": true
      },
      "actors": [
        {
          "id": "lock",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "skeptical",
          "emotionLate": "wide_shock",
          "sweatLate": true,
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.35
          }
        },
        {
          "id": "nasa",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "wide_shock",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "head_clutch"
          }
        }
      ]
    },
    {
      "world": "mars_space",
      "action": "orbiter_burn",
      "bgHex": 1705992,
      "accentHex": 15680580,
      "shake": 0.05,
      "sign": [
        "TOO LOW: 57 KM!",
        "ATMOSPHERE BURNUP",
        "red"
      ],
      "fx": "fire"
    },
    {
      "world": "mission_control",
      "action": "button_slam",
      "bgHex": 1968912,
      "accentHex": 15680580,
      "shake": 0.04,
      "sign": [
        "SIGNAL LOST!",
        "MARS ORBITER GONE",
        "red"
      ],
      "fx": "alarm",
      "actors": [
        {
          "id": "nasa",
          "x": -0.08,
          "behindDesk": true,
          "turn": 0.72,
          "emotion": "teeth_panic",
          "sweat": true,
          "slamButton": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "slam_button"
          }
        },
        {
          "id": "lock",
          "x": -1.12,
          "behindDesk": true,
          "turn": 0.55,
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
      "world": "parliament_hall",
      "bgHex": 1839627,
      "sign": [
        "NASA INQUIRY",
        "UNIT CHECK SKIPPED",
        "yellow"
      ],
      "actors": [
        {
          "id": "nasa",
          "x": -0.8,
          "behindDesk": true,
          "turn": 0.68,
          "emotion": "angry",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.05
          }
        },
        {
          "id": "lock",
          "x": 0.84,
          "behindDesk": true,
          "turn": -0.68,
          "emotion": "wince",
          "sweat": true,
          "pose": {
            "leftArm": "clasp",
            "rightArm": "clasp"
          }
        }
      ]
    },
    {
      "world": "mars_space",
      "action": "orbiter_burn",
      "bgHex": 591890,
      "sign": [
        "$125M UNIT MIXUP",
        "METRIC VS IMPERIAL",
        "gold"
      ],
      "fx": "fire"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
