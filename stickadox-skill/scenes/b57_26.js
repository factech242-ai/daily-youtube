import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "polar": {
      "shirtColor": "#DC2626",
      "shirtShade": "#991B1B",
      "hasBelt": true,
      "hasButtons": false,
      "hatStyle": "beanie",
      "hatColor": "#FACC15",
      "glasses": true,
      "hairColor": "#292524",
      "badgeText": "ICE"
    },
    "tech": {
      "shirtColor": "#1D4ED8",
      "shirtShade": "#1E3A8A",
      "hasBelt": true,
      "hasButtons": false,
      "hatStyle": "hard_hat",
      "hatColor": "#F8FAFC",
      "hairColor": "#451A03",
      "badgeText": "ATM"
    }
  },
  "shots": [
    {
      "world": "arctic_ice",
      "action": "atm_glow",
      "bgHex": 988970,
      "sign": [
        "ANTARCTICA · -40°F",
        "ONLY 2 ATMS ON EARTH!",
        "blue"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "polar",
          "x": -0.92,
          "turn": 0.65,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.15
          }
        }
      ]
    },
    {
      "world": "arctic_ice",
      "bgHex": 805486,
      "sign": [
        "MCMURDO STATION",
        "1,000+ POLAR SCIENTISTS",
        "yellow"
      ],
      "actors": [
        {
          "id": "polar",
          "x": -0.78,
          "turn": 0.55,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "clipboard",
            "heldHand": "right"
          }
        },
        {
          "id": "tech",
          "x": 0.84,
          "turn": -0.55,
          "emotion": "smug",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "kitchen_diner",
      "bgHex": 1976635,
      "sign": [
        "ICE BASE STORE",
        "COFFEE & SNACKS!",
        "green"
      ],
      "actors": [
        {
          "id": "polar",
          "x": 0,
          "behindDesk": true,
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
      "world": "arctic_ice",
      "action": "atm_glow",
      "bgHex": 988970,
      "sign": [
        "SHIPPED IN 1998",
        "ONE GENIUS BACKUP RULE",
        "gold"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "tech",
          "x": 0.92,
          "turn": -0.65,
          "emotion": "smug",
          "pose": {
            "leftArm": "point",
            "rightArm": "hips",
            "pointAngle": -0.15
          }
        }
      ]
    },
    {
      "world": "warehouse",
      "bgHex": 1976635,
      "sign": [
        "ATM #2: UNPLUGGED!",
        "SPARE PARTS DONOR ONLY",
        "yellow"
      ],
      "actors": [
        {
          "id": "tech",
          "x": 0.82,
          "turn": -0.6,
          "emotion": "proud",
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
      "world": "arctic_ice",
      "bgHex": 988970,
      "sign": [
        "REPAIR FLIGHTS:",
        "ONCE EVERY 2 YEARS!",
        "red"
      ],
      "fx": "rain",
      "actors": [
        {
          "id": "tech",
          "x": -0.78,
          "moveX": 1.2,
          "walk": true,
          "turn": 0.72,
          "emotion": "wince",
          "sweat": true,
          "pose": {
            "leftArm": "hold_prop",
            "rightArm": "rest",
            "heldProp": "briefcase",
            "heldHand": "left"
          }
        }
      ]
    },
    {
      "world": "arctic_ice",
      "action": "atm_glow",
      "bgHex": 165063,
      "sign": [
        "COLDEST BANK BRANCH",
        "ON PLANET EARTH!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "polar",
          "x": -0.92,
          "turn": 0.65,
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
      "world": "arctic_ice",
      "action": "atm_glow",
      "bgHex": 988970,
      "sign": [
        "ANTARCTICA CASH",
        "EVEN AT THE SOUTH POLE",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
