import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "ceo": {
      "shirtColor": "#1D4ED8",
      "shirtShade": "#1E3A8A",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#EF4444",
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "CEO"
    },
    "sov": {
      "shirtColor": "#475569",
      "shirtShade": "#334155",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "guard_cap",
      "hatColor": "#334155",
      "mustache": true,
      "hairColor": "#1C1917",
      "badgeText": "USSR"
    }
  },
  "shots": [
    {
      "world": "ocean_ship",
      "action": "ship_sail",
      "bgHex": 792876,
      "sign": [
        "PEPSI VS USSR · 1989",
        "SODA FOR WARSHIPS!",
        "yellow"
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 1976635,
      "sign": [
        "SOVIET RUBLES",
        "WORTHLESS ABROAD",
        "red"
      ],
      "actors": [
        {
          "id": "ceo",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "skeptical",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "paper_slip",
            "heldHand": "right"
          }
        },
        {
          "id": "sov",
          "x": 0.84,
          "turn": -0.65,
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
      "world": "warehouse",
      "action": "crate_roll",
      "bgHex": 1976635,
      "sign": [
        "DEAL 1: BARTER!",
        "COLA SYRUP -> VODKA",
        "blue"
      ],
      "actors": [
        {
          "id": "ceo",
          "x": 0.85,
          "turn": -0.6,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        }
      ]
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 2498841,
      "board": {
        "style": "paper",
        "header": "$3 BILLION BARTER",
        "line1": "PEPSI COLA SYRUP",
        "line2": "= 17 SUBS + 3 SHIPS",
        "footer": "COLD WAR SCRAP FLEET!",
        "circle": true
      },
      "actors": [
        {
          "id": "sov",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "smug",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.35
          }
        },
        {
          "id": "ceo",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "ocean_ship",
      "action": "ship_sail",
      "bgHex": 988970,
      "sign": [
        "17 SUBS + 3 WARSHIPS",
        "TRADED FOR SODA!",
        "gold"
      ],
      "fx": "godrays"
    },
    {
      "world": "parliament_hall",
      "bgHex": 1839627,
      "sign": [
        "PEPSI CEO JOKE:",
        "\"DISARMING FASTER!\"",
        "green"
      ],
      "actors": [
        {
          "id": "ceo",
          "x": -0.8,
          "behindDesk": true,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        },
        {
          "id": "sov",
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
      "world": "ocean_ship",
      "bgHex": 1976635,
      "sign": [
        "1991: USSR COLLAPSED",
        "NAVY DEAL CANCELED",
        "red"
      ],
      "fx": "rain"
    },
    {
      "world": "ocean_ship",
      "action": "ship_sail",
      "bgHex": 792876,
      "sign": [
        "COLA FOR WARSHIPS",
        "WILDEST TRADE EVER",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
