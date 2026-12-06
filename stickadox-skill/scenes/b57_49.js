import { buildV12StoryScene } from './v12_world_kit.js';

const SPEC = {
  "cast": {
    "fdr": {
      "shirtColor": "#1E293B",
      "shirtShade": "#0F172A",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#DC2626",
      "glasses": true,
      "hairStyle": "parted",
      "hairColor": "#CBD5E1",
      "badgeText": "US"
    },
    "agent": {
      "shirtColor": "#0F172A",
      "shirtShade": "#020617",
      "hasBelt": true,
      "hasButtons": false,
      "hasTie": true,
      "tieColor": "#1D4ED8",
      "headset": true,
      "hairStyle": "parted",
      "hairColor": "#292524",
      "badgeText": "SS"
    }
  },
  "shots": [
    {
      "world": "train_station",
      "action": "train_arrive",
      "bgHex": 988970,
      "sign": [
        "NYC · TRACK 61",
        "SECRET HOTEL SUBWAY!",
        "gold"
      ]
    },
    {
      "world": "train_station",
      "bgHex": 1976635,
      "sign": [
        "LINKED TO GRAND CENTRAL",
        "HIDDEN UNDER WALDORF",
        "blue"
      ]
    },
    {
      "world": "warehouse",
      "bgHex": 1976635,
      "sign": [
        "PRIVATE GIANT ELEVATOR",
        "FITS ARMORED LIMOUSINE!",
        "yellow"
      ],
      "actors": [
        {
          "id": "agent",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "smug",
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
        "PRESIDENT ROOSEVELT",
        "KEPT WHEELCHAIR PRIVATE",
        "gold"
      ],
      "actors": [
        {
          "id": "fdr",
          "x": -0.8,
          "turn": 0.65,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "wave_off"
          }
        },
        {
          "id": "agent",
          "x": 0.84,
          "turn": -0.65,
          "emotion": "deadpan",
          "pose": {
            "leftArm": "crossed",
            "rightArm": "crossed"
          }
        }
      ]
    },
    {
      "world": "train_station",
      "action": "train_arrive",
      "bgHex": 988970,
      "sign": [
        "ARMORED TRAIN CAR",
        "DIRECT TO HOTEL SUITE!",
        "green"
      ],
      "fx": "godrays",
      "actors": [
        {
          "id": "agent",
          "x": -0.82,
          "turn": 0.65,
          "emotion": "smug",
          "pose": {
            "leftArm": "hips",
            "rightArm": "point",
            "pointAngle": -0.1
          }
        }
      ]
    },
    {
      "world": "parliament_hall",
      "bgHex": 1839627,
      "sign": [
        "SECRET SERVICE ESCAPE",
        "KEPT ON STANDBY!",
        "yellow"
      ],
      "actors": [
        {
          "id": "agent",
          "x": 0,
          "behindDesk": true,
          "turn": 0.15,
          "emotion": "proud",
          "pose": {
            "leftArm": "hips",
            "rightArm": "salute"
          }
        }
      ]
    },
    {
      "world": "train_station",
      "bgHex": 725280,
      "sign": [
        "STILL LOCKED BELOW NYC",
        "VINTAGE CAR INSIDE!",
        "gold"
      ],
      "fx": "gold"
    },
    {
      "world": "marble_hq",
      "bgHex": 988970,
      "sign": [
        "BENEATH PARK AVENUE",
        "HIDDEN IN PLAIN SIGHT",
        "yellow"
      ],
      "fx": "gold"
    }
  ]
};

export function createThreeScene(args) {
  return buildV12StoryScene({ ...args, spec: SPEC });
}
