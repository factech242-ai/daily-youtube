import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "sci": {
      "shirtColor": "#0284C7",
      "shirtShade": "#0369A1",
      "hasBelt": true,
      "hasButtons": false,
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "SEA"
    },
    "capt": {
      "shirtColor": "#1E3A5F",
      "shirtShade": "#0F172A",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "guard_cap",
      "hatColor": "#1E3A5F",
      "mustache": true,
      "hairColor": "#451A03",
      "badgeText": "SHIP"
    }
  },
  "shots": [
    {
      "world": "ocean_ship",
      "action": "ship_sail",
      "bgHex": 805486,
      "sign": [
        "PACIFIC OCEAN · 1992",
        "28,800 DUCKS MAPPED SEA!",
        "yellow"
      ],
      "fx": "spray"
    },
    {
      "world": "ocean_ship",
      "action": "ship_tilt",
      "bgHex": 988970,
      "shake": 0.05,
      "sign": [
        "VIOLENT STORM!",
        "CARGO CRATE OVERBOARD",
        "red"
      ],
      "fx": "rain",
      "actors": [
        {
          "id": "capt",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "teeth_panic",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "head_clutch"
          }
        }
      ]
    },
    {
      "world": "bayou_lake",
      "action": "whirlpool",
      "bgHex": 223649,
      "sign": [
        "28,800 BATH TOYS",
        "FLOATING ACROSS EARTH!",
        "yellow"
      ],
      "fx": "spray"
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 988970,
      "board": {
        "style": "chalk",
        "header": "DR. EBBESMEYER",
        "line1": "FLOATING TOY FLEET",
        "line2": "= OCEAN TRACKERS!",
        "footer": "GLOBAL BEACH NETWORK!",
        "circle": true
      },
      "actors": [
        {
          "id": "sci",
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
      "world": "bayou_lake",
      "bgHex": 165063,
      "sign": [
        "ALASKA · JAPAN · HAWAII",
        "17,000-MILE JOURNEY!",
        "blue"
      ],
      "actors": [
        {
          "id": "sci",
          "x": -0.8,
          "turn": 0.65,
          "emotion": "proud",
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
      "world": "arctic_ice",
      "bgHex": 988970,
      "sign": [
        "CROSSED NORTH POLE!",
        "REACHED SCOTLAND 2007",
        "green"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "sci",
          "x": 0,
          "turn": 0.15,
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
      "world": "bayou_lake",
      "action": "whirlpool",
      "bgHex": 805486,
      "sign": [
        "MAPPED OCEAN GYRES",
        "3-YEAR LOOP PROVEN!",
        "green"
      ],
      "fx": "godrays"
    },
    {
      "world": "ocean_ship",
      "action": "ship_sail",
      "bgHex": 805486,
      "sign": [
        "FRIENDLY FLOATEES",
        "CUTEST SCIENCE DATA",
        "yellow"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
