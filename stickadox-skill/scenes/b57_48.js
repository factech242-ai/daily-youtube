import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "fish": {
      "shirtColor": "#EA580C",
      "shirtShade": "#9A3412",
      "hasBelt": true,
      "hasButtons": false,
      "hatStyle": "beanie",
      "hatColor": "#FACC15",
      "mustache": true,
      "hairColor": "#292524",
      "badgeText": "ICE"
    },
    "bio": {
      "shirtColor": "#16A34A",
      "shirtShade": "#15803D",
      "hasBelt": true,
      "hasButtons": false,
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#451A03",
      "badgeText": "BIO"
    }
  },
  "shots": [
    {
      "world": "volcano_island",
      "action": "volcano_erupt",
      "bgHex": 2822672,
      "shake": 0.05,
      "sign": [
        "ICELAND · NOV 1963",
        "ISLAND BORN OVERNIGHT!",
        "yellow"
      ],
      "fx": "fire"
    },
    {
      "world": "ocean_ship",
      "action": "ship_sail",
      "bgHex": 988970,
      "sign": [
        "7:00 AM · SULFUR SMELL",
        "\"IS A SHIP ON FIRE?!\"",
        "blue"
      ],
      "actors": [
        {
          "id": "fish",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "skeptical",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.15
          }
        }
      ]
    },
    {
      "world": "volcano_island",
      "action": "volcano_erupt",
      "bgHex": 3871246,
      "shake": 0.06,
      "sign": [
        "4-MILE ASH PLUME!",
        "LIGHTNING IN THE SKY!",
        "red"
      ],
      "fx": "sparks",
      "actors": [
        {
          "id": "fish",
          "x": -0.82,
          "turn": 0.65,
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
      "world": "volcano_island",
      "action": "volcano_erupt",
      "bgHex": 2362128,
      "sign": [
        "UNDERSEA VOLCANO",
        "LAVA -> SOLID ROCK!",
        "yellow"
      ],
      "fx": "fire"
    },
    {
      "world": "volcano_island",
      "bgHex": 1976635,
      "sign": [
        "SURTSEY ISLAND BORN!",
        "30 FT TALL BY MORNING",
        "gold"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "bio",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "happy_closed",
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
      "world": "parliament_hall",
      "bgHex": 1976635,
      "sign": [
        "STRICTLY OFF-LIMITS!",
        "ZERO TOURISTS ALLOWED",
        "red"
      ],
      "actors": [
        {
          "id": "bio",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
          "emotion": "proud",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "small_town",
      "bgHex": 165063,
      "sign": [
        "BIRDS BROUGHT SEEDS!",
        "MOSS, FLOWERS & SEALS",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "bio",
          "x": 0,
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
      "world": "volcano_island",
      "bgHex": 988970,
      "sign": [
        "SURTSEY · UNESCO SITE",
        "NATURE FROM SCRATCH",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
