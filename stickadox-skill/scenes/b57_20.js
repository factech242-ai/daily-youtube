import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "grace": {
      "shirtColor": "#1E3A8A",
      "shirtShade": "#172554",
      "hasBelt": true,
      "hasButtons": true,
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "USN"
    },
    "eng": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#15803D",
      "hairStyle": "tuft",
      "hairColor": "#451A03",
      "badgeText": "LAB"
    }
  },
  "shots": [
    {
      "world": "vintage_computer",
      "action": "moth_flutter",
      "bgHex": 988970,
      "sign": [
        "HARVARD MARK II · 1947",
        "REAL COMPUTER BUG!",
        "yellow"
      ],
      "fx": "sparks"
    },
    {
      "world": "vintage_computer",
      "bgHex": 1976635,
      "shake": 0.03,
      "sign": [
        "MAINFRAME CRASHED!",
        "GARBAGE MATH OUTPUT",
        "red"
      ],
      "fx": "alarm",
      "actors": [
        {
          "id": "eng",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "wide_shock",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "point",
            "pointAngle": -0.15
          }
        },
        {
          "id": "grace",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "skeptical",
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
      "world": "vintage_computer",
      "bgHex": 988970,
      "sign": [
        "CHECKING PANEL F",
        "THOUSANDS OF RELAYS",
        "blue"
      ],
      "actors": [
        {
          "id": "eng",
          "x": 0,
          "turn": 0.15,
          "emotion": "deadpan",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "wrench",
            "heldHand": "right"
          }
        }
      ]
    },
    {
      "world": "vintage_computer",
      "action": "moth_flutter",
      "bgHex": 1709096,
      "sign": [
        "RELAY #70 FOUND:",
        "2-INCH TRAPPED MOTH!",
        "yellow"
      ],
      "fx": "sparks",
      "actors": [
        {
          "id": "eng",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.3
          }
        },
        {
          "id": "grace",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 2498841,
      "board": {
        "style": "paper",
        "header": "SEPT 9, 1947 LOGBOOK",
        "line1": "RELAY #70 MOTH",
        "line2": "\"FIRST ACTUAL BUG!\"",
        "footer": "TAPED INTO PAGE!",
        "circle": true
      },
      "actors": [
        {
          "id": "grace",
          "x": 0,
          "turn": 0.15,
          "emotion": "smug",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.45
          }
        }
      ]
    },
    {
      "world": "mission_control",
      "bgHex": 988970,
      "sign": [
        "WORD POPULARIZED:",
        "\"DEBUGGING\" CODE!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "grace",
          "x": -0.35,
          "behindDesk": true,
          "turn": 0.55,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 1976635,
      "sign": [
        "SMITHSONIAN MUSEUM",
        "PRESERVED TODAY!",
        "gold"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "eng",
          "x": -0.78,
          "turn": 0.55,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.35
          }
        }
      ]
    },
    {
      "world": "vintage_computer",
      "action": "moth_flutter",
      "bgHex": 988970,
      "sign": [
        "1947 HARVARD MOTH",
        "NAMED SOFTWARE BUGS",
        "yellow"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
