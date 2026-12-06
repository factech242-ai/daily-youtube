import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "roy": {
      "shirtColor": "#B91C1C",
      "shirtShade": "#7F1D1D",
      "hasBelt": true,
      "hasButtons": true,
      "hatStyle": "guard_cap",
      "hatColor": "#1E293B",
      "mustache": true,
      "hairColor": "#292524",
      "badgeText": "SEA"
    },
    "judge": {
      "shirtColor": "#1E293B",
      "shirtShade": "#0F172A",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#FACC15",
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#CBD5E1",
      "badgeText": "UK"
    }
  },
  "shots": [
    {
      "world": "ocean_ship",
      "action": "ship_sail",
      "bgHex": 792876,
      "sign": [
        "NORTH SEA · 1967",
        "PRINCIPALITY OF SEALAND",
        "yellow"
      ]
    },
    {
      "world": "bayou_lake",
      "bgHex": 805486,
      "sign": [
        "ROUGHS TOWER FORT",
        "7 MILES OFF ENGLAND",
        "blue"
      ]
    },
    {
      "world": "bayou_lake",
      "bgHex": 223649,
      "sign": [
        "PIRATE RADIO FORT",
        "OUTSIDE UK WATERS!",
        "gold"
      ],
      "actors": [
        {
          "id": "roy",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "smug",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "flag",
            "heldHand": "right"
          }
        }
      ]
    },
    {
      "world": "bayou_lake",
      "bgHex": 805486,
      "sign": [
        "NEW NATION DECLARED!",
        "FLAG · ANTHEM · PRINCE",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "roy",
          "x": 0,
          "turn": 0.15,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "hold_prop",
            "heldProp": "flag",
            "heldHand": "right"
          }
        }
      ]
    },
    {
      "world": "marble_hq",
      "bgHex": 1976635,
      "sign": [
        "PASSPORTS & COINS!",
        "POPULATION: ~2 TO 5",
        "yellow"
      ],
      "fx": "gold",
      "actors": [
        {
          "id": "roy",
          "x": 0,
          "turn": -0.2,
          "emotion": "happy_closed",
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
      "world": "parliament_hall",
      "bgHex": 2495499,
      "sign": [
        "1968 BRITISH COURT",
        "UK SUES PRINCE ROY!",
        "red"
      ],
      "actors": [
        {
          "id": "judge",
          "x": -0.8,
          "behindDesk": true,
          "turn": 0.68,
          "emotion": "skeptical",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.1
          }
        },
        {
          "id": "roy",
          "x": 0.84,
          "behindDesk": true,
          "turn": -0.68,
          "emotion": "smug",
          "pose": {
            "leftArm": "crossed",
            "rightArm": "crossed"
          }
        }
      ]
    },
    {
      "world": "parliament_hall",
      "bgHex": 1976635,
      "sign": [
        "JUDGE RULING:",
        "OUTSIDE UK JURISDICTION!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "judge",
          "x": -0.8,
          "behindDesk": true,
          "turn": 0.68,
          "emotion": "wide_shock",
          "pose": {
            "leftArm": "wave_off",
            "rightArm": "hips"
          }
        },
        {
          "id": "roy",
          "x": 0.84,
          "behindDesk": true,
          "turn": -0.68,
          "emotion": "happy_closed",
          "pose": {
            "leftArm": "salute",
            "rightArm": "hips"
          }
        }
      ]
    },
    {
      "world": "bayou_lake",
      "bgHex": 805486,
      "sign": [
        "50+ YEARS STANDING!",
        "TINY OCEAN MICRONATION",
        "gold"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
