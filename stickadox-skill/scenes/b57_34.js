import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "kid": {
      "shirtColor": "#2563EB",
      "shirtShade": "#1D4ED8",
      "hasBelt": false,
      "hasButtons": false,
      "stripeColor": "#FACC15",
      "hatStyle": "beanie",
      "hatColor": "#DC2626",
      "hairColor": "#451A03",
      "height": 2.75
    },
    "adult": {
      "shirtColor": "#15803D",
      "shirtShade": "#166534",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#FACC15",
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "PAT"
    }
  },
  "shots": [
    {
      "world": "small_town",
      "bgHex": 165063,
      "sign": [
        "SAN FRANCISCO · 1905",
        "11-YEAR-OLD INVENTOR!",
        "yellow"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "kid",
          "x": 0,
          "turn": 0.15,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "wave_off"
          }
        }
      ]
    },
    {
      "world": "kitchen_diner",
      "bgHex": 1976635,
      "sign": [
        "SODA POWDER + WATER",
        "+ WOODEN STIR STICK",
        "blue"
      ],
      "actors": [
        {
          "id": "kid",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
          "emotion": "smug",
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
      "world": "small_town",
      "bgHex": 988970,
      "sign": [
        "BEDTIME CALL!",
        "LEFT CUP ON PORCH",
        "gold"
      ],
      "actors": [
        {
          "id": "kid",
          "x": -0.78,
          "moveX": 1.35,
          "walk": true,
          "turn": 0.75,
          "emotion": "deadpan",
          "pose": {
            "leftArm": "rest",
            "rightArm": "rest"
          }
        }
      ]
    },
    {
      "world": "arctic_ice",
      "bgHex": 805486,
      "sign": [
        "RECORD OVERNIGHT FREEZE",
        "SOLID ON THE STICK!",
        "blue"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "kid",
          "x": 0,
          "turn": -0.2,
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
      "world": "kitchen_diner",
      "bgHex": 165063,
      "sign": [
        "FIRST FROZEN BITE:",
        "SWEET MAGIC!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "kid",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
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
      "world": "lab_chalkboard",
      "bgHex": 2498841,
      "board": {
        "style": "chalk",
        "header": "NAME EVOLUTION",
        "line1": "1905: \"EPSICLE\"",
        "line2": "KIDS: \"POP’S SICLE!\"",
        "footer": "= POPSICLE PATENT 1924",
        "circle": true
      },
      "actors": [
        {
          "id": "adult",
          "x": 0,
          "turn": 0.15,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.45
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 988970,
      "sign": [
        "2 BILLION SOLD / YEAR!",
        "SUMMER ICON BORN",
        "green"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "adult",
          "x": 0,
          "turn": 0.15,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "cash_bag",
            "heldHand": "right"
          }
        }
      ]
    },
    {
      "world": "small_town",
      "bgHex": 165063,
      "sign": [
        "FORGOT HIS DRINK",
        "INVENTED POPSICLES!",
        "yellow"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
