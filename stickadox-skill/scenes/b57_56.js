import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "wil": {
      "shirtColor": "#1E293B",
      "shirtShade": "#0F172A",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#FACC15",
      "mustache": true,
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "PHY"
    },
    "anna": {
      "shirtColor": "#7C3AED",
      "shirtShade": "#5B21B6",
      "hasBelt": true,
      "hasButtons": false,
      "hairStyle": "parted",
      "hairColor": "#451A03"
    }
  },
  "shots": [
    {
      "world": "particle_tunnel",
      "bgHex": 132631,
      "sign": [
        "GERMANY · NOV 1895",
        "INVISIBLE RAYS FOUND!",
        "green"
      ],
      "fx": "sparks",
      "actors": [
        {
          "id": "wil",
          "x": -0.78,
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
      "world": "chemistry_lab",
      "bgHex": 725280,
      "sign": [
        "PITCH-DARK LAB",
        "TUBE SEALED IN CARDBOARD",
        "blue"
      ],
      "actors": [
        {
          "id": "wil",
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
      "world": "particle_tunnel",
      "bgHex": 401433,
      "sign": [
        "6 FEET AWAY:",
        "EERIE GREEN GLOW!",
        "green"
      ],
      "fx": "sparks",
      "actors": [
        {
          "id": "wil",
          "x": 0,
          "turn": 0.15,
          "emotion": "wide_shock",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "point",
            "pointAngle": -0.25
          }
        }
      ]
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 269073,
      "board": {
        "style": "terminal",
        "header": "UNKNOWN RADIATION",
        "line1": "PASSES THROUGH WOOD",
        "line2": "NAMED: \"X\" = UNKNOWN!",
        "footer": "X-RAYS DISCOVERED!",
        "circle": true
      },
      "actors": [
        {
          "id": "wil",
          "x": 0,
          "turn": 0.15,
          "emotion": "smug",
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
      "bgHex": 988970,
      "sign": [
        "FIRST HUMAN X-RAY:",
        "WIFE ANNA’S HAND!",
        "yellow"
      ],
      "fx": "sparks",
      "actors": [
        {
          "id": "wil",
          "x": -0.82,
          "behindDesk": true,
          "turn": 0.65,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.1
          }
        },
        {
          "id": "anna",
          "x": 0.84,
          "behindDesk": true,
          "turn": -0.65,
          "emotion": "skeptical",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "chemistry_lab",
      "bgHex": 1705992,
      "sign": [
        "BONES & WEDDING RING!",
        "\"I HAVE SEEN MY DEATH!\"",
        "red"
      ],
      "actors": [
        {
          "id": "anna",
          "x": 0.84,
          "behindDesk": true,
          "turn": -0.65,
          "emotion": "teeth_panic",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "head_clutch"
          }
        },
        {
          "id": "wil",
          "x": -0.82,
          "behindDesk": true,
          "turn": 0.65,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "paper_slip",
            "heldHand": "right"
          }
        }
      ]
    },
    {
      "world": "parliament_hall",
      "bgHex": 988970,
      "sign": [
        "REFUSED TO PATENT!",
        "1901 FIRST NOBEL PRIZE",
        "gold"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "wil",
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
      "world": "particle_tunnel",
      "bgHex": 132631,
      "sign": [
        "FREE FOR ALL HUMANITY",
        "SAVED BILLIONS OF LIVES",
        "green"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
