import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "harry": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#DC2626",
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "KDK"
    },
    "asst": {
      "shirtColor": "#2563EB",
      "shirtShade": "#1D4ED8",
      "hasBelt": true,
      "hasButtons": false,
      "hairStyle": "tuft",
      "hairColor": "#451A03",
      "badgeText": "LAB"
    }
  },
  "shots": [
    {
      "world": "chemistry_lab",
      "bgHex": 988970,
      "sign": [
        "KODAK LAB · 1942",
        "INVENTED BY MISTAKE TWICE!",
        "yellow"
      ],
      "actors": [
        {
          "id": "harry",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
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
      "world": "chemistry_lab",
      "bgHex": 1976635,
      "sign": [
        "GOAL: CLEAR LENSES",
        "INSTEAD: ULTRA STICKY!",
        "blue"
      ],
      "actors": [
        {
          "id": "harry",
          "x": 0,
          "behindDesk": true,
          "turn": -0.2,
          "emotion": "angry",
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
      "bgHex": 2362128,
      "board": {
        "style": "chalk",
        "header": "1942 VERDICT:",
        "line1": "RUINS EVERYTHING!",
        "line2": "TOO STICKY -> TRASH!",
        "footer": "SHELVED FOR 9 YEARS!",
        "circle": true
      },
      "actors": [
        {
          "id": "harry",
          "x": 0,
          "turn": 0.15,
          "emotion": "wince",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "chemistry_lab",
      "bgHex": 1976635,
      "sign": [
        "1951 · ACCIDENT #2!",
        "GLUED $1,000 PRISMS!",
        "red"
      ],
      "fx": "alarm",
      "actors": [
        {
          "id": "asst",
          "x": -0.82,
          "behindDesk": true,
          "turn": 0.65,
          "emotion": "teeth_panic",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "head_clutch"
          }
        },
        {
          "id": "harry",
          "x": 0.84,
          "behindDesk": true,
          "turn": -0.65,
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
      "world": "chemistry_lab",
      "bgHex": 401433,
      "sign": [
        "LIGHTBULB MOMENT!",
        "INSTANT SUPER GLUE!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "harry",
          "x": -0.8,
          "behindDesk": true,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "salute",
            "rightArm": "hips"
          }
        },
        {
          "id": "asst",
          "x": 0.84,
          "behindDesk": true,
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
      "world": "warehouse",
      "bgHex": 988970,
      "sign": [
        "1959 LIVE TV STUNT:",
        "1 DROP LIFTED A CAR!",
        "gold"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "harry",
          "x": 0.84,
          "turn": -0.6,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 988970,
      "sign": [
        "GLOBAL HOUSEHOLD ICON",
        "& MEDICAL SKIN GLUE!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "harry",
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
      "world": "chemistry_lab",
      "bgHex": 988970,
      "sign": [
        "TRASHED TWICE...",
        "NOW IN EVERY DRAWER!",
        "yellow"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
