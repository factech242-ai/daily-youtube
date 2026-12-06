import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "yama": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#1E293B",
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#1C1917",
      "badgeText": "ENG"
    },
    "boss": {
      "shirtColor": "#334155",
      "shirtShade": "#1E293B",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#B91C1C",
      "mustache": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "DIR"
    }
  },
  "shots": [
    {
      "world": "train_station",
      "action": "train_arrive",
      "bgHex": 1976635,
      "sign": [
        "AUGUST 1945 · JAPAN",
        "SURVIVED BOTH BOMBS",
        "gold"
      ]
    },
    {
      "world": "oslo_street",
      "bgHex": 3872784,
      "shake": 0.05,
      "sign": [
        "AUG 6 · HIROSHIMA",
        "2 MILES FROM BLAST",
        "red"
      ],
      "fx": "fire",
      "actors": [
        {
          "id": "yama",
          "x": 0,
          "turn": 0.25,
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
      "world": "train_station",
      "action": "train_arrive",
      "bgHex": 1981023,
      "sign": [
        "OVERNIGHT TRAIN",
        "ESCAPE FROM RUINS",
        "yellow"
      ],
      "actors": [
        {
          "id": "yama",
          "x": -0.78,
          "moveX": 1.15,
          "walk": true,
          "turn": 0.72,
          "emotion": "wince",
          "sweat": true,
          "pose": {
            "leftArm": "hold_prop",
            "rightArm": "rest",
            "heldProp": "briefcase",
            "heldHand": "left"
          }
        }
      ]
    },
    {
      "world": "train_station",
      "action": "train_depart",
      "bgHex": 1920728,
      "sign": [
        "ARRIVED HOME SAFE:",
        "NAGASAKI STATION",
        "blue"
      ],
      "actors": [
        {
          "id": "yama",
          "x": 0.65,
          "turn": -0.55,
          "emotion": "deadpan",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "briefcase",
            "heldHand": "right"
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 1976635,
      "sign": [
        "AUG 9 · BACK AT WORK",
        "EXPLAINING HIROSHIMA",
        "gold"
      ],
      "actors": [
        {
          "id": "yama",
          "x": -0.82,
          "turn": 0.68,
          "emotion": "wide_shock",
          "sweat": true,
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.15
          }
        },
        {
          "id": "boss",
          "x": 0.84,
          "turn": -0.68,
          "emotion": "skeptical",
          "pose": {
            "leftArm": "crossed",
            "rightArm": "crossed"
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 3870482,
      "shake": 0.06,
      "sign": [
        "11:02 AM · NAGASAKI!",
        "SECOND BLAST STRIKES",
        "red"
      ],
      "fx": "fire",
      "actors": [
        {
          "id": "yama",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "teeth_panic",
          "sweat": true,
          "pose": {
            "leftArm": "shield_blast",
            "rightArm": "shield_blast"
          }
        },
        {
          "id": "boss",
          "x": 0.84,
          "turn": -0.65,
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
      "world": "small_town",
      "bgHex": 165063,
      "sign": [
        "LIVED TO AGE 93!",
        "CHAMPION FOR PEACE",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "yama",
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
      "world": "train_station",
      "bgHex": 1920728,
      "sign": [
        "TSUTOMU YAMAGUCHI",
        "ONLY DOUBLE SURVIVOR",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
