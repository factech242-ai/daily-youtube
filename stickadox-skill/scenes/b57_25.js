import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "sci": {
      "shirtColor": "#334155",
      "shirtShade": "#1E293B",
      "hasBelt": true,
      "hasButtons": false,
      "hatStyle": "beanie",
      "hatColor": "#DC2626",
      "glasses": true,
      "hairColor": "#292524"
    },
    "mary": {
      "shirtColor": "#7C3AED",
      "shirtShade": "#5B21B6",
      "hasBelt": true,
      "hasButtons": false,
      "hairStyle": "parted",
      "hairColor": "#1C1917",
      "badgeText": "1816"
    }
  },
  "shots": [
    {
      "world": "volcano_island",
      "action": "volcano_erupt",
      "bgHex": 2822672,
      "shake": 0.05,
      "sign": [
        "1816: NO SUMMER!",
        "JUNE SNOW IN NEW YORK",
        "red"
      ],
      "fx": "fire"
    },
    {
      "world": "volcano_island",
      "action": "volcano_erupt",
      "bgHex": 3871246,
      "shake": 0.06,
      "sign": [
        "MOUNT TAMBORA · 1815",
        "BIGGEST BLAST IN HISTORY",
        "yellow"
      ],
      "fx": "fire"
    },
    {
      "world": "volcano_island",
      "action": "volcano_erupt",
      "bgHex": 1840148,
      "sign": [
        "4,000 FT BLOWN OFF",
        "ASH IN STRATOSPHERE",
        "red"
      ],
      "fx": "fire"
    },
    {
      "world": "arctic_ice",
      "bgHex": 988970,
      "sign": [
        "SUNLIGHT BLOCKED!",
        "GLOBAL VOLCANIC WINTER",
        "blue"
      ],
      "fx": "rain",
      "actors": [
        {
          "id": "sci",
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
      "bgHex": 1976635,
      "sign": [
        "FROST IN JULY!",
        "CROPS FROZE SOLID",
        "red"
      ],
      "fx": "rain",
      "actors": [
        {
          "id": "sci",
          "x": -0.78,
          "turn": 0.55,
          "emotion": "wince",
          "pose": {
            "leftArm": "crossed",
            "rightArm": "crossed"
          }
        }
      ]
    },
    {
      "world": "oslo_street",
      "bgHex": 1973067,
      "sign": [
        "TRAPPED INDOORS",
        "GHOST STORY CONTEST!",
        "gold"
      ],
      "fx": "rain",
      "actors": [
        {
          "id": "mary",
          "x": 0,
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
      "world": "lab_chalkboard",
      "bgHex": 1709096,
      "board": {
        "style": "paper",
        "header": "LAKE GENEVA · 1816",
        "line1": "MARY SHELLEY WROTE:",
        "line2": "FRANKENSTEIN!",
        "footer": "BORN FROM VOLCANO STORMS",
        "circle": true
      },
      "actors": [
        {
          "id": "mary",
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
      "world": "volcano_island",
      "action": "volcano_erupt",
      "bgHex": 2822672,
      "sign": [
        "ONE ERUPTION · 1815",
        "CHANGED WORLD CLIMATE",
        "gold"
      ],
      "fx": "fire"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
