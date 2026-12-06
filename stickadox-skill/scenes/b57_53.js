import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "rich": {
      "shirtColor": "#1E3A5F",
      "shirtShade": "#0F172A",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#FACC15",
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "NAV"
    },
    "betty": {
      "shirtColor": "#DC2626",
      "shirtShade": "#991B1B",
      "hasBelt": true,
      "hasButtons": false,
      "hairStyle": "parted",
      "hairColor": "#451A03",
      "badgeText": "BET"
    }
  },
  "shots": [
    {
      "world": "ocean_ship",
      "action": "ship_sail",
      "bgHex": 805486,
      "sign": [
        "PHILADELPHIA · 1943",
        "BATTLESHIP PART -> SLINKY!",
        "yellow"
      ]
    },
    {
      "world": "chemistry_lab",
      "bgHex": 1976635,
      "sign": [
        "NAVAL SPRING TEST",
        "STABILIZE SHIP METERS",
        "blue"
      ],
      "actors": [
        {
          "id": "rich",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
          "emotion": "deadpan",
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
      "world": "chemistry_lab",
      "bgHex": 2495499,
      "shake": 0.03,
      "sign": [
        "WHOOPS! DROPPED IT!",
        "OFF THE WORKBENCH",
        "red"
      ],
      "actors": [
        {
          "id": "rich",
          "x": 0,
          "behindDesk": true,
          "turn": -0.25,
          "emotion": "wide_shock",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "point",
            "pointAngle": 0.25
          }
        }
      ]
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 1323814,
      "board": {
        "style": "chalk",
        "header": "PHYSICS MAGIC!",
        "line1": "LONGITUDINAL WAVE",
        "line2": "WALKS DOWN STAIRS!",
        "footer": "GRAVITY + TENSION = FUN!",
        "circle": true
      },
      "actors": [
        {
          "id": "rich",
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
      "world": "marble_hq",
      "bgHex": 1976635,
      "sign": [
        "BETTY NAMED IT:",
        "\"SLINKY\" (SLEEK & GRACEFUL)",
        "gold"
      ],
      "actors": [
        {
          "id": "rich",
          "x": -0.8,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        },
        {
          "id": "betty",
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
      "world": "warehouse",
      "bgHex": 1976635,
      "sign": [
        "GIMBELS DEMO · 1945",
        "1 SLANTED WOOD RAMP",
        "blue"
      ],
      "actors": [
        {
          "id": "rich",
          "x": 0.84,
          "turn": -0.6,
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
      "world": "marble_hq",
      "bgHex": 988970,
      "sign": [
        "400 SOLD IN 90 MINS!",
        "300 MILLION+ SOLD!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "rich",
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
          "id": "betty",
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
      "world": "chemistry_lab",
      "bgHex": 988970,
      "sign": [
        "ONE CLUMSY DROP",
        "TOY HALL OF FAME!",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
