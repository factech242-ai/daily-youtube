import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "erik": {
      "shirtColor": "#B91C1C",
      "shirtShade": "#7F1D1D",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "army_helmet",
      "hatColor": "#94A3B8",
      "mustache": true,
      "hairColor": "#C2410C",
      "badgeText": "VIK"
    },
    "set": {
      "shirtColor": "#1E3A5F",
      "shirtShade": "#0F172A",
      "hasBelt": true,
      "hasButtons": false,
      "hatStyle": "beanie",
      "hatColor": "#FACC15",
      "hairColor": "#451A03"
    }
  },
  "shots": [
    {
      "world": "arctic_ice",
      "bgHex": 988970,
      "sign": [
        "VIKING SCAM · 982 AD",
        "GREENLAND = 80% ICE!",
        "blue"
      ],
      "actors": [
        {
          "id": "erik",
          "x": 0,
          "turn": 0.15,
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
      "world": "small_town",
      "bgHex": 165063,
      "sign": [
        "LUSH GREEN ICELAND",
        "ERIK THE RED EXILED!",
        "green"
      ],
      "actors": [
        {
          "id": "erik",
          "x": -0.78,
          "moveX": 1.25,
          "walk": true,
          "turn": 0.75,
          "emotion": "angry",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "rest"
          }
        }
      ]
    },
    {
      "world": "ocean_ship",
      "action": "iceberg_hit",
      "bgHex": 132631,
      "sign": [
        "SAILED WEST IN FOG",
        "2-MILE ICE SHEET!",
        "blue"
      ]
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 1323814,
      "board": {
        "style": "chalk",
        "header": "ERIK’S MARKETING PITCH",
        "line1": "FROZEN WASTELAND?",
        "line2": "CALL IT \"GREENLAND\"!",
        "footer": "WORLD’S 1ST CLICKBAIT!",
        "circle": true
      },
      "actors": [
        {
          "id": "erik",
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
      "world": "small_town",
      "bgHex": 223649,
      "sign": [
        "PITCHED TO SETTLERS:",
        "\"PRETTY NAME = SALES!\"",
        "gold"
      ],
      "actors": [
        {
          "id": "erik",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "smug",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "compass_map",
            "heldHand": "right"
          }
        },
        {
          "id": "set",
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
      "world": "arctic_ice",
      "bgHex": 805486,
      "sign": [
        "25 VIKING SHIPS ARRIVED",
        "\"WAIT... IT’S ALL ICE?!\"",
        "red"
      ],
      "fx": "rain",
      "actors": [
        {
          "id": "set",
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
          "id": "erik",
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
      "world": "small_town",
      "bgHex": 165063,
      "sign": [
        "MEANWHILE ICELAND:",
        "GREEN MEADOWS & HOT SPRINGS",
        "green"
      ],
      "fx": "godrays"
    },
    {
      "world": "arctic_ice",
      "bgHex": 988970,
      "sign": [
        "1,000-YEAR PRANK",
        "STILL ON EVERY MAP!",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
