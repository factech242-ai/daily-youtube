import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "runner": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "hasBelt": false,
      "hasButtons": false,
      "stripeColor": "#DC2626",
      "hairStyle": "tuft",
      "hairColor": "#292524",
      "badgeText": "1904"
    },
    "judge": {
      "shirtColor": "#1E293B",
      "shirtShade": "#0F172A",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#FACC15",
      "hatStyle": "top_hat",
      "hatColor": "#111827",
      "mustache": true,
      "hairColor": "#292524"
    }
  },
  "shots": [
    {
      "world": "stadium_arena",
      "bgHex": 165063,
      "sign": [
        "ST. LOUIS · 1904",
        "WILDEST MARATHON EVER",
        "yellow"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "runner",
          "x": -0.78,
          "moveX": 1.25,
          "walk": true,
          "turn": 0.75,
          "emotion": "teeth_panic",
          "sweat": true,
          "pose": {
            "leftArm": "rest",
            "rightArm": "rest"
          }
        }
      ]
    },
    {
      "world": "roadside",
      "bgHex": 11817737,
      "sign": [
        "90°F DUSTY ROADS",
        "ONLY 1 WATER WELL!",
        "red"
      ],
      "actors": [
        {
          "id": "runner",
          "x": 0,
          "turn": 0.25,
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
      "world": "roadside",
      "bgHex": 10105874,
      "shake": 0.04,
      "sign": [
        "ZERO WATER STOPS",
        "\"DEHYDRATION TEST\"",
        "red"
      ],
      "actors": [
        {
          "id": "judge",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "smug",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "clipboard",
            "heldHand": "right"
          }
        },
        {
          "id": "runner",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "teeth_panic",
          "sweat": true,
          "pose": {
            "leftArm": "shield_blast",
            "rightArm": "shield_blast"
          }
        }
      ]
    },
    {
      "world": "stadium_arena",
      "bgHex": 223649,
      "sign": [
        "1ST PLACE CAUGHT!",
        "RODE IN A CAR 11 MI!",
        "red"
      ],
      "actors": [
        {
          "id": "judge",
          "x": -0.82,
          "turn": 0.68,
          "emotion": "angry",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.1
          }
        },
        {
          "id": "runner",
          "x": 0.84,
          "turn": -0.68,
          "emotion": "smug",
          "sweat": true,
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "roadside",
      "bgHex": 165063,
      "sign": [
        "RAN IN DRESS PANTS",
        "ATE ROTTEN APPLES!",
        "yellow"
      ],
      "actors": [
        {
          "id": "runner",
          "x": 0,
          "turn": 0.2,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "bite_prop",
            "heldProp": "sandwich",
            "heldHand": "right"
          }
        }
      ]
    },
    {
      "world": "stadium_arena",
      "bgHex": 1976635,
      "shake": 0.04,
      "sign": [
        "WINNER FED BRANDY",
        "& STRYCHNINE POISON!",
        "red"
      ],
      "actors": [
        {
          "id": "runner",
          "x": -0.45,
          "moveX": 0.85,
          "walk": true,
          "turn": 0.72,
          "emotion": "wide_shock",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "reach"
          }
        }
      ]
    },
    {
      "world": "parliament_hall",
      "bgHex": 2495499,
      "sign": [
        "ONLY 14 OF 32 FINISHED",
        "RULES CHANGED FOREVER",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "judge",
          "x": 0,
          "behindDesk": true,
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
      "world": "stadium_arena",
      "bgHex": 165063,
      "sign": [
        "1904 OLYMPIC CHAOS",
        "WATER STATIONS BORN",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
