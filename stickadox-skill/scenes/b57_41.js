import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "gary": {
      "shirtColor": "#EA580C",
      "shirtShade": "#9A3412",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#FACC15",
      "mustache": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "CEO"
    },
    "buyer": {
      "shirtColor": "#2563EB",
      "shirtShade": "#1D4ED8",
      "hasBelt": true,
      "hasButtons": false,
      "hairStyle": "tuft",
      "hairColor": "#451A03"
    }
  },
  "shots": [
    {
      "world": "marble_hq",
      "bgHex": 988970,
      "sign": [
        "CALIFORNIA · 1975",
        "MILLIONAIRE FROM ROCKS!",
        "yellow"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "gary",
          "x": 0,
          "turn": 0.15,
          "emotion": "smug",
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
      "world": "kitchen_diner",
      "bgHex": 2495499,
      "sign": [
        "BAR JOKE WITH FRIENDS",
        "\"PETS ARE TOO MESSY!\"",
        "blue"
      ],
      "actors": [
        {
          "id": "gary",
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
          "id": "buyer",
          "x": 0.84,
          "behindDesk": true,
          "turn": -0.65,
          "emotion": "wince",
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "small_town",
      "bgHex": 165063,
      "sign": [
        "1 PENNY BEACH STONES",
        "NEVER EATS OR BARKS!",
        "green"
      ],
      "actors": [
        {
          "id": "gary",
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
      "world": "warehouse",
      "action": "crate_roll",
      "bgHex": 1976635,
      "sign": [
        "GENIUS PACKAGING:",
        "AIR HOLES + STRAW BOX!",
        "yellow"
      ],
      "actors": [
        {
          "id": "gary",
          "x": 0.84,
          "turn": -0.6,
          "emotion": "proud",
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
      "world": "lab_chalkboard",
      "bgHex": 2498841,
      "board": {
        "style": "paper",
        "header": "PET ROCK MANUAL",
        "line1": "EASY: \"SIT!\" & \"STAY!\"",
        "line2": "HARD: \"PLAY DEAD!\"",
        "footer": "32-PAGE COMEDY BOOK!",
        "circle": true
      },
      "actors": [
        {
          "id": "gary",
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
        "CHRISTMAS 1975 CRAZE",
        "SOLD OUT EVERYWHERE!",
        "gold"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "buyer",
          "x": -0.8,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "cash_bag",
            "heldHand": "right"
          }
        },
        {
          "id": "gary",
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
      "world": "marble_hq",
      "bgHex": 988970,
      "sign": [
        "1.5 MILLION SOLD!",
        "$4 EACH -> $6 MILLION!",
        "green"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "gary",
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
      "world": "warehouse",
      "bgHex": 1976635,
      "sign": [
        "1¢ STONE -> MILLIONS",
        "MARKETING MASTERCLASS",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
