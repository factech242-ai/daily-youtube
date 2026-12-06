import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "arch": {
      "shirtColor": "#7C2D12",
      "shirtShade": "#431407",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "beret",
      "hatColor": "#991B1B",
      "mustache": true,
      "hairColor": "#292524",
      "badgeText": "ARCH"
    },
    "mason": {
      "shirtColor": "#D97706",
      "shirtShade": "#92400E",
      "hasBelt": true,
      "hasButtons": false,
      "hairStyle": "tuft",
      "hairColor": "#451A03"
    }
  },
  "shots": [
    {
      "world": "pisa_piazza",
      "action": "tower_tilting",
      "bgHex": 1920728,
      "sign": [
        "PISA, ITALY · 1173",
        "A FAMOUS MISTAKE!",
        "gold"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "arch",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "wide_shock",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "point",
            "pointAngle": -0.35
          }
        }
      ]
    },
    {
      "world": "pisa_piazza",
      "action": "tower_straight",
      "bgHex": 1982639,
      "sign": [
        "WHITE MARBLE TOWER",
        "SUPPOSED TO BE STRAIGHT",
        "blue"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "arch",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "clipboard",
            "heldHand": "right"
          }
        },
        {
          "id": "mason",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "salute",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "soil_cutaway",
      "bgHex": 165063,
      "sign": [
        "ONLY 10 FT DEEP!",
        "SOFT COASTAL CLAY",
        "yellow"
      ]
    },
    {
      "world": "pisa_piazza",
      "action": "tower_tilting",
      "bgHex": 10105874,
      "shake": 0.03,
      "sign": [
        "FLOOR 3: TILTING!",
        "SOUTH SIDE SINKING",
        "red"
      ],
      "actors": [
        {
          "id": "arch",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "teeth_panic",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "head_clutch"
          }
        },
        {
          "id": "mason",
          "x": 0.84,
          "turn": -0.65,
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
      "world": "pisa_piazza",
      "bgHex": 1976635,
      "sign": [
        "100-YEAR WAR PAUSE",
        "CONSTRUCTION FROZEN",
        "gold"
      ],
      "fx": "rain"
    },
    {
      "world": "soil_cutaway",
      "bgHex": 223649,
      "sign": [
        "CLAY HARDENED!",
        "PAUSING SAVED TOWER",
        "green"
      ],
      "fx": "gold"
    },
    {
      "world": "pisa_piazza",
      "bgHex": 1920728,
      "sign": [
        "850 YEARS STANDING!",
        "STABILIZED AT 4 DEG",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "arch",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "wave_off"
          }
        },
        {
          "id": "mason",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        }
      ]
    },
    {
      "world": "pisa_piazza",
      "bgHex": 1920728,
      "sign": [
        "CROOKED BLUEPRINT",
        "WORLD ICON TODAY!",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
