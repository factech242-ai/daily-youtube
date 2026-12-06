import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "roy": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#0284C7",
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "CHM"
    },
    "astro": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "collarRing": true,
      "nasaPatch": true,
      "hasBelt": true,
      "hasButtons": false,
      "hairStyle": "tuft",
      "hairColor": "#451A03"
    }
  },
  "shots": [
    {
      "world": "kitchen_diner",
      "bgHex": 1976635,
      "sign": [
        "DUPONT LAB · 1938",
        "BROKEN TANK -> TEFLON!",
        "yellow"
      ],
      "actors": [
        {
          "id": "roy",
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
      "bgHex": 988970,
      "sign": [
        "GOAL: FRIDGE COOLANT",
        "CHILLED GAS CYLINDER",
        "blue"
      ],
      "actors": [
        {
          "id": "roy",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
          "emotion": "deadpan",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "clipboard",
            "heldHand": "right"
          }
        }
      ]
    },
    {
      "world": "chemistry_lab",
      "bgHex": 2362128,
      "sign": [
        "ZERO GAS CAME OUT!",
        "YET TANK STILL HEAVY?!",
        "red"
      ],
      "actors": [
        {
          "id": "roy",
          "x": 0,
          "behindDesk": true,
          "turn": -0.25,
          "emotion": "skeptical",
          "sweat": true,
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
      "world": "warehouse",
      "bgHex": 1976635,
      "shake": 0.04,
      "sign": [
        "SAWED IT IN HALF!",
        "WHITE WAXY POWDER!",
        "yellow"
      ],
      "fx": "sparks",
      "actors": [
        {
          "id": "roy",
          "x": 0.82,
          "turn": -0.6,
          "emotion": "wide_shock",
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
      "bgHex": 1323814,
      "board": {
        "style": "chalk",
        "header": "PTFE / TEFLON",
        "line1": "ACID & HEAT PROOF!",
        "line2": "SLIPPERIEST SOLID!",
        "footer": "NOTHING STICKS TO IT!",
        "circle": true
      },
      "actors": [
        {
          "id": "roy",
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
      "world": "chemistry_lab",
      "bgHex": 401433,
      "sign": [
        "INDESTRUCTIBLE SHIELD",
        "ZERO FRICTION!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "roy",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
          "emotion": "proud",
          "pose": {
            "leftArm": "salute",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "mars_space",
      "bgHex": 461332,
      "sign": [
        "NASA SPACESUITS",
        "& EVERY NON-STICK PAN!",
        "gold"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "astro",
          "x": 0,
          "y": 0.45,
          "turn": 0.15,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "zeroG_float",
            "rightArm": "salute",
            "zeroG": true
          }
        }
      ]
    },
    {
      "world": "kitchen_diner",
      "bgHex": 1976635,
      "sign": [
        "NEVER TOSS A \"FAIL\"",
        "TEFLON · 1938",
        "yellow"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
