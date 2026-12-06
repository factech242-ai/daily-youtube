import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "def": {
      "shirtColor": "#7C2D12",
      "shirtShade": "#451A03",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "army_helmet",
      "hatColor": "#94A3B8",
      "mustache": true,
      "hairColor": "#292524",
      "badgeText": "BYZ"
    },
    "ott": {
      "shirtColor": "#B91C1C",
      "shirtShade": "#7F1D1D",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "beanie",
      "hatColor": "#F8FAFC",
      "mustache": true,
      "hairColor": "#1C1917",
      "badgeText": "OTT"
    }
  },
  "shots": [
    {
      "world": "castle_walls",
      "action": "gate_ajar",
      "bgHex": 1973067,
      "sign": [
        "CONSTANTINOPLE · 1453",
        "1 UNLOCKED SIDE DOOR",
        "red"
      ],
      "fx": "fire"
    },
    {
      "world": "castle_walls",
      "bgHex": 1973067,
      "sign": [
        "1,000 YEARS UNBROKEN",
        "TRIPLE STONE WALLS",
        "gold"
      ],
      "actors": [
        {
          "id": "def",
          "x": 0,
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
      "world": "castle_walls",
      "bgHex": 2822672,
      "shake": 0.05,
      "sign": [
        "53 DAYS OF CANNONS",
        "WALLS STILL HELD!",
        "yellow"
      ],
      "fx": "fire",
      "actors": [
        {
          "id": "def",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "wince",
          "sweat": true,
          "pose": {
            "leftArm": "shield_blast",
            "rightArm": "shield_blast"
          }
        }
      ]
    },
    {
      "world": "castle_walls",
      "action": "gate_ajar",
      "bgHex": 2036756,
      "sign": [
        "KERKOPORTA GATE",
        "FORGOT TO BOLT IT!",
        "red"
      ],
      "actors": [
        {
          "id": "def",
          "x": -0.78,
          "moveX": 0.7,
          "walk": true,
          "turn": 0.72,
          "emotion": "teeth_panic",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "rest"
          }
        }
      ]
    },
    {
      "world": "castle_walls",
      "action": "gate_ajar",
      "bgHex": 2362128,
      "shake": 0.04,
      "sign": [
        "DAWN BREAKTHROUGH!",
        "50 TROOPS POUR IN",
        "red"
      ],
      "actors": [
        {
          "id": "ott",
          "x": -0.85,
          "moveX": 1.35,
          "walk": true,
          "turn": 0.78,
          "emotion": "smug",
          "pose": {
            "leftArm": "reach",
            "rightArm": "hold_prop",
            "heldProp": "flag",
            "heldHand": "right"
          }
        }
      ]
    },
    {
      "world": "castle_walls",
      "bgHex": 3871246,
      "sign": [
        "BANNER ON THE TOWER!",
        "WALLS OUTFLANKED",
        "yellow"
      ],
      "fx": "fire",
      "actors": [
        {
          "id": "ott",
          "x": 0,
          "turn": -0.25,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "flag",
            "heldHand": "right"
          }
        }
      ]
    },
    {
      "world": "parliament_hall",
      "bgHex": 1839627,
      "sign": [
        "MAY 29, 1453",
        "BYZANTINE EMPIRE ENDS",
        "gold"
      ],
      "actors": [
        {
          "id": "def",
          "x": -0.82,
          "behindDesk": true,
          "turn": 0.65,
          "emotion": "wince",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "head_clutch"
          }
        },
        {
          "id": "ott",
          "x": 0.84,
          "behindDesk": true,
          "turn": -0.65,
          "emotion": "smug",
          "pose": {
            "leftArm": "crossed",
            "rightArm": "crossed"
          }
        }
      ]
    },
    {
      "world": "castle_walls",
      "action": "gate_ajar",
      "bgHex": 1973067,
      "sign": [
        "ONE FORGOTTEN LATCH",
        "CHANGED WORLD HISTORY",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
