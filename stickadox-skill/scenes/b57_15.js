import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "jack": {
      "shirtColor": "#1E3A5F",
      "shirtShade": "#0F172A",
      "hasBelt": true,
      "hasButtons": true,
      "headset": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "RMS"
    },
    "evans": {
      "shirtColor": "#334155",
      "shirtShade": "#1E293B",
      "hasBelt": true,
      "hasButtons": true,
      "headset": true,
      "hatStyle": "guard_cap",
      "hatColor": "#1E293B",
      "hairColor": "#451A03",
      "badgeText": "CAL"
    }
  },
  "shots": [
    {
      "world": "ocean_ship",
      "action": "iceberg_hit",
      "bgHex": 132631,
      "sign": [
        "ATLANTIC · APRIL 1912",
        "10 MINUTES TO IMPACT",
        "red"
      ]
    },
    {
      "world": "ocean_ship",
      "action": "ship_sail",
      "bgHex": 661032,
      "sign": [
        "SS CALIFORNIAN",
        "STOPPED IN PACK ICE",
        "blue"
      ]
    },
    {
      "world": "mission_control",
      "bgHex": 988970,
      "sign": [
        "URGENT ICE WARNING",
        "SENT TO TITANIC!",
        "yellow"
      ],
      "actors": [
        {
          "id": "evans",
          "x": -0.35,
          "behindDesk": true,
          "turn": 0.65,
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
      "world": "lab_chalkboard",
      "bgHex": 1840148,
      "board": {
        "style": "terminal",
        "header": "TITANIC RADIO REPLY",
        "line1": "\"SHUT UP! SHUT UP!\"",
        "line2": "\"I AM BUSY!\"",
        "footer": "11:00 PM · ICE WARNING IGNORED",
        "circle": true
      },
      "actors": [
        {
          "id": "jack",
          "x": -0.82,
          "turn": 0.68,
          "emotion": "angry",
          "sweat": true,
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        },
        {
          "id": "evans",
          "x": 0.84,
          "turn": -0.68,
          "emotion": "wince",
          "pose": {
            "leftArm": "crossed",
            "rightArm": "crossed"
          }
        }
      ]
    },
    {
      "world": "mission_control",
      "bgHex": 725280,
      "sign": [
        "11:30 PM · RADIO OFF",
        "EVANS WENT TO SLEEP",
        "gold"
      ],
      "actors": [
        {
          "id": "evans",
          "x": -0.35,
          "behindDesk": true,
          "turn": -0.35,
          "emotion": "deadpan",
          "pose": {
            "leftArm": "clasp",
            "rightArm": "clasp"
          }
        }
      ]
    },
    {
      "world": "ocean_ship",
      "action": "ship_tilt",
      "bgHex": 593178,
      "shake": 0.05,
      "sign": [
        "11:40 PM · IMPACT!",
        "DESPERATE SOS CALLS",
        "red"
      ],
      "fx": "alarm",
      "actors": [
        {
          "id": "jack",
          "x": -0.82,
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
      "world": "ocean_ship",
      "action": "ship_tilt",
      "bgHex": 132631,
      "sign": [
        "SILENT RESCUE SHIP",
        "ONLY 19 MILES AWAY",
        "blue"
      ],
      "fx": "rain"
    },
    {
      "world": "mission_control",
      "bgHex": 988970,
      "sign": [
        "NEW MARITIME LAW:",
        "24/7 RADIO WATCH!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "evans",
          "x": -0.35,
          "behindDesk": true,
          "turn": 0.45,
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
