import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "percy": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#1D4ED8",
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "ENG"
    },
    "pal": {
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
        "RAYTHEON LAB · 1945",
        "CANDY BAR -> MICROWAVE!",
        "yellow"
      ],
      "fx": "sparks",
      "actors": [
        {
          "id": "percy",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "hips",
            "rightArm": "bite_prop",
            "heldProp": "sandwich",
            "heldHand": "right"
          }
        }
      ]
    },
    {
      "world": "vintage_computer",
      "bgHex": 1976635,
      "sign": [
        "MILITARY RADAR TUBE",
        "HIGH-POWER MAGNETRON",
        "blue"
      ],
      "fx": "sparks",
      "actors": [
        {
          "id": "percy",
          "x": -0.78,
          "turn": 0.65,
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
      "bgHex": 1976635,
      "sign": [
        "POCKET GETTING HOT!",
        "CANDY BAR MELTED!",
        "yellow"
      ],
      "actors": [
        {
          "id": "percy",
          "x": 0,
          "behindDesk": true,
          "turn": -0.25,
          "emotion": "skeptical",
          "sweat": true,
          "pose": {
            "leftArm": "sneak_pocket",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 2498841,
      "board": {
        "style": "chalk",
        "header": "RADAR DISCOVERY!",
        "line1": "NO FLAME · NO STOVE",
        "line2": "WAVES HEAT WATER!",
        "footer": "INSTANT HEAT INSIDE!",
        "circle": true
      },
      "actors": [
        {
          "id": "percy",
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
      "bgHex": 1840168,
      "shake": 0.04,
      "sign": [
        "TEST 1: POPCORN!",
        "POPPED EVERYWHERE!",
        "gold"
      ],
      "fx": "sparks",
      "actors": [
        {
          "id": "percy",
          "x": -0.82,
          "behindDesk": true,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        },
        {
          "id": "pal",
          "x": 0.84,
          "behindDesk": true,
          "turn": -0.65,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "shield_blast",
            "rightArm": "shield_blast"
          }
        }
      ]
    },
    {
      "world": "chemistry_lab",
      "bgHex": 2822672,
      "shake": 0.06,
      "sign": [
        "TEST 2: WHOLE EGG",
        "BOOM IN HIS FACE!",
        "red"
      ],
      "fx": "fire",
      "actors": [
        {
          "id": "percy",
          "x": -0.82,
          "behindDesk": true,
          "turn": 0.65,
          "emotion": "smug",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.05
          }
        },
        {
          "id": "pal",
          "x": 0.84,
          "behindDesk": true,
          "turn": -0.65,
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
      "world": "kitchen_diner",
      "bgHex": 1976635,
      "sign": [
        "1947 RADARANGE",
        "750 POUNDS · $5,000!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "percy",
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
    },
    {
      "world": "kitchen_diner",
      "bgHex": 988970,
      "sign": [
        "ONE MELTED SNACK",
        "BUILT EVERY MICROWAVE",
        "yellow"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
