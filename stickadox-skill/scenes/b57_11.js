import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "stud": {
      "shirtColor": "#1D4ED8",
      "shirtShade": "#1E3A8A",
      "hasBelt": true,
      "hasButtons": false,
      "hatStyle": "beanie",
      "hatColor": "#DC2626",
      "hairColor": "#292524",
      "badgeText": "NO"
    },
    "guard": {
      "shirtColor": "#334155",
      "shirtShade": "#1E293B",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "guard_cap",
      "hatColor": "#1E293B",
      "mustache": true,
      "hairColor": "#292524"
    }
  },
  "shots": [
    {
      "world": "oslo_street",
      "action": "paperclip_spin",
      "bgHex": 988970,
      "sign": [
        "OSLO · 1940",
        "SECRET PAPERCLIP CODE",
        "gold"
      ],
      "fx": "gold"
    },
    {
      "world": "oslo_street",
      "bgHex": 1976635,
      "sign": [
        "ALL FLAGS BANNED!",
        "ZERO SYMBOLS ALLOWED",
        "red"
      ],
      "fx": "rain",
      "actors": [
        {
          "id": "guard",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "angry",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.1
          }
        },
        {
          "id": "stud",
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
      "world": "lab_chalkboard",
      "bgHex": 2498841,
      "board": {
        "style": "chalk",
        "header": "OSLO STUDENTS",
        "line1": "TINY PAPERCLIP =",
        "line2": "\"STICK TOGETHER\"",
        "footer": "100% LEGAL STATIONERY!"
      },
      "actors": [
        {
          "id": "stud",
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
      "world": "oslo_street",
      "action": "paperclip_spin",
      "bgHex": 1254978,
      "sign": [
        "\"WE STICK TOGETHER\"",
        "SILENT UNITY SYMBOL",
        "blue"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "stud",
          "x": 0,
          "turn": 0.1,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        }
      ]
    },
    {
      "world": "oslo_street",
      "bgHex": 1451576,
      "sign": [
        "THOUSANDS WORE IT",
        "RIGHT PAST GUARDS!",
        "green"
      ],
      "actors": [
        {
          "id": "stud",
          "x": -0.78,
          "moveX": 0.55,
          "walk": true,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "wave_off"
          }
        },
        {
          "id": "guard",
          "x": 0.86,
          "turn": -0.7,
          "emotion": "skeptical",
          "sweat": true,
          "pose": {
            "leftArm": "hips",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "parliament_hall",
      "bgHex": 2362128,
      "sign": [
        "NEW LAW PASSED:",
        "PAPERCLIPS ILLEGAL!",
        "red"
      ],
      "actors": [
        {
          "id": "guard",
          "x": 0,
          "behindDesk": true,
          "turn": 0.1,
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
      "world": "oslo_street",
      "action": "paperclip_spin",
      "bgHex": 1451066,
      "sign": [
        "GIANT OSLO STATUE",
        "BUILT TO HONOR UNITY",
        "gold"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "stud",
          "x": -0.65,
          "turn": 0.45,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.4
          }
        }
      ]
    },
    {
      "world": "oslo_street",
      "action": "paperclip_spin",
      "bgHex": 988970,
      "sign": [
        "ONE TINY PAPERCLIP",
        "OUTSMARTED AN ARMY",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
