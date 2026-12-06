import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "flem": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#15803D",
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#CBD5E1",
      "badgeText": "MD"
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
        "LONDON LAB · 1928",
        "MESSY DISH -> 200M SAVED!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "flem",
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
      "world": "oslo_street",
      "bgHex": 1976635,
      "sign": [
        "RUSHED TO VACATION!",
        "UNWASHED PETRI DISHES",
        "yellow"
      ],
      "actors": [
        {
          "id": "flem",
          "x": -0.78,
          "moveX": 1.25,
          "walk": true,
          "turn": 0.72,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hold_prop",
            "rightArm": "wave_off",
            "heldProp": "briefcase",
            "heldHand": "left"
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 2362128,
      "sign": [
        "BEFORE 1928:",
        "1 SCRATCH COULD BE FATAL",
        "red"
      ],
      "actors": [
        {
          "id": "asst",
          "x": 0,
          "turn": -0.2,
          "emotion": "wince",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "chemistry_lab",
      "bgHex": 401433,
      "sign": [
        "2 WEEKS LATER:",
        "CLEAR GERM-FREE RING!",
        "green"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "flem",
          "x": -0.82,
          "behindDesk": true,
          "turn": 0.65,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.15
          }
        },
        {
          "id": "asst",
          "x": 0.84,
          "behindDesk": true,
          "turn": -0.65,
          "emotion": "skeptical",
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
      "bgHex": 1323814,
      "board": {
        "style": "chalk",
        "header": "PENICILLIUM MOLD",
        "line1": "STRAY BLUE MOLD",
        "line2": "WIPED OUT BACTERIA!",
        "footer": "WORLD’S 1ST ANTIBIOTIC!",
        "circle": true
      },
      "actors": [
        {
          "id": "flem",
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
      "bgHex": 1976635,
      "sign": [
        "WWII MASS PRODUCTION",
        "MILLIONS OF DOSES!",
        "blue"
      ],
      "actors": [
        {
          "id": "asst",
          "x": 0.84,
          "turn": -0.6,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "salute",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "parliament_hall",
      "bgHex": 1976635,
      "sign": [
        "1945 NOBEL PRIZE",
        "200 MILLION LIVES SAVED",
        "gold"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "flem",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        }
      ]
    },
    {
      "world": "chemistry_lab",
      "bgHex": 988970,
      "sign": [
        "PENICILLIN · 1928",
        "GREATEST LAB ACCIDENT",
        "green"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
