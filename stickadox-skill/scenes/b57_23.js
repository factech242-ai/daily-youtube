import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "thief": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "beret",
      "hatColor": "#1E293B",
      "mustache": true,
      "hairColor": "#292524",
      "badgeText": "FIX"
    },
    "guard": {
      "shirtColor": "#1E3A5F",
      "shirtShade": "#0F172A",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "guard_cap",
      "hatColor": "#1E3A5F",
      "hairColor": "#451A03",
      "badgeText": "SEC"
    }
  },
  "shots": [
    {
      "world": "museum_gallery",
      "bgHex": 3871250,
      "sign": [
        "THE LOUVRE · 1911",
        "STOLEN BY WALKING OUT!",
        "gold"
      ],
      "actors": [
        {
          "id": "thief",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "smug",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.25
          }
        }
      ]
    },
    {
      "world": "museum_gallery",
      "bgHex": 2821646,
      "sign": [
        "NO GLASS · NO ALARM",
        "HUNG ON 4 IRON PEGS",
        "yellow"
      ],
      "actors": [
        {
          "id": "guard",
          "x": 0.84,
          "turn": -0.6,
          "emotion": "deadpan",
          "pose": {
            "leftArm": "crossed",
            "rightArm": "crossed"
          }
        }
      ]
    },
    {
      "world": "museum_gallery",
      "bgHex": 1968907,
      "sign": [
        "SUNDAY NIGHT HIDEOUT",
        "WHITE WORKER SMOCK",
        "blue"
      ],
      "actors": [
        {
          "id": "thief",
          "x": -0.65,
          "turn": 0.45,
          "emotion": "smug",
          "pose": {
            "leftArm": "sneak_pocket",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "museum_gallery",
      "action": "painting_gone",
      "bgHex": 2821646,
      "sign": [
        "UNHOOKED & TUCKED",
        "STROLLED RIGHT OUT!",
        "red"
      ],
      "actors": [
        {
          "id": "thief",
          "x": -0.75,
          "moveX": 1.45,
          "walk": true,
          "turn": 0.78,
          "emotion": "happy_closed",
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
      "world": "museum_gallery",
      "action": "painting_gone",
      "bgHex": 3871250,
      "sign": [
        "24 HOURS LATER...",
        "\"WHERE IS SHE?!\"",
        "red"
      ],
      "fx": "alarm",
      "actors": [
        {
          "id": "guard",
          "x": 0,
          "turn": 0.15,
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
      "world": "oslo_street",
      "bgHex": 1451576,
      "sign": [
        "GLOBAL HEADLINES!",
        "WORLD-FAMOUS OVERNIGHT",
        "gold"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "guard",
          "x": -0.8,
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
      "bgHex": 2495499,
      "sign": [
        "CAUGHT IN FLORENCE!",
        "RETURNED TO PARIS",
        "green"
      ],
      "actors": [
        {
          "id": "guard",
          "x": -0.8,
          "behindDesk": true,
          "turn": 0.68,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.1
          }
        },
        {
          "id": "thief",
          "x": 0.84,
          "behindDesk": true,
          "turn": -0.68,
          "emotion": "wince",
          "sweat": true,
          "pose": {
            "leftArm": "clasp",
            "rightArm": "clasp"
          }
        }
      ]
    },
    {
      "world": "museum_gallery",
      "bgHex": 3871250,
      "sign": [
        "MONA LISA · 1911",
        "NOW BEHIND BULLETPROOF GLASS",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
