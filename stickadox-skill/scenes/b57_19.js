import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "voter": {
      "shirtColor": "#2563EB",
      "shirtShade": "#1D4ED8",
      "hasBelt": true,
      "hasButtons": false,
      "hatStyle": "beanie",
      "hatColor": "#DC2626",
      "hairColor": "#451A03"
    },
    "rival": {
      "shirtColor": "#334155",
      "shirtShade": "#1E293B",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#FACC15",
      "mustache": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "POL"
    }
  },
  "shots": [
    {
      "world": "small_town",
      "action": "dog_mayor",
      "bgHex": 165063,
      "sign": [
        "CORMORANT, MN · 2014",
        "MAYOR DUKE: 4 TERMS!",
        "yellow"
      ],
      "fx": "godrays"
    },
    {
      "world": "small_town",
      "bgHex": 223649,
      "sign": [
        "$1 CHARITY ELECTION",
        "ANYONE CAN RUN!",
        "blue"
      ],
      "actors": [
        {
          "id": "voter",
          "x": -0.8,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "paper_slip",
            "heldHand": "right"
          }
        },
        {
          "id": "rival",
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
      "action": "dog_mayor",
      "bgHex": 165063,
      "sign": [
        "WRITE-IN CANDIDATE:",
        "DUKE THE PYRENEES!",
        "gold"
      ],
      "actors": [
        {
          "id": "voter",
          "x": -0.92,
          "turn": 0.68,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.1
          }
        }
      ]
    },
    {
      "world": "parliament_hall",
      "bgHex": 2495499,
      "sign": [
        "LANDSLIDE VICTORY!",
        "HUMAN RIVAL CRUSHED",
        "green"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "voter",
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
          "id": "rival",
          "x": 0.84,
          "behindDesk": true,
          "turn": -0.65,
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
      "action": "dog_mayor",
      "bgHex": 165063,
      "sign": [
        "5-HOUR SPA GROOM",
        "& RED BOW TIE!",
        "yellow"
      ],
      "fx": "gold"
    },
    {
      "world": "roadside",
      "bgHex": 165063,
      "sign": [
        "ANNUAL SALARY:",
        "100% PAID IN KIBBLE",
        "green"
      ],
      "actors": [
        {
          "id": "voter",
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
      "world": "small_town",
      "action": "dog_mayor",
      "bgHex": 223649,
      "sign": [
        "4 STRAIGHT TERMS!",
        "RETIRED UNDEFEATED",
        "gold"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "voter",
          "x": -0.92,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        },
        {
          "id": "rival",
          "x": 0.92,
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
      "world": "small_town",
      "action": "dog_mayor",
      "bgHex": 165063,
      "sign": [
        "100% APPROVAL RATING",
        "GOODEST MAYOR EVER",
        "yellow"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
