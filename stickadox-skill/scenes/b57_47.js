import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "chem": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#1D4ED8",
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "WD"
    },
    "work": {
      "shirtColor": "#1D4ED8",
      "shirtShade": "#1E3A8A",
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
      "world": "launchpad",
      "bgHex": 223649,
      "sign": [
        "SAN DIEGO · 1953",
        "WD-40 BUILT FOR ROCKETS!",
        "yellow"
      ]
    },
    {
      "world": "chemistry_lab",
      "bgHex": 988970,
      "sign": [
        "3-MAN TINY LAB",
        "MISSION: STOP ROCKET RUST",
        "blue"
      ],
      "actors": [
        {
          "id": "chem",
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
      "world": "launchpad",
      "bgHex": 1976635,
      "sign": [
        "ATLAS MISSILE SKIN",
        "PAPER-THIN & RUSTING!",
        "red"
      ],
      "fx": "rain"
    },
    {
      "world": "chemistry_lab",
      "bgHex": 401433,
      "sign": [
        "39 STRAIGHT FAILURES",
        "TRY #40: JACKPOT!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "chem",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "salute",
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
        "header": "LAB NOTEBOOK NAME",
        "line1": "WATER DISPLACEMENT",
        "line2": "40 = 40TH FORMULA!",
        "footer": "NEVER CHANGED THE NAME!",
        "circle": true
      },
      "actors": [
        {
          "id": "chem",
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
      "bgHex": 1976635,
      "sign": [
        "WORKERS SNEAKING IT HOME",
        "FOR SQUEAKY DOORS!",
        "yellow"
      ],
      "actors": [
        {
          "id": "work",
          "x": -0.78,
          "moveX": 1.25,
          "walk": true,
          "turn": 0.72,
          "emotion": "smug",
          "pose": {
            "leftArm": "sneak_pocket",
            "rightArm": "rest"
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 988970,
      "sign": [
        "1958 SPRAY CAN LAUNCH",
        "IN 80% OF US HOMES!",
        "green"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "chem",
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
          "id": "work",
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
      "world": "launchpad",
      "action": "rocket_launch",
      "bgHex": 165063,
      "sign": [
        "39 FAILS -> 1 LEGEND",
        "SECRET FORMULA LOCKED",
        "gold"
      ],
      "fx": "fire"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
