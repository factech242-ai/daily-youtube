import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "noah": {
      "shirtColor": "#1E3A8A",
      "shirtShade": "#172554",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#FACC15",
      "mustache": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "CEO"
    },
    "teach": {
      "shirtColor": "#16A34A",
      "shirtShade": "#15803D",
      "hasBelt": true,
      "hasButtons": false,
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#451A03",
      "badgeText": "EDU"
    }
  },
  "shots": [
    {
      "world": "chemistry_lab",
      "bgHex": 988970,
      "sign": [
        "CINCINNATI · 1933",
        "PLAY-DOH = WALL CLEANER!",
        "yellow"
      ],
      "actors": [
        {
          "id": "noah",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
          "emotion": "smug",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.1
          }
        }
      ]
    },
    {
      "world": "oslo_street",
      "bgHex": 1976635,
      "sign": [
        "COAL-BURNING HOMES",
        "SOOT STAINED WALLS!",
        "red"
      ],
      "fx": "rain"
    },
    {
      "world": "chemistry_lab",
      "action": "sticky_note",
      "bgHex": 1976635,
      "sign": [
        "SQUISHY WHITE PUTTY",
        "ROLLED SOOT RIGHT OFF!",
        "blue"
      ],
      "actors": [
        {
          "id": "noah",
          "x": -0.8,
          "behindDesk": true,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 2362128,
      "sign": [
        "1950s GAS HEAT ARRIVED",
        "SALES CRASHED TO ZERO!",
        "red"
      ],
      "actors": [
        {
          "id": "noah",
          "x": 0,
          "turn": 0.15,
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
      "world": "small_town",
      "bgHex": 165063,
      "sign": [
        "PRESCHOOL TEACHER IDEA:",
        "GIVE IT TO KIDS!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "teach",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.15
          }
        },
        {
          "id": "noah",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "hips",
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
        "header": "1956 REBRAND!",
        "line1": "CUT DETERGENT +",
        "line2": "ADD BRIGHT COLORS!",
        "footer": "PLAY-DOH IS BORN!",
        "circle": true
      },
      "actors": [
        {
          "id": "teach",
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
      "world": "warehouse",
      "action": "crate_roll",
      "bgHex": 988970,
      "sign": [
        "3 BILLION CANS SOLD!",
        "HALL OF FAME TOY",
        "green"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "noah",
          "x": 0.84,
          "turn": -0.6,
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
      "action": "sticky_note",
      "bgHex": 988970,
      "sign": [
        "WALLPAPER CLEANER",
        "WORLDS #1 KIDS TOY",
        "yellow"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
