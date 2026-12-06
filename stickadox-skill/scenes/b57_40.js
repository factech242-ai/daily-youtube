import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "sailor": {
      "shirtColor": "#1E3A5F",
      "shirtShade": "#0F172A",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "guard_cap",
      "hatColor": "#F8FAFC",
      "mustache": true,
      "hairColor": "#292524",
      "badgeText": "RN"
    },
    "capt": {
      "shirtColor": "#334155",
      "shirtShade": "#1E293B",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "guard_cap",
      "hatColor": "#1E293B",
      "hairColor": "#451A03",
      "badgeText": "CAPT"
    }
  },
  "shots": [
    {
      "world": "ocean_ship",
      "action": "ship_tilt",
      "bgHex": 132631,
      "sign": [
        "ATLANTIC · 1941",
        "SURVIVED 3 WARSHIPS!",
        "yellow"
      ]
    },
    {
      "world": "ocean_ship",
      "action": "ship_tilt",
      "bgHex": 1705992,
      "shake": 0.05,
      "sign": [
        "SHIP #1: BISMARCK",
        "SUNK IN MAY 1941!",
        "red"
      ],
      "fx": "fire"
    },
    {
      "world": "ocean_ship",
      "action": "ship_sail",
      "bgHex": 805486,
      "sign": [
        "RESCUED FROM PLANK!",
        "CALM & UNHARMED",
        "blue"
      ],
      "actors": [
        {
          "id": "sailor",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.1
          }
        }
      ]
    },
    {
      "world": "ocean_ship",
      "action": "ship_tilt",
      "bgHex": 2362128,
      "shake": 0.05,
      "sign": [
        "SHIP #2: HMS COSSACK",
        "TORPEDOED — SURVIVED!",
        "red"
      ],
      "fx": "alarm",
      "actors": [
        {
          "id": "sailor",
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
      "action": "ship_sail",
      "bgHex": 988970,
      "sign": [
        "\"UNSINKABLE SAM\"",
        "SHIP #3: ARK ROYAL",
        "gold"
      ],
      "actors": [
        {
          "id": "capt",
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
      "world": "ocean_ship",
      "action": "ship_tilt",
      "bgHex": 2034186,
      "shake": 0.06,
      "sign": [
        "3 WEEKS LATER: SUNK!",
        "ANGRY ON DRIFTWOOD!",
        "red"
      ],
      "fx": "spray",
      "actors": [
        {
          "id": "capt",
          "x": 0,
          "turn": 0.15,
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
      "world": "small_town",
      "bgHex": 165063,
      "sign": [
        "RETIRED TO BELFAST!",
        "NO MORE SHIPS ALLOWED",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "sailor",
          "x": -0.8,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "wave_off"
          }
        },
        {
          "id": "capt",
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
      "world": "ocean_ship",
      "action": "ship_sail",
      "bgHex": 792876,
      "sign": [
        "UNSINKABLE SAM",
        "3 SHIPS · 9 LIVES!",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
