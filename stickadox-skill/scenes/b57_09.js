import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "drill": {
      "shirtColor": "#EA580C",
      "shirtShade": "#9A3412",
      "hasBelt": true,
      "hasButtons": false,
      "hatStyle": "hard_hat",
      "hatColor": "#FACC15",
      "mustache": true,
      "hairColor": "#292524",
      "badgeText": "RIG"
    },
    "miner": {
      "shirtColor": "#334155",
      "shirtShade": "#1E293B",
      "hasBelt": true,
      "hasButtons": false,
      "hatStyle": "hard_hat",
      "hatColor": "#F8FAFC",
      "glasses": true,
      "hairColor": "#451A03",
      "badgeText": "MINE"
    }
  },
  "shots": [
    {
      "world": "bayou_lake",
      "action": "whirlpool",
      "bgHex": 805486,
      "sign": [
        "LAKE PEIGNEUR · 1980",
        "DRAINED IN 3 HOURS!",
        "yellow"
      ],
      "fx": "spray"
    },
    {
      "world": "bayou_lake",
      "bgHex": 223649,
      "sign": [
        "CALM BAYOU LAKE",
        "SALT MINE BELOW",
        "blue"
      ],
      "actors": [
        {
          "id": "drill",
          "x": -0.82,
          "turn": 0.55,
          "emotion": "smug",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "clipboard",
            "heldHand": "right"
          }
        },
        {
          "id": "miner",
          "x": 0.84,
          "turn": -0.55,
          "emotion": "skeptical",
          "pose": {
            "leftArm": "crossed",
            "rightArm": "crossed"
          }
        }
      ]
    },
    {
      "world": "salt_mine",
      "bgHex": 1976635,
      "sign": [
        "14-INCH PUNCTURE!",
        "SALT MINE BREACHED",
        "red"
      ],
      "fx": "spray",
      "actors": [
        {
          "id": "miner",
          "x": 0.85,
          "turn": -0.68,
          "emotion": "wide_shock",
          "sweat": true,
          "pose": {
            "leftArm": "shield_blast",
            "rightArm": "shield_blast"
          }
        }
      ]
    },
    {
      "world": "salt_mine",
      "bgHex": 988970,
      "shake": 0.05,
      "sign": [
        "SALT DISSOLVING!",
        "GIANT DRAIN OPENED",
        "red"
      ],
      "fx": "spray",
      "actors": [
        {
          "id": "miner",
          "x": 0.25,
          "moveX": 0.85,
          "walk": true,
          "turn": 0.78,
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
      "world": "bayou_lake",
      "action": "whirlpool",
      "bgHex": 805486,
      "shake": 0.06,
      "sign": [
        "150-FT WHIRLPOOL!",
        "RIG SWALLOWED WHOLE",
        "red"
      ],
      "fx": "spray",
      "actors": [
        {
          "id": "drill",
          "x": -0.85,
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
      "bgHex": 536393,
      "sign": [
        "11 BARGES & TREES",
        "SUCKED UNDERGROUND",
        "yellow"
      ],
      "fx": "spray"
    },
    {
      "world": "roadside",
      "bgHex": 165063,
      "sign": [
        "ZERO CASUALTIES!",
        "ALL 55 ESCAPED SAFE",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "drill",
          "x": -0.78,
          "turn": 0.55,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        },
        {
          "id": "miner",
          "x": 0.82,
          "turn": -0.55,
          "emotion": "proud",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "bayou_lake",
      "action": "whirlpool",
      "bgHex": 805486,
      "sign": [
        "14-INCH DRILL ERROR",
        "LAKE -> SALTWATER",
        "gold"
      ]
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
