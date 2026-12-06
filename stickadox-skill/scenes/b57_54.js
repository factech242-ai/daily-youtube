import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "wilson": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#2563EB",
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "ENG"
    },
    "doc": {
      "shirtColor": "#16A34A",
      "shirtShade": "#15803D",
      "hasBelt": true,
      "hasButtons": false,
      "hairStyle": "tuft",
      "hairColor": "#451A03",
      "badgeText": "MD"
    }
  },
  "shots": [
    {
      "world": "vintage_computer",
      "bgHex": 988970,
      "sign": [
        "BUFFALO, NY · 1956",
        "WRONG PART -> PACEMAKER!",
        "green"
      ],
      "fx": "sparks",
      "actors": [
        {
          "id": "wilson",
          "x": 0,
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
        "ORIGINAL GOAL:",
        "HEART SOUND RECORDER",
        "blue"
      ],
      "actors": [
        {
          "id": "wilson",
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
      "world": "lab_chalkboard",
      "bgHex": 2362128,
      "board": {
        "style": "terminal",
        "header": "PARTS BOX MIXUP!",
        "line1": "NEEDED: 10 K-OHM",
        "line2": "GRABBED: 1 MEGA-OHM!",
        "footer": "100x TOO BIG!",
        "circle": true
      },
      "actors": [
        {
          "id": "wilson",
          "x": 0,
          "turn": 0.15,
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
      "world": "vintage_computer",
      "bgHex": 401433,
      "sign": [
        "THUMP... THUMP... THUMP!",
        "1.8 MS PULSE / SECOND!",
        "green"
      ],
      "fx": "sparks",
      "actors": [
        {
          "id": "wilson",
          "x": -0.8,
          "turn": 0.65,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.25
          }
        }
      ]
    },
    {
      "world": "chemistry_lab",
      "bgHex": 988970,
      "sign": [
        "EXACT HUMAN HEARTBEAT!",
        "ACCIDENTAL GENIUS!",
        "gold"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "wilson",
          "x": -0.82,
          "behindDesk": true,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "salute",
            "rightArm": "hips"
          }
        },
        {
          "id": "doc",
          "x": 0.84,
          "behindDesk": true,
          "turn": -0.65,
          "emotion": "wide_shock",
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
      "world": "vintage_computer",
      "bgHex": 1976635,
      "sign": [
        "OLD PACEMAKERS:",
        "GIANT WALL-PLUG CARTS!",
        "red"
      ],
      "actors": [
        {
          "id": "doc",
          "x": 0,
          "turn": -0.2,
          "emotion": "wince",
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 988970,
      "sign": [
        "1960 FIRST IMPLANT!",
        "3 MILLION+ LIVES SAVED",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "wilson",
          "x": -0.8,
          "turn": 0.65,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        },
        {
          "id": "doc",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "chemistry_lab",
      "bgHex": 988970,
      "sign": [
        "ONE WRONG RESISTOR",
        "MILLIONS OF HEARTBEATS",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
