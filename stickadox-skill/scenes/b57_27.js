import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "phys": {
      "shirtColor": "#F8FAFC",
      "shirtShade": "#CBD5E1",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#2563EB",
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "CERN"
    },
    "eng": {
      "shirtColor": "#EA580C",
      "shirtShade": "#9A3412",
      "hasBelt": true,
      "hasButtons": false,
      "hatStyle": "hard_hat",
      "hatColor": "#FACC15",
      "hairColor": "#451A03",
      "badgeText": "PWR"
    }
  },
  "shots": [
    {
      "world": "particle_tunnel",
      "bgHex": 132631,
      "sign": [
        "CERN LHC · 2009",
        "$10B VS ONE BAGUETTE!",
        "yellow"
      ],
      "fx": "sparks"
    },
    {
      "world": "particle_tunnel",
      "bgHex": 988970,
      "sign": [
        "17-MILE SUPER RING",
        "COLDER THAN SPACE!",
        "blue"
      ],
      "actors": [
        {
          "id": "phys",
          "x": -0.78,
          "turn": 0.65,
          "emotion": "proud",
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
      "world": "mission_control",
      "action": "button_slam",
      "bgHex": 2362128,
      "shake": 0.05,
      "sign": [
        "MAGNETS OVERHEATING!",
        "EMERGENCY SHUTDOWN!",
        "red"
      ],
      "fx": "alarm",
      "actors": [
        {
          "id": "phys",
          "x": -0.4,
          "behindDesk": true,
          "turn": 0.72,
          "emotion": "teeth_panic",
          "sweat": true,
          "slamButton": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "slam_button"
          }
        }
      ]
    },
    {
      "world": "small_town",
      "bgHex": 165063,
      "sign": [
        "CULPRIT DISCOVERED:",
        "CRUSTY FRENCH BREAD!",
        "yellow"
      ],
      "fx": "sparks",
      "actors": [
        {
          "id": "eng",
          "x": -0.82,
          "turn": 0.68,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "hips",
            "rightArm": "bite_prop",
            "heldProp": "sandwich",
            "heldHand": "right"
          }
        },
        {
          "id": "phys",
          "x": 0.84,
          "turn": -0.68,
          "emotion": "skeptical",
          "sweat": true,
          "pose": {
            "leftArm": "head_clutch",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "lab_chalkboard",
      "bgHex": 1976635,
      "board": {
        "style": "terminal",
        "header": "CERN INCIDENT REPORT",
        "line1": "CAUSE: DROPPED BREAD",
        "line2": "SHORT CIRCUIT!",
        "footer": "BIRD ESCAPED UNHARMED",
        "circle": true
      },
      "actors": [
        {
          "id": "phys",
          "x": 0,
          "turn": 0.15,
          "emotion": "wince",
          "sweat": true,
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.45
          }
        }
      ]
    },
    {
      "world": "particle_tunnel",
      "bgHex": 988970,
      "sign": [
        "DAYS TO RE-CHILL",
        "BACK TO -271°C!",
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
      "world": "particle_tunnel",
      "bgHex": 132631,
      "sign": [
        "BIRD-PROOF CAGES",
        "INSTALLED EVERYWHERE!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "phys",
          "x": -0.8,
          "turn": 0.65,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        },
        {
          "id": "eng",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "proud",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "particle_tunnel",
      "bgHex": 132631,
      "sign": [
        "$10 BILLION SCIENCE",
        "BEATEN BY A BAGUETTE",
        "gold"
      ],
      "fx": "sparks"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
