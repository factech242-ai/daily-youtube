import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "vas": {
      "shirtColor": "#1E3A5F",
      "shirtShade": "#0F172A",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "guard_cap",
      "hatColor": "#F8FAFC",
      "hairColor": "#292524",
      "badgeText": "ARK"
    },
    "capt": {
      "shirtColor": "#334155",
      "shirtShade": "#1E293B",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "guard_cap",
      "hatColor": "#1E293B",
      "mustache": true,
      "hairColor": "#1C1917",
      "badgeText": "CPT"
    }
  },
  "shots": [
    {
      "world": "ocean_ship",
      "bgHex": 132631,
      "sign": [
        "CUBA · OCT 27, 1962",
        "1 VOTE STOPPED WWIII!",
        "red"
      ]
    },
    {
      "world": "ocean_ship",
      "action": "ship_sail",
      "bgHex": 792876,
      "sign": [
        "SOVIET SUB B-59",
        "ARMED WITH NUCLEAR TORPEDO",
        "yellow"
      ]
    },
    {
      "world": "mission_control",
      "bgHex": 2362128,
      "shake": 0.06,
      "sign": [
        "DEPTH CHARGES BOOMING!",
        "NO RADIO WITH MOSCOW",
        "red"
      ],
      "fx": "alarm",
      "actors": [
        {
          "id": "capt",
          "x": -0.4,
          "behindDesk": true,
          "turn": 0.65,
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
      "world": "mission_control",
      "bgHex": 3870482,
      "shake": 0.05,
      "sign": [
        "120°F SUB CABIN!",
        "\"FIRE THE NUCLEAR TORPEDO!\"",
        "red"
      ],
      "fx": "alarm",
      "actors": [
        {
          "id": "capt",
          "x": -0.78,
          "behindDesk": true,
          "turn": 0.68,
          "emotion": "angry",
          "sweat": true,
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.05
          }
        },
        {
          "id": "vas",
          "x": 0.8,
          "behindDesk": true,
          "turn": -0.68,
          "emotion": "deadpan",
          "sweat": true,
          "pose": {
            "leftArm": "crossed",
            "rightArm": "crossed"
          }
        }
      ]
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 1968912,
      "board": {
        "style": "terminal",
        "header": "LAUNCH AUTHORIZATION",
        "line1": "CAPT: YES · POL: YES",
        "line2": "ARKHIPOV: NO!!",
        "footer": "UNANIMOUS 3/3 REQUIRED!",
        "circle": true
      },
      "actors": [
        {
          "id": "vas",
          "x": 0,
          "turn": 0.15,
          "emotion": "proud",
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
        "STAYED ICE-CALM",
        "REFUSED TO LAUNCH!",
        "green"
      ],
      "actors": [
        {
          "id": "vas",
          "x": -0.78,
          "behindDesk": true,
          "turn": 0.65,
          "emotion": "proud",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        },
        {
          "id": "capt",
          "x": 0.8,
          "behindDesk": true,
          "turn": -0.65,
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
      "world": "ocean_ship",
      "action": "ship_sail",
      "bgHex": 165063,
      "sign": [
        "SURFACED PEACEFULLY!",
        "WORLD SAVED IN SILENCE",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "vas",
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
      "world": "parliament_hall",
      "bgHex": 988970,
      "sign": [
        "VASILI ARKHIPOV",
        "THE MAN WHO SAVED EARTH",
        "gold"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "vas",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        }
      ]
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
