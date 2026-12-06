import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "pilot": {
      "shirtColor": "#1E3A5F",
      "shirtShade": "#0F172A",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "pilot_cap",
      "hatColor": "#1E3A5F",
      "headset": true,
      "hairColor": "#292524",
      "badgeText": "CAPT"
    },
    "crew": {
      "shirtColor": "#2563EB",
      "shirtShade": "#1D4ED8",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#DC2626",
      "hairStyle": "tuft",
      "hairColor": "#451A03",
      "badgeText": "CREW"
    },
    "mech": {
      "shirtColor": "#EA580C",
      "shirtShade": "#9A3412",
      "hasBelt": true,
      "hasButtons": false,
      "hatStyle": "hard_hat",
      "hatColor": "#FACC15",
      "hairColor": "#451A03",
      "badgeText": "FIX"
    }
  },
  "shots": [
    {
      "world": "mission_control",
      "bgHex": 1968912,
      "shake": 0.05,
      "sign": [
        "BA FLIGHT 5390 · 1990",
        "WINDOW BLEW AT 17,000 FT!",
        "red"
      ],
      "fx": "alarm",
      "actors": [
        {
          "id": "pilot",
          "x": -0.35,
          "behindDesk": true,
          "turn": 0.65,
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
      "world": "warehouse",
      "bgHex": 1976635,
      "sign": [
        "NIGHT MAINTENANCE",
        "EYEBALLED THE BOLTS!",
        "yellow"
      ],
      "actors": [
        {
          "id": "mech",
          "x": 0.82,
          "turn": -0.6,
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
      "world": "lab_chalkboard",
      "bgHex": 2362128,
      "board": {
        "style": "chalk",
        "header": "FATAL SCREW ERROR",
        "line1": "NEEDED: 8.6 MM BOLT",
        "line2": "USED: 8.0 MM (-0.6MM)",
        "footer": "BARELY GRIPPED THREADS!",
        "circle": true
      },
      "actors": [
        {
          "id": "mech",
          "x": 0,
          "turn": 0.15,
          "emotion": "wince",
          "sweat": true,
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
      "bgHex": 2362128,
      "shake": 0.06,
      "sign": [
        "17,300 FT EXPLOSION!",
        "PILOT SUCKED OUTSIDE!",
        "red"
      ],
      "fx": "rain",
      "actors": [
        {
          "id": "pilot",
          "x": -0.55,
          "behindDesk": true,
          "turn": 0.72,
          "emotion": "teeth_panic",
          "sweat": true,
          "pose": {
            "leftArm": "shield_blast",
            "rightArm": "shield_blast"
          }
        },
        {
          "id": "crew",
          "x": 0.65,
          "behindDesk": true,
          "turn": -0.72,
          "emotion": "wide_shock",
          "sweat": true,
          "pose": {
            "leftArm": "reach",
            "rightArm": "reach"
          }
        }
      ]
    },
    {
      "world": "arctic_ice",
      "bgHex": 805486,
      "shake": 0.05,
      "sign": [
        "400 MPH FREEZING WIND",
        "LEGS HOOKED IN COCKPIT!",
        "red"
      ],
      "fx": "rain",
      "actors": [
        {
          "id": "pilot",
          "x": 0,
          "turn": 0.25,
          "emotion": "wince",
          "sweat": true,
          "pose": {
            "leftArm": "shield_blast",
            "rightArm": "shield_blast"
          }
        }
      ]
    },
    {
      "world": "mission_control",
      "bgHex": 988970,
      "shake": 0.04,
      "sign": [
        "22 MINUTES HOLDING ON!",
        "CREW REFUSED TO LET GO",
        "gold"
      ],
      "actors": [
        {
          "id": "crew",
          "x": -0.35,
          "behindDesk": true,
          "turn": 0.65,
          "emotion": "angry",
          "sweat": true,
          "pose": {
            "leftArm": "reach",
            "rightArm": "reach"
          }
        }
      ]
    },
    {
      "world": "roadside",
      "bgHex": 165063,
      "sign": [
        "SAFE LANDING!",
        "CAPTAIN SURVIVED!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "pilot",
          "x": -0.8,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        },
        {
          "id": "crew",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "proud",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "roadside",
      "bgHex": 223649,
      "sign": [
        "0.6 MM BOLT ERROR",
        "SAVED BY HERO CREW",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
