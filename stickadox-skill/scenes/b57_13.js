import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "coder": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#0F172A",
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "CODE"
    },
    "rso": {
      "shirtColor": "#FEF3C7",
      "shirtShade": "#D6C7A3",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#DC2626",
      "headset": true,
      "mustache": true,
      "hairStyle": "parted",
      "hairColor": "#451A03",
      "badgeText": "RSO"
    }
  },
  "shots": [
    {
      "world": "launchpad",
      "action": "rocket_veer",
      "bgHex": 805486,
      "shake": 0.05,
      "sign": [
        "MARINER 1 · 1962",
        "$18M MISSING HYPHEN!",
        "red"
      ],
      "fx": "fire"
    },
    {
      "world": "launchpad",
      "action": "rocket_launch",
      "bgHex": 165063,
      "sign": [
        "CAPE CANAVERAL",
        "DESTINATION: VENUS",
        "blue"
      ],
      "fx": "godrays"
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 2498841,
      "board": {
        "style": "chalk",
        "header": "GUIDANCE EQUATION",
        "line1": "EXPECTED:  R-BAR",
        "line2": "TYPED:     R",
        "footer": "PUNCH CARD TRANSCRIPT"
      },
      "actors": [
        {
          "id": "coder",
          "x": 0,
          "turn": 0.15,
          "emotion": "deadpan",
          "pose": {
            "leftArm": "type_desk",
            "rightArm": "type_desk"
          }
        }
      ]
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 2495508,
      "board": {
        "style": "chalk",
        "header": "ONE MISSING BAR!",
        "line1": "NO SMOOTHING FILTER",
        "line2": "MISSING  \" - \"",
        "footer": "BUG LOADED ON ROCKET!",
        "circle": true
      },
      "actors": [
        {
          "id": "coder",
          "x": -0.78,
          "turn": 0.65,
          "emotion": "wide_shock",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "point",
            "pointAngle": -0.35
          }
        }
      ]
    },
    {
      "world": "launchpad",
      "action": "rocket_veer",
      "bgHex": 1976635,
      "shake": 0.06,
      "sign": [
        "T+290 SECONDS",
        "GUIDANCE PANIC!",
        "red"
      ],
      "fx": "sparks"
    },
    {
      "world": "launchpad",
      "action": "rocket_veer",
      "bgHex": 2034190,
      "shake": 0.07,
      "sign": [
        "VEERING OFF COURSE!",
        "HEADED FOR SHIPS!",
        "red"
      ],
      "fx": "fire"
    },
    {
      "world": "mission_control",
      "action": "button_slam",
      "bgHex": 2166034,
      "shake": 0.06,
      "sign": [
        "RANGE SAFETY",
        "SELF-DESTRUCT!",
        "red"
      ],
      "fx": "alarm",
      "actors": [
        {
          "id": "rso",
          "x": -0.32,
          "behindDesk": true,
          "turn": 0.72,
          "emotion": "wide_shock",
          "emotionLate": "angry",
          "sweat": true,
          "slamButton": true,
          "pose": {
            "leftArm": "hips",
            "rightArm": "slam_button"
          }
        }
      ]
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 1973016,
      "board": {
        "style": "chalk",
        "header": "MOST EXPENSIVE TYPO",
        "line1": "1 MISSING HYPHEN",
        "line2": "$18,000,000 GONE",
        "footer": "MARINER 2 SUCCEEDED!",
        "circle": true
      },
      "actors": [
        {
          "id": "coder",
          "x": 0,
          "turn": 0,
          "emotion": "wince",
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
