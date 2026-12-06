import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "sold": {
      "shirtColor": "#78716C",
      "shirtShade": "#57534E",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "army_helmet",
      "hatColor": "#78716C",
      "mustache": true,
      "hairColor": "#292524",
      "badgeText": "AUS"
    },
    "farm": {
      "shirtColor": "#B45309",
      "shirtShade": "#78350F",
      "hasBelt": true,
      "hasButtons": false,
      "stripeColor": "#FDE68A",
      "hairStyle": "tuft",
      "hairColor": "#451A03"
    },
    "mp": {
      "shirtColor": "#1E3A8A",
      "shirtShade": "#1E293B",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#DC2626",
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#334155",
      "badgeText": "MP"
    }
  },
  "shots": [
    {
      "world": "outback_desert",
      "action": "emu_chase",
      "bgHex": 10105874,
      "sign": [
        "GREAT EMU WAR · 1932",
        "BIRDS 1 · ARMY 0",
        "yellow"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "sold",
          "x": -0.78,
          "turn": 0.65,
          "emotion": "wide_shock",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "point",
            "pointAngle": -0.1
          }
        }
      ]
    },
    {
      "world": "outback_desert",
      "bgHex": 11817737,
      "sign": [
        "20,000 WILD EMUS",
        "WHEAT FARMS OVERRUN",
        "red"
      ],
      "actors": [
        {
          "id": "farm",
          "x": 0.82,
          "turn": -0.68,
          "emotion": "angry",
          "sweat": true,
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "outback_desert",
      "bgHex": 10105874,
      "sign": [
        "ARMY DEPLOYED!",
        "10,000 ROUNDS LOADED",
        "gold"
      ],
      "actors": [
        {
          "id": "sold",
          "x": -0.75,
          "turn": 0.65,
          "emotion": "smug",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        },
        {
          "id": "farm",
          "x": 0.82,
          "turn": -0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "clasp",
            "rightArm": "clasp"
          }
        }
      ]
    },
    {
      "world": "outback_desert",
      "action": "emu_chase",
      "bgHex": 12730636,
      "shake": 0.04,
      "sign": [
        "30 MPH SPRINT!",
        "GUERRILLA EMU SQUADS",
        "yellow"
      ],
      "actors": [
        {
          "id": "sold",
          "x": -0.82,
          "moveX": 0.65,
          "walk": true,
          "turn": 0.75,
          "emotion": "teeth_panic",
          "sweat": true,
          "pose": {
            "leftArm": "reach",
            "rightArm": "rest"
          }
        }
      ]
    },
    {
      "world": "outback_desert",
      "bgHex": 10105874,
      "sign": [
        "TALL LOOKOUT BIRDS",
        "OUTSMARTED EVERY TRAP",
        "gold"
      ],
      "actors": [
        {
          "id": "sold",
          "x": 0,
          "turn": -0.25,
          "emotion": "skeptical",
          "sweat": true,
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "compass_map",
            "heldHand": "right"
          }
        }
      ]
    },
    {
      "world": "roadside",
      "bgHex": 11817737,
      "shake": 0.06,
      "sign": [
        "BUMPY OUTBACK TRUCK",
        "ZERO SHOTS HIT!",
        "red"
      ],
      "actors": [
        {
          "id": "sold",
          "x": 0,
          "turn": 0.25,
          "emotion": "wince",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "head_clutch"
          }
        }
      ]
    },
    {
      "world": "parliament_hall",
      "bgHex": 2495499,
      "sign": [
        "PARLIAMENT LAUGHS",
        "ARMY ORDERED HOME",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "mp",
          "x": -0.8,
          "behindDesk": true,
          "turn": 0.68,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        },
        {
          "id": "sold",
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
      "world": "outback_desert",
      "action": "emu_chase",
      "bgHex": 10105874,
      "sign": [
        "EMUS UNDEFEATED!",
        "1932 AUSTRALIA",
        "yellow"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
