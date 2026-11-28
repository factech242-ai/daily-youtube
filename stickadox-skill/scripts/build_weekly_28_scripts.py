#!/usr/bin/env python3
"""
Builds 28 unique, high-retention English 'What If' / psychology thought-experiment
Stickadox scripts (45-56 seconds each, 7 escalating scenes + twist ending) inside weekly_scripts/.
"""

import json
import re
from pathlib import Path

OUT_DIR = Path(__file__).resolve().parent.parent / "weekly_scripts"


def make_script(slug, title, desc, tags, stages):
    """Build a full 7-scene Stickadox script JSON from concise stage specs."""
    accents = ["cyan", "cyan", "teal", "teal", "gold", "coral", "coral"]
    cameras = [
        {"zoomFrom": 0.96, "zoomTo": 1.06, "panXFrom": 0, "panXTo": 0, "panYFrom": 12, "panYTo": -10},
        {"zoomFrom": 0.95, "zoomTo": 1.04, "panXFrom": -12, "panXTo": 12, "panYFrom": 0, "panYTo": -8},
        {"zoomFrom": 1.02, "zoomTo": 0.96, "panXFrom": 10, "panXTo": -10, "panYFrom": 8, "panYTo": -6},
        {"zoomFrom": 0.95, "zoomTo": 1.06, "panXFrom": 0, "panXTo": 8, "panYFrom": 6, "panYTo": -12},
        {"zoomFrom": 0.94, "zoomTo": 1.08, "panXFrom": 0, "panXTo": 0, "panYFrom": 14, "panYTo": -16},
        {"zoomFrom": 1.08, "zoomTo": 0.97, "panXFrom": 0, "panXTo": 0, "panYFrom": -10, "panYTo": 10},
        {"zoomFrom": 0.98, "zoomTo": 1.10, "panXFrom": 0, "panXTo": 0, "panYFrom": 0, "panYTo": -14},
    ]
    progress = [0.14, 0.28, 0.46, 0.66, 0.86, 1.0, 0.05]
    sfx_defaults = ["bass_drop", "auto", "auto", "bass_drop", "bass_drop", "riser", "bass_drop"]

    scenes = []
    for i, st in enumerate(stages):
        scenes.append(
            {
                "stage": st["stage"],
                "accent": accents[i],
                "narration": st["narration"],
                "pose": st["pose"],
                "emotion": st["emotion"],
                "lookAt": st.get("lookAt", "prop" if st.get("prop", "none") != "none" and i in (1, 2, 3) else "center"),
                "prop": st["prop"],
                "crowd": st.get("crowd", False),
                "sfx": sfx_defaults[i],
                "counter": st.get("counter"),
                "hud": {
                    "title": st["hud_title"],
                    "badge": st["hud_badge"],
                    "progress": progress[i],
                    "metrics": [
                        {"label": st["m1"][0], "value": st["m1"][1]},
                        {"label": st["m2"][0], "value": st["m2"][1]},
                    ],
                },
                "camera": cameras[i],
            }
        )

    return {
        "slug": slug,
        "title": title,
        "description": desc,
        "tags": tags,
        "category_id": "27",
        "handle": "",
        "scenes": scenes,
    }


SCRIPTS = [
    # 01
    make_script(
        "stopped_sleeping_forever",
        "What If You Stopped Sleeping Forever #shorts",
        "You gain eight extra hours every single night — until your brain reaches day eleven and starts dreaming while you are wide awake. #shorts #psychology #whatif #sleep",
        ["shorts", "psychology", "whatif", "sleep", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // ZERO SLEEP", "narration": "What if you never slept again... starting tonight? Eight extra hours every day — sounds like a cheat code.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "clock", "counter": {"label": "HOURS AWAKE", "from": 0, "to": 24, "suffix": " HR", "duration": 1.8}, "hud_title": "CIRCADIAN OVERRIDE", "hud_badge": "INITIATED", "m1": ("SLEEP NEED", "0 HRS"), "m2": ("BONUS TIME", "+8 HR/DAY")},
            {"stage": "STAGE 01 // 24 HOURS", "narration": "At twenty-four hours, adrenaline kicks in. Your mood actually spikes — your brain thinks you are hunting.", "pose": "confident", "emotion": "smirk", "prop": "bar_chart", "counter": {"label": "DOPAMINE SURGE", "from": 100, "to": 145, "suffix": "%", "duration": 1.8}, "hud_title": "STRESS BOOST", "hud_badge": "STAGE 01", "m1": ("ALERTNESS", "HIGH"), "m2": ("JUDGMENT", "SLIPPING")},
            {"stage": "STAGE 02 // 72 HOURS", "narration": "By seventy-two hours, your short-term memory fractures. You walk into a room — and forget why you exist there.", "pose": "idle_think", "emotion": "thinking", "prop": "maze", "counter": {"label": "HOURS AWAKE", "from": 24, "to": 72, "suffix": " HR", "duration": 1.8}, "hud_title": "SYNAPTIC FOG", "hud_badge": "STAGE 02", "m1": ("RECALL", "38%"), "m2": ("REACTION", "DELAYED")},
            {"stage": "STAGE 03 // DAY FIVE", "narration": "On day five, micro-sleeps hijack your cortex. Parts of your brain shut down — while your eyes stay open.", "pose": "explain", "emotion": "focused", "prop": "brain", "counter": {"label": "BRAIN TOXINS", "from": 10, "to": 420, "suffix": "%", "duration": 1.9}, "hud_title": "GLIAL BACKLOG", "hud_badge": "STAGE 03", "m1": ("MICROSLEEPS", "18/HR"), "m2": ("FOCUS", "CRITICAL")},
            {"stage": "STAGE 04 // DAY EIGHT", "narration": "By day eight... shadows start breathing. Streetlights whisper your name as dreaming leaks straight into reality.", "pose": "levitate", "emotion": "awe", "prop": "eye_allseeing", "counter": {"label": "HOURS AWAKE", "from": 72, "to": 192, "suffix": " HR", "duration": 2.0}, "hud_title": "WAKING REM", "hud_badge": "HALLUCINATION", "m1": ("REALITY TEST", "FAILING"), "m2": ("PARANOIA", "94%")},
            {"stage": "THE TWIST // DAY ELEVEN", "narration": "Then comes the twist... your brain didn't stop needing sleep — it simply stopped asking permission. You become trapped inside a waking nightmare.", "pose": "overwhelmed", "emotion": "twist", "prop": "warning", "crowd": True, "counter": {"label": "SANITY INDEX", "from": 100, "to": 4, "suffix": "%", "duration": 2.0}, "hud_title": "NEURAL COLLAPSE", "hud_badge": "CRITICAL", "m1": ("IMMUNITY", "OFFLINE"), "m2": ("EGO", "DISSOLVING")},
            {"stage": "FINAL REALIZATION", "narration": "Sleep isn't wasted time... It is the nightly reset keeping you sane.", "pose": "closeup_dramatic", "emotion": "overwhelmed", "prop": "mirror_split", "counter": None, "hud_title": "HUMAN LIMIT", "hud_badge": "RESET", "m1": ("EXTRA TIME", "ILLUSION"), "m2": ("CURE", "REST")},
        ],
    ),
    # 02
    make_script(
        "hear_inner_monologue",
        "What If Everyone Could Hear Your Inner Monologue #shorts",
        "Every unfiltered thought broadcasts out loud within thirty feet — and the twist changes how you see everyone around you. #shorts #psychology #whatif #mind",
        ["shorts", "psychology", "whatif", "mind", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // ZERO FILTER", "narration": "What if every thought in your head... played out loud like a speaker? No filter. No mute button.", "pose": "closeup_dramatic", "emotion": "shocked", "prop": "brain", "counter": {"label": "BROADCAST RADIUS", "from": 0, "to": 30, "suffix": " FT", "duration": 1.8}, "hud_title": "THOUGHT LEAK", "hud_badge": "LIVE AUDIO", "m1": ("PRIVACY", "0.0%"), "m2": ("VOLUME", "PUBLIC")},
            {"stage": "STAGE 01 // MINUTE ONE", "narration": "In the first minute, panic makes it worse. Try not to think something awkward — and your brain screams it instantly.", "pose": "shock", "emotion": "shocked", "prop": "warning", "crowd": True, "counter": {"label": "INTRUSIVE THOUGHTS", "from": 1, "to": 48, "duration": 1.8}, "hud_title": "IRONIC REBOUND", "hud_badge": "STAGE 01", "m1": ("HEART RATE", "142 BPM"), "m2": ("CONTROL", "LOST")},
            {"stage": "STAGE 02 // DAY ONE", "narration": "By sunset, polite lies vanish. Friends hear every tiny doubt — and strangers back away in elevators.", "pose": "explain", "emotion": "overwhelmed", "prop": "mirror_split", "crowd": True, "counter": {"label": "AWKWARD SILENCES", "from": 0, "to": 190, "duration": 1.8}, "hud_title": "SOCIAL FRACTURE", "hud_badge": "STAGE 02", "m1": ("TRUST", "DROPPING"), "m2": ("SMALL TALK", "DEAD")},
            {"stage": "STAGE 03 // WEEK ONE", "narration": "After one week, you train your mind like a monk. You strip away petty judgments — just to survive in public.", "pose": "confident", "emotion": "focused", "prop": "lock_unlock", "counter": {"label": "MENTAL DISCIPLINE", "from": 12, "to": 88, "suffix": "%", "duration": 1.9}, "hud_title": "COGNITIVE GUARD", "hud_badge": "STAGE 03", "m1": ("NOISE", "REDUCED"), "m2": ("CLARITY", "RISING")},
            {"stage": "STAGE 04 // MONTH ONE", "narration": "By month one... something strange happens. People start gravitating toward you — because you are the only honest person alive.", "pose": "levitate", "emotion": "confident", "prop": "crown", "crowd": True, "counter": {"label": "TRUST SCORE", "from": 15, "to": 99, "suffix": "%", "duration": 2.0}, "hud_title": "RADICAL HONESTY", "hud_badge": "STAGE 04", "m1": ("DECEPTION", "IMPOSSIBLE"), "m2": ("RESPECT", "EXTREME")},
            {"stage": "THE TWIST // THE MIRROR", "narration": "Then comes the real twist... you realize how harsh your inner voice was toward yourself. Everyone hears it — and finally tells you it was lying.", "pose": "overwhelmed", "emotion": "awe", "prop": "neural_web", "counter": {"label": "SELF CRITICISM", "from": 95, "to": 0, "suffix": "%", "duration": 2.0}, "hud_title": "HIDDEN TRUTH", "hud_badge": "TWIST", "m1": ("WORST CRITIC", "YOU"), "m2": ("REALITY", "REVEALED")},
            {"stage": "FINAL REALIZATION", "narration": "The thoughts you feared most... were never about other people — they were how you spoke to yourself.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "eye_allseeing", "counter": None, "hud_title": "FINAL INSIGHT", "hud_badge": "TRUTH", "m1": ("ENEMY", "INNER VOICE"), "m2": ("LESSON", "KINDNESS")},
        ],
    ),
    # 03
    make_script(
        "see_countdown_timer",
        "What If You Could See Everyones Countdown Timer #shorts",
        "Glowing numbers float above every person you meet — until you look in a mirror and see what the timer actually counts. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "time", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // FLOATING NUMBERS", "narration": "What if glowing numbers... floated above everyone's head? Counting down — second by second.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "hourglass", "crowd": True, "counter": {"label": "TIME REMAINING", "from": 999999, "to": 412890, "duration": 2.0}, "hud_title": "TEMPORAL VISION", "hud_badge": "ONLINE", "m1": ("VISIBLE TO", "ONLY YOU"), "m2": ("ACCURACY", "EXACT")},
            {"stage": "STAGE 01 // DAY ONE", "narration": "On day one, you assume it's lifespan. You see a stranger with twelve minutes left — and pull them back from a speeding truck.", "pose": "shock", "emotion": "shocked", "prop": "warning", "counter": {"label": "SECONDS LEFT", "from": 720, "to": 14, "suffix": " S", "duration": 1.9}, "hud_title": "INTERVENTION", "hud_badge": "STAGE 01", "m1": ("TIMER JUMP", "+42 YRS"), "m2": ("OUTCOME", "SAVED")},
            {"stage": "STAGE 02 // MONTH ONE", "narration": "By month one, you become a silent guardian. Every crowd turns into a radar screen of fragile seconds.", "pose": "point_up", "emotion": "focused", "prop": "eye_allseeing", "crowd": True, "counter": {"label": "LIVES ALTERED", "from": 1, "to": 37, "duration": 1.9}, "hud_title": "GUARDIAN MODE", "hud_badge": "STAGE 02", "m1": ("STRESS", "HIGH"), "m2": ("SLEEP", "MINIMAL")},
            {"stage": "STAGE 03 // YEAR ONE", "narration": "After a year, the weight crushes you. Every laugh with your family feels shadowed by ticking digits overhead.", "pose": "idle_think", "emotion": "overwhelmed", "prop": "clock", "counter": {"label": "TIMERS TRACKED", "from": 50, "to": 84000, "scale": "log", "duration": 2.0}, "hud_title": "EMOTIONAL TAX", "hud_badge": "STAGE 03", "m1": ("PEACE", "12%"), "m2": ("ANXIETY", "SEVERE")},
            {"stage": "STAGE 04 // THE ANOMALY", "narration": "Then one morning... everyone in your entire city suddenly drops to the exact same number — three hours.", "pose": "levitate", "emotion": "shocked", "prop": "galaxy_orb", "crowd": True, "counter": {"label": "CITY COUNTDOWN", "from": 360000, "to": 10800, "suffix": " S", "duration": 2.1}, "hud_title": "GLOBAL SYNC", "hud_badge": "ANOMALY", "m1": ("MATCHING", "100%"), "m2": ("CAUSE", "UNKNOWN")},
            {"stage": "THE TWIST // THE MIRROR", "narration": "You race home and stare into the mirror... only to realize the timer never counted death — it counted how long until you would see them for the last time.", "pose": "overwhelmed", "emotion": "twist", "prop": "mirror_split", "counter": {"label": "YOUR DEPARTURE", "from": 180, "to": 0, "suffix": " MIN", "duration": 2.0}, "hud_title": "TRUE MEANING", "hud_badge": "REVEALED", "m1": ("TARGET", "YOU"), "m2": ("NOT THEM", "YOURSELF")},
            {"stage": "FINAL REALIZATION", "narration": "Every goodbye feels ordinary... right up until the clock hits zero.", "pose": "closeup_dramatic", "emotion": "overwhelmed", "prop": "hourglass", "counter": None, "hud_title": "FINAL LESSON", "hud_badge": "VALUE TIME", "m1": ("PRESENCE", "PRICELESS"), "m2": ("REGRET", "AVOIDABLE")},
        ],
    ),
    # 04
    make_script(
        "pause_time_for_everyone",
        "What If You Could Pause Time For Everyone Except Yourself #shorts",
        "Freezing the entire world sounds like ultimate freedom — until physics and human psychology reveal the hidden price. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "time", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // TIME FREEZE", "narration": "What if you snapped your fingers... and the entire universe froze — except for you?", "pose": "closeup_dramatic", "emotion": "curious", "prop": "clock", "counter": {"label": "WORLD SPEED", "from": 100, "to": 0, "suffix": "%", "duration": 1.8}, "hud_title": "TEMPORAL LOCK", "hud_badge": "FROZEN", "m1": ("EARTH", "PAUSED"), "m2": ("YOU", "FREE")},
            {"stage": "STAGE 01 // HOUR ONE", "narration": "In hour one, it is pure magic. Raindrops hang like diamonds. You walk straight through rush hour like a ghost.", "pose": "walk_forward", "emotion": "confident", "prop": "galaxy_orb", "crowd": True, "counter": {"label": "PAUSED HOURS", "from": 0, "to": 12, "suffix": " HR", "duration": 1.8}, "hud_title": "ABSOLUTE FREEDOM", "hud_badge": "STAGE 01", "m1": ("TRAFFIC", "ZERO"), "m2": ("DEADLINES", "NONE")},
            {"stage": "STAGE 02 // MONTH ONE", "narration": "By month one, you read entire libraries and master every skill — while the real world hasn't even blinked.", "pose": "point_up", "emotion": "smirk", "prop": "brain", "counter": {"label": "SKILLS LEARNED", "from": 1, "to": 28, "duration": 1.9}, "hud_title": "SILENT MASTERY", "hud_badge": "STAGE 02", "m1": ("REAL TIME", "0.00 S"), "m2": ("GROWTH", "EXPONENTIAL")},
            {"stage": "STAGE 03 // YEAR ONE", "narration": "After a paused year, you notice a subtle shift. Every time you freeze the world to avoid stress — your body keeps aging.", "pose": "idle_think", "emotion": "thinking", "prop": "hourglass", "counter": {"label": "EXTRA AGING", "from": 0, "to": 365, "suffix": " DAYS", "duration": 2.0}, "hud_title": "BIOLOGICAL COST", "hud_badge": "STAGE 03", "m1": ("YOUR CLOCK", "RUNNING"), "m2": ("FRIENDS", "UNCHANGED")},
            {"stage": "STAGE 04 // YEAR FIVE", "narration": "Five frozen years later... you unpause the room. Your friends look at your gray hair in shock — because to them, only one second passed.", "pose": "shock", "emotion": "shocked", "prop": "mirror_split", "crowd": True, "counter": {"label": "AGE GAP", "from": 0, "to": 14, "suffix": " YRS", "duration": 2.0}, "hud_title": "DESYNC ERROR", "hud_badge": "STAGE 04", "m1": ("ELAPSED", "1 SEC"), "m2": ("YOU AGED", "+14 YRS")},
            {"stage": "THE TWIST // ADDICTED TO SILENCE", "narration": "And the real trap? Real life starts feeling too loud and messy — so you keep pausing it, trading your entire youth for an empty statue garden.", "pose": "overwhelmed", "emotion": "twist", "prop": "warning", "crowd": True, "counter": {"label": "REAL MOMENTS", "from": 100, "to": 1, "suffix": "%", "duration": 2.0}, "hud_title": "ISOLATION LOOP", "hud_badge": "CRITICAL", "m1": ("ESCAPE", "ADDICTIVE"), "m2": ("LIFE LIVED", "ALONE")},
            {"stage": "FINAL REALIZATION", "narration": "Time only means something... when you share it with people who can move beside you.", "pose": "closeup_dramatic", "emotion": "overwhelmed", "prop": "clock", "counter": None, "hud_title": "FINAL TRUTH", "hud_badge": "UNPAUSE", "m1": ("CONTROL", "LONELY"), "m2": ("LIFE", "IN MOTION")},
        ],
    ),
    # 05
    make_script(
        "read_every_lie_instantly",
        "What If You Could Read Every Lie Instantly #shorts",
        "Spotting every lie with 100 percent accuracy turns you unstoppable — until you discover the tiny white lies holding society together. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "lies", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // LIE RADAR", "narration": "What if every time someone lied to you... a red alarm flashed in your mind? Never fooled again.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "eye_allseeing", "counter": {"label": "DETECTION RATE", "from": 54, "to": 100, "suffix": "%", "duration": 1.8}, "hud_title": "TRUTH FILTER", "hud_badge": "ENABLED", "m1": ("HUMAN AVG", "54%"), "m2": ("SUBJECT", "100%")},
            {"stage": "STAGE 01 // DAY ONE", "narration": "On day one, it is hilarious. Politicians on TV, car salesmen, slick coworkers — red alarms everywhere.", "pose": "confident", "emotion": "smirk", "prop": "bar_chart", "crowd": True, "counter": {"label": "LIES SPOTTED", "from": 0, "to": 214, "duration": 1.8}, "hud_title": "DAILY AUDIT", "hud_badge": "STAGE 01", "m1": ("SCAMS", "BLOCKED"), "m2": ("EDGE", "UNFAIR")},
            {"stage": "STAGE 02 // MONTH ONE", "narration": "Within a month, you crush negotiations and poker tables. Nobody can bluff you — ever.", "pose": "point_up", "emotion": "confident", "prop": "chess_king", "counter": {"label": "WIN STREAK", "from": 1, "to": 94, "suffix": "%", "duration": 1.9}, "hud_title": "NEGOTIATION GOD", "hud_badge": "STAGE 02", "m1": ("BLUFFS", "ZERO"), "m2": ("LEVERAGE", "MAX")},
            {"stage": "STAGE 03 // MONTH THREE", "narration": "Then... the alarm rings at home. 'I am fine.' Red. 'Great seeing you.' Red. 'I am not mad.' Red.", "pose": "idle_think", "emotion": "thinking", "prop": "warning", "crowd": True, "counter": {"label": "WHITE LIES DAILY", "from": 5, "to": 82, "duration": 1.9}, "hud_title": "SOCIAL GLUE", "hud_badge": "STAGE 03", "m1": ("POLITENESS", "EXPOSED"), "m2": ("COMFORT", "DROPPING")},
            {"stage": "STAGE 04 // YEAR ONE", "narration": "After one year, you realize humans tell small gentle lies out of kindness — to soften a brutal world.", "pose": "explain", "emotion": "overwhelmed", "prop": "mirror_split", "counter": {"label": "TRUST REMAINING", "from": 100, "to": 18, "suffix": "%", "duration": 2.0}, "hud_title": "PARANOIA INDEX", "hud_badge": "STAGE 04", "m1": ("INTIMACY", "FRAGILE"), "m2": ("OVERTHINKING", "MAX")},
            {"stage": "THE TWIST // YOUR OWN VOICE", "narration": "Then comes the chilling twist... one night you tell yourself, 'I am okay.' And for the first time — the alarm goes off inside your own head.", "pose": "overwhelmed", "emotion": "twist", "prop": "brain", "counter": {"label": "SELF DECEPTION", "from": 0, "to": 100, "suffix": "%", "duration": 2.0}, "hud_title": "INTERNAL ALERT", "hud_badge": "CRITICAL", "m1": ("SOURCE", "YOURSELF"), "m2": ("MASK", "SHATTERED")},
            {"stage": "FINAL REALIZATION", "narration": "The hardest lies to catch... were never the ones other people told you.", "pose": "closeup_dramatic", "emotion": "overwhelmed", "prop": "eye_allseeing", "counter": None, "hud_title": "FINAL TRUTH", "hud_badge": "HONESTY", "m1": ("HARDEST TRUTH", "WITHIN"), "m2": ("POWER", "HUMILITY")},
        ],
    ),
    # 06
    make_script(
        "same_day_ten_thousand_times",
        "What If You Lived The Same Day Ten Thousand Times #shorts",
        "Trapped in a 24-hour time loop for 27 years: here are the five psychological stages your mind actually goes through. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "timeloop", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // LOOP 0001", "narration": "What if you woke up tomorrow... and lived the exact same Tuesday — ten thousand times?", "pose": "closeup_dramatic", "emotion": "curious", "prop": "clock", "counter": {"label": "LOOP COUNT", "from": 1, "to": 10000, "scale": "log", "duration": 2.2}, "hud_title": "TEMPORAL LOOP", "hud_badge": "LOCKED", "m1": ("DURATION", "27.4 YRS"), "m2": ("DATE", "TUESDAY")},
            {"stage": "STAGE 01 // LOOP 10", "narration": "By loop ten, consequences disappear. You eat anything, speak fearlessly, and spend every dollar — because midnight erases it all.", "pose": "confident", "emotion": "smirk", "prop": "crown", "counter": {"label": "LOOP NUMBER", "from": 1, "to": 10, "duration": 1.7}, "hud_title": "ZERO CONSEQUENCE", "hud_badge": "STAGE 01", "m1": ("FEAR", "0%"), "m2": ("DOPAMINE", "PEAK")},
            {"stage": "STAGE 02 // LOOP 500", "narration": "By loop five hundred, pleasure turns numb. So you pivot to mastery — piano, languages, physics, martial arts.", "pose": "point_up", "emotion": "focused", "prop": "equations", "counter": {"label": "LOOP NUMBER", "from": 10, "to": 500, "scale": "log", "duration": 1.9}, "hud_title": "POLYMATHEMA", "hud_badge": "STAGE 02", "m1": ("SKILLS", "MASTERED"), "m2": ("BOREDOM", "RISING")},
            {"stage": "STAGE 03 // LOOP 3,000", "narration": "At loop three thousand, you memorize every stranger's heartbreak in town. You can script an entire café's conversation before it begins.", "pose": "explain", "emotion": "awe", "prop": "neural_web", "crowd": True, "counter": {"label": "LOOP NUMBER", "from": 500, "to": 3000, "scale": "log", "duration": 1.9}, "hud_title": "OMNISCIENCE", "hud_badge": "STAGE 03", "m1": ("SURPRISES", "ZERO"), "m2": ("EMPATHY", "DEEP")},
            {"stage": "STAGE 04 // LOOP 9,999", "narration": "By loop nine thousand... you stop trying to escape. You spend whole days just watching sunlight move across a wall.", "pose": "levitate", "emotion": "transcend", "prop": "hourglass", "counter": {"label": "LOOP NUMBER", "from": 3000, "to": 9999, "duration": 2.0}, "hud_title": "EGO SURRENDER", "hud_badge": "STAGE 04", "m1": ("ATTACHMENT", "GONE"), "m2": ("STILLNESS", "TOTAL")},
            {"stage": "THE TWIST // WEDNESDAY", "narration": "Then on loop ten thousand and one... the clock hits Wednesday. And instead of joy — pure terror hits you, because now every single mistake is permanent again.", "pose": "overwhelmed", "emotion": "twist", "prop": "warning", "counter": {"label": "DO-OVERS LEFT", "from": 10000, "to": 0, "duration": 2.0}, "hud_title": "LOOP BROKEN", "hud_badge": "PERMANENT", "m1": ("NEW DAY", "WEDNESDAY"), "m2": ("STAKES", "REAL")},
            {"stage": "FINAL REALIZATION", "narration": "Most people don't need a time loop... to live the exact same day ten thousand times.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "mirror_split", "counter": None, "hud_title": "WAKE UP", "hud_badge": "BREAK LOOP", "m1": ("ROUTINE", "TRAP"), "m2": ("CHOICE", "TODAY")},
        ],
    ),
    # 07
    make_script(
        "feel_zero_physical_pain",
        "What If You Could Feel Zero Physical Pain #shorts",
        "Turning off pain forever sounds invincible — until you learn what actually happens to people born with zero pain signals. #shorts #psychology #whatif #science",
        ["shorts", "psychology", "whatif", "science", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // PAIN OFF", "narration": "What if your nervous system... deleted pain forever? No headaches. No soreness. No agony.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "brain", "counter": {"label": "PAIN SIGNALS", "from": 100, "to": 0, "suffix": "%", "duration": 1.8}, "hud_title": "NOCICEPTOR MUTE", "hud_badge": "ACTIVE", "m1": ("DISCOMFORT", "ZERO"), "m2": ("FEELING", "INVINCIBLE")},
            {"stage": "STAGE 01 // DAY ONE", "narration": "On day one, you feel superhuman. You push past every gym limit — lifting heavier than your muscles ever allowed.", "pose": "confident", "emotion": "smirk", "prop": "bar_chart", "counter": {"label": "WORKOUT OUTPUT", "from": 100, "to": 280, "suffix": "%", "duration": 1.8}, "hud_title": "LIMITER REMOVED", "hud_badge": "STAGE 01", "m1": ("FATIGUE", "MASKED"), "m2": ("STRAIN", "SILENT")},
            {"stage": "STAGE 02 // WEEK ONE", "narration": "By week one, tiny dangers sneak past you. You burn your palm on a pan — and only notice from the smell.", "pose": "shock", "emotion": "shocked", "prop": "warning", "counter": {"label": "UNNOTICED INJURIES", "from": 0, "to": 14, "duration": 1.8}, "hud_title": "ALARM DISABLED", "hud_badge": "STAGE 02", "m1": ("REFLEX", "OFFLINE"), "m2": ("DAMAGE", "HIDDEN")},
            {"stage": "STAGE 03 // MONTH ONE", "narration": "Within a month, you stop shifting posture in your sleep. Your joints grind silently — without a single warning signal.", "pose": "explain", "emotion": "focused", "prop": "maze", "counter": {"label": "JOINT WEAR", "from": 10, "to": 340, "suffix": "%", "duration": 1.9}, "hud_title": "SILENT EROSION", "hud_badge": "STAGE 03", "m1": ("MICRO-TEARS", "RISING"), "m2": ("WARNINGS", "NONE")},
            {"stage": "STAGE 04 // YEAR ONE", "narration": "After one year, you live like a bomb disposal tech — checking your own body in the mirror every hour for hidden fractures.", "pose": "idle_think", "emotion": "overwhelmed", "prop": "eye_allseeing", "counter": {"label": "DAILY SELF-CHECKS", "from": 0, "to": 24, "duration": 1.9}, "hud_title": "MANUAL SURVIVAL", "hud_badge": "STAGE 04", "m1": ("PARANOIA", "HIGH"), "m2": ("FREEDOM", "GONE")},
            {"stage": "THE TWIST // THE BODYGUARD", "narration": "Then you realize the truth... pain was never your enemy. It was the most loyal bodyguard you ever had — screaming so you would stay alive.", "pose": "overwhelmed", "emotion": "twist", "prop": "mirror_split", "counter": {"label": "SURVIVAL SYSTEM", "from": 0, "to": 100, "suffix": "%", "duration": 2.0}, "hud_title": "BIOLOGICAL TRUTH", "hud_badge": "REVEALED", "m1": ("PAIN ROLE", "PROTECTOR"), "m2": ("WITHOUT IT", "FRAGILE")},
            {"stage": "FINAL REALIZATION", "narration": "Sometimes the things that hurt the most... are the exact alarms keeping you whole.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "brain", "counter": None, "hud_title": "FINAL INSIGHT", "hud_badge": "RESPECT", "m1": ("SIGNAL", "VITAL"), "m2": ("LESSON", "LISTEN")},
        ],
    ),
    # 08
    make_script(
        "money_disappeared_tonight",
        "What If Money Disappeared From Earth Tonight #shorts",
        "Every bank balance, bill, and coin vanishes at midnight — here is how human psychology rebuilds power in 30 days. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "money", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // ZERO BALANCE", "narration": "What if every dollar on Earth... vanished at midnight? Bank screens blank. Cash turned to dust.", "pose": "closeup_dramatic", "emotion": "shocked", "prop": "bar_chart", "counter": {"label": "GLOBAL WEALTH", "from": 450000000, "to": 0, "prefix": "$", "duration": 2.0}, "hud_title": "ECONOMIC RESET", "hud_badge": "ZEROED", "m1": ("BANKS", "EMPTY"), "m2": ("DEBT", "ERASED")},
            {"stage": "STAGE 01 // HOUR SIX", "narration": "By six AM, celebration turns to confusion. Nobody shows up to deliver groceries — because why work for nothing?", "pose": "explain", "emotion": "thinking", "prop": "clock", "crowd": True, "counter": {"label": "STORES OPEN", "from": 100, "to": 12, "suffix": "%", "duration": 1.8}, "hud_title": "SUPPLY FREEZE", "hud_badge": "STAGE 01", "m1": ("TRUCKS", "PARKED"), "m2": ("SHELVES", "EMPTYING")},
            {"stage": "STAGE 02 // DAY THREE", "narration": "On day three, the old billionaires lose everything. Suddenly, a mechanic or a farmer holds more power than a CEO.", "pose": "confident", "emotion": "focused", "prop": "crown", "crowd": True, "counter": {"label": "SKILL VALUE", "from": 100, "to": 1200, "suffix": "%", "duration": 1.9}, "hud_title": "STATUS FLIP", "hud_badge": "STAGE 02", "m1": ("USEFUL SKILLS", "KING"), "m2": ("STATUS", "REWRITTEN")},
            {"stage": "STAGE 03 // DAY TEN", "narration": "By day ten, pure barter breaks down. Try trading a haircut for electricity — and everyone realizes why currency was invented.", "pose": "idle_think", "emotion": "curious", "prop": "maze", "counter": {"label": "BARTER FRICTION", "from": 10, "to": 96, "suffix": "%", "duration": 1.9}, "hud_title": "COORDINATION WALL", "hud_badge": "STAGE 03", "m1": ("TRADES", "STALLED"), "m2": ("TRUST", "LOCAL ONLY")},
            {"stage": "STAGE 04 // DAY TWENTY", "narration": "By day twenty... people start trading coffee beans, battery packs, and favors — inventing a brand-new currency without even noticing.", "pose": "point_up", "emotion": "awe", "prop": "neural_web", "crowd": True, "counter": {"label": "NEW CURRENCIES", "from": 0, "to": 1400, "scale": "log", "duration": 2.0}, "hud_title": "EMERGENT MONEY", "hud_badge": "STAGE 04", "m1": ("TOKENS", "REBORN"), "m2": ("MARKETS", "RESTARTING")},
            {"stage": "THE TWIST // WHAT MONEY REALLY IS", "narration": "Here is the twist... within thirty days, money returns under a new name — because money was never paper. It was stored human trust.", "pose": "levitate", "emotion": "transcend", "prop": "galaxy_orb", "counter": {"label": "SYSTEM REBUILD", "from": 0, "to": 100, "suffix": "%", "duration": 2.0}, "hud_title": "PSYCHOLOGY OF VALUE", "hud_badge": "REVEALED", "m1": ("PAPER", "ILLUSION"), "m2": ("REAL ENGINE", "TRUST")},
            {"stage": "FINAL REALIZATION", "narration": "Erase every coin on Earth... and humanity will reinvent it before the month ends.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "mirror_split", "counter": None, "hud_title": "FINAL INSIGHT", "hud_badge": "HUMAN NATURE", "m1": ("CURRENCY", "INEVITABLE"), "m2": ("VALUE", "USEFULNESS")},
        ],
    ),
    # 09
    make_script(
        "edit_your_own_memories",
        "What If You Could Edit Your Own Memories #shorts",
        "Deleting cringe moments and heartbreak feels liberating — until you check how much of your real self is left. #shorts #psychology #whatif #memory",
        ["shorts", "psychology", "whatif", "memory", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // MEMORY EDITOR", "narration": "What if your brain had a delete button... for any memory you hated? Click — and it never happened.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "brain", "counter": {"label": "PAINFUL MEMORIES", "from": 4200, "to": 0, "duration": 2.0}, "hud_title": "NEURAL EDITOR", "hud_badge": "READY", "m1": ("ERASE", "INSTANT"), "m2": ("REGRET", "OPTIONAL")},
            {"stage": "STAGE 01 // WEEK ONE", "narration": "In week one, you wipe every awkward conversation from middle school. For the first time — your mind goes quiet at night.", "pose": "confident", "emotion": "smirk", "prop": "lock_unlock", "counter": {"label": "FILES DELETED", "from": 0, "to": 85, "duration": 1.8}, "hud_title": "CRINGE PURGE", "hud_badge": "STAGE 01", "m1": ("SHAME", "GONE"), "m2": ("SLEEP", "PEACEFUL")},
            {"stage": "STAGE 02 // MONTH ONE", "narration": "By month one, you erase a brutal heartbreak. You wake up smiling — completely forgetting why you ever cried.", "pose": "explain", "emotion": "confident", "prop": "neural_web", "counter": {"label": "STRESS LEVEL", "from": 88, "to": 14, "suffix": "%", "duration": 1.8}, "hud_title": "EMOTIONAL CLEANSE", "hud_badge": "STAGE 02", "m1": ("PAIN", "REMOVED"), "m2": ("MOOD", "EUPHORIC")},
            {"stage": "STAGE 03 // MONTH SIX", "narration": "Six months later, you walk straight back into the exact same toxic trap — because you deleted the lesson along with the hurt.", "pose": "shock", "emotion": "shocked", "prop": "maze", "counter": {"label": "REPEATED MISTAKES", "from": 0, "to": 19, "duration": 1.9}, "hud_title": "WISDOM LOSS", "hud_badge": "STAGE 03", "m1": ("RED FLAGS", "MISSED"), "m2": ("CYCLE", "REPEATING")},
            {"stage": "STAGE 04 // YEAR TWO", "narration": "By year two... you edit out every failure, flaw, and hard day. Your past looks like a highlight reel — completely fake.", "pose": "levitate", "emotion": "awe", "prop": "crown", "counter": {"label": "ORIGINAL SELF", "from": 100, "to": 22, "suffix": "%", "duration": 2.0}, "hud_title": "SYNTHETIC PAST", "hud_badge": "STAGE 04", "m1": ("HAPPINESS", "CURATED"), "m2": ("IDENTITY", "HOLLOW")},
            {"stage": "THE TWIST // THE STRANGER", "narration": "Then comes the terrifying twist... you open your edit log and see you already deleted your own name from this machine — three times before.", "pose": "overwhelmed", "emotion": "twist", "prop": "warning", "counter": {"label": "PRIOR WIPES", "from": 0, "to": 4, "duration": 1.9}, "hud_title": "LOG CORRUPTION", "hud_badge": "CRITICAL", "m1": ("HISTORY", "ALTERED"), "m2": ("WHO ARE YOU", "UNKNOWN")},
            {"stage": "FINAL REALIZATION", "narration": "Your scars aren't glitches in your story... They are the chapters that made you wise.", "pose": "closeup_dramatic", "emotion": "overwhelmed", "prop": "mirror_split", "counter": None, "hud_title": "FINAL TRUTH", "hud_badge": "KEEP SCARS", "m1": ("PERFECTION", "EMPTY"), "m2": ("GROWTH", "EARNED")},
        ],
    ),
    # 10
    make_script(
        "never_aged_past_twenty_five",
        "What If You Never Aged Past Twenty Five #shorts",
        "Biological immortality at 25 looks like a dream — until century three reveals what time actually does to the human mind. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "immortality", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // AGE LOCKED", "narration": "What if your body froze at twenty-five... forever? Peak strength. Zero aging. Endless centuries.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "hourglass", "counter": {"label": "BIOLOGICAL AGE", "from": 25, "to": 25, "suffix": " YRS", "duration": 1.6}, "hud_title": "TELOMERE LOCK", "hud_badge": "IMMORTAL", "m1": ("CELL DECAY", "0.00%"), "m2": ("LIFESPAN", "INFINITE")},
            {"stage": "STAGE 01 // YEAR 50", "narration": "In your first fifty years, compound interest makes you quietly wealthy. You travel every continent — without ever rushing.", "pose": "confident", "emotion": "smirk", "prop": "bar_chart", "counter": {"label": "YEARS LIVED", "from": 25, "to": 75, "suffix": " YRS", "duration": 1.8}, "hud_title": "GOLDEN ERA", "hud_badge": "STAGE 01", "m1": ("ENERGY", "100%"), "m2": ("WEALTH", "COMPOUNDING")},
            {"stage": "STAGE 02 // YEAR 120", "narration": "By year one hundred twenty, you start changing identities every decade — because people notice you never get a wrinkle.", "pose": "walk_forward", "emotion": "focused", "prop": "lock_unlock", "crowd": True, "counter": {"label": "IDENTITIES USED", "from": 1, "to": 9, "duration": 1.9}, "hud_title": "SHADOW LIFE", "hud_badge": "STAGE 02", "m1": ("SECRECY", "MANDATORY"), "m2": ("ROOTS", "TEMPORARY")},
            {"stage": "STAGE 03 // YEAR 300", "narration": "At year three hundred, decades start feeling like weekends. You watch cities rise and crumble — like sandcastles.", "pose": "point_up", "emotion": "awe", "prop": "clock", "counter": {"label": "YEARS LIVED", "from": 75, "to": 300, "suffix": " YRS", "duration": 2.0}, "hud_title": "TIME COMPRESSION", "hud_badge": "STAGE 03", "m1": ("1 DECADE", "FEELS LIKE 1 YR"), "m2": ("NOVELTY", "FADING")},
            {"stage": "STAGE 04 // YEAR 1,000", "narration": "By year one thousand... your brain hits its memory ceiling. To remember today, you forget your mother's face.", "pose": "levitate", "emotion": "overwhelmed", "prop": "brain", "counter": {"label": "STORAGE CAPACITY", "from": 20, "to": 100, "suffix": "%", "duration": 2.0}, "hud_title": "NEURAL OVERFLOW", "hud_badge": "STAGE 04", "m1": ("OLD MEMORIES", "OVERWRITTEN"), "m2": ("ATTACHMENT", "PAINFUL")},
            {"stage": "THE TWIST // THE URGENCY", "narration": "And here is the twist... without an ending, nothing feels urgent. You put off love, art, and joy until 'next century' — until you stop living altogether.", "pose": "overwhelmed", "emotion": "twist", "prop": "warning", "crowd": True, "counter": {"label": "URGENCY INDEX", "from": 100, "to": 0, "suffix": "%", "duration": 2.0}, "hud_title": "PARALYSIS OF FOREVER", "hud_badge": "CRITICAL", "m1": ("TOMORROWS", "INFINITE"), "m2": ("MEANING", "DILUTED")},
            {"stage": "FINAL REALIZATION", "narration": "Life isn't precious despite being short... It is precious because it ends.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "hourglass", "counter": None, "hud_title": "FINAL INSIGHT", "hud_badge": "MORTALITY", "m1": ("SCARCITY", "VALUE"), "m2": ("TODAY", "MATTERS")},
        ],
    ),
    # 11
    make_script(
        "last_human_on_earth",
        "What If You Were The Last Human On Earth #shorts",
        "Eight billion people vanish overnight — here is what happens to Earth and your mind from day one to year ten. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "survival", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // POPULATION ONE", "narration": "What if you woke up tomorrow... and eight billion people were simply gone? Just you — and total silence.", "pose": "closeup_dramatic", "emotion": "shocked", "prop": "galaxy_orb", "counter": {"label": "HUMANS LEFT", "from": 8100000000, "to": 1, "duration": 2.1}, "hud_title": "GLOBAL VANISHING", "hud_badge": "SOLE SURVIVOR", "m1": ("POPULATION", "1"), "m2": ("NOISE", "0 DB")},
            {"stage": "STAGE 01 // DAY ONE", "narration": "On day one, it feels surreal. You drive a supercar down an empty highway — and sleep in a penthouse.", "pose": "walk_forward", "emotion": "curious", "prop": "crown", "counter": {"label": "DAYS ALONE", "from": 0, "to": 1, "suffix": " DAY", "duration": 1.6}, "hud_title": "OPEN WORLD", "hud_badge": "STAGE 01", "m1": ("RULES", "NONE"), "m2": ("POWER GRID", "STABLE")},
            {"stage": "STAGE 02 // WEEK ONE", "narration": "By day seven, the power grid collapses. Cities plunge into pitch black — and the night sky explodes with stars.", "pose": "point_up", "emotion": "awe", "prop": "clock", "counter": {"label": "CITIES LIT", "from": 100, "to": 0, "suffix": "%", "duration": 1.9}, "hud_title": "GLOBAL BLACKOUT", "hud_badge": "STAGE 02", "m1": ("INTERNET", "DEAD"), "m2": ("STARS", "VISIBLE")},
            {"stage": "STAGE 03 // MONTH THREE", "narration": "By month three, nature storms back. Deer wander through shopping malls — and you start talking out loud just to hear a voice.", "pose": "explain", "emotion": "thinking", "prop": "maze", "counter": {"label": "DAYS ALONE", "from": 7, "to": 90, "suffix": " DAYS", "duration": 1.9}, "hud_title": "SOLITUDE SHIFT", "hud_badge": "STAGE 03", "m1": ("WILDLIFE", "SURGING"), "m2": ("SPEECH", "FADING")},
            {"stage": "STAGE 04 // YEAR TWO", "narration": "After two years, you leave radios broadcasting on every frequency... just in case one person is still listening.", "pose": "idle_think", "emotion": "overwhelmed", "prop": "neural_web", "counter": {"label": "REPLIES RECEIVED", "from": 0, "to": 0, "duration": 1.6}, "hud_title": "SIGNAL SEARCH", "hud_badge": "STAGE 04", "m1": ("BROADCAST", "ACTIVE"), "m2": ("STATIC", "ENDLESS")},
            {"stage": "THE TWIST // THE KNOCK", "narration": "Then on year five... you finally hear a knock at your door. And you realize — the scariest thing wasn't being alone. It's wondering what is knocking.", "pose": "shock", "emotion": "twist", "prop": "warning", "counter": {"label": "UNKNOWN CONTACT", "from": 0, "to": 1, "duration": 1.8}, "hud_title": "ANOMALY DETECTED", "hud_badge": "CRITICAL", "m1": ("HUMANS", "1?"), "m2": ("DOOR", "KNOCKING")},
            {"stage": "FINAL REALIZATION", "narration": "We complain about crowded rooms... until the day the room goes silent forever.", "pose": "closeup_dramatic", "emotion": "overwhelmed", "prop": "mirror_split", "counter": None, "hud_title": "FINAL THOUGHT", "hud_badge": "CONNECTION", "m1": ("LUXURY", "WORTHLESS"), "m2": ("NEED", "PEOPLE")},
        ],
    ),
    # 12
    make_script(
        "see_ten_seconds_future",
        "What If You Could See Ten Seconds Into The Future #shorts",
        "Ten seconds of foresight makes you untouchable in combat, trading, and life — until one ten-second vision changes everything. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "future", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // +10 SECONDS", "narration": "What if your eyes... always saw ten seconds ahead of reality? Just ten seconds — nothing more.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "eye_allseeing", "counter": {"label": "FORESIGHT WINDOW", "from": 0, "to": 10, "suffix": " SEC", "duration": 1.8}, "hud_title": "PRECOGNITION", "hud_badge": "ONLINE", "m1": ("OFFSET", "+10.0 S"), "m2": ("CLARITY", "100%")},
            {"stage": "STAGE 01 // DAY ONE", "narration": "On day one, you are untouchable. You dodge spilled coffee, catch falling glass, and ace every awkward greeting.", "pose": "confident", "emotion": "smirk", "prop": "clock", "counter": {"label": "REFLEX EDGE", "from": 1, "to": 50, "suffix": "×", "duration": 1.8}, "hud_title": "ZERO ACCIDENTS", "hud_badge": "STAGE 01", "m1": ("MISTAKES", "ZERO"), "m2": ("CHARISMA", "EFFORTLESS")},
            {"stage": "STAGE 02 // WEEK TWO", "narration": "By week two, you dominate fast markets and roulette wheels. Ten seconds is an eternity when millions move in milliseconds.", "pose": "point_up", "emotion": "focused", "prop": "bar_chart", "counter": {"label": "WIN PROBABILITY", "from": 50, "to": 99, "suffix": "%", "duration": 1.9}, "hud_title": "MARKET ORACLE", "hud_badge": "STAGE 02", "m1": ("LOSSES", "NONE"), "m2": ("WEALTH", "EXPLODING")},
            {"stage": "STAGE 03 // MONTH TWO", "narration": "In month two, conversations feel weirdly fake. You hear every punchline ten seconds early — so you never genuinely laugh again.", "pose": "idle_think", "emotion": "thinking", "prop": "mirror_split", "crowd": True, "counter": {"label": "GENUINE SURPRISES", "from": 100, "to": 0, "suffix": "%", "duration": 1.9}, "hud_title": "SPOILER EFFECT", "hud_badge": "STAGE 03", "m1": ("HUMOR", "DEAD"), "m2": ("PRESENCE", "SPLIT")},
            {"stage": "STAGE 04 // YEAR ONE", "narration": "After a year, your brain splits in two — half living right now, half reacting to a future that constantly rewrites itself.", "pose": "levitate", "emotion": "overwhelmed", "prop": "neural_web", "counter": {"label": "TIMELINE BRANCHES", "from": 1, "to": 8400, "scale": "log", "duration": 2.0}, "hud_title": "FEEDBACK LOOP", "hud_badge": "STAGE 04", "m1": ("VERTIGO", "SEVERE"), "m2": ("NOW", "BLURRED")},
            {"stage": "THE TWIST // THE TEN-SECOND WALL", "narration": "Then comes the chilling moment... you look ten seconds ahead — and see pure black. No matter which door you take, ten seconds from now never changes.", "pose": "overwhelmed", "emotion": "twist", "prop": "warning", "counter": {"label": "SECONDS LEFT", "from": 10, "to": 0, "suffix": " S", "duration": 2.0}, "hud_title": "FIXED POINT", "hud_badge": "CRITICAL", "m1": ("ALT PATHS", "0"), "m2": ("VISION", "BLANK")},
            {"stage": "FINAL REALIZATION", "narration": "Knowing what comes next... only robs you of living in the second you already have.", "pose": "closeup_dramatic", "emotion": "overwhelmed", "prop": "hourglass", "counter": None, "hud_title": "FINAL LESSON", "hud_badge": "STAY PRESENT", "m1": ("FUTURE", "ANXIETY"), "m2": ("NOW", "REAL")},
        ],
    ),
    # 13
    make_script(
        "brain_100x_speed",
        "What If Your Brain Ran At One Hundred Times Speed #shorts",
        "Thinking 100x faster turns a single second into nearly two minutes — until waiting for the world drives you to the edge. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "brain", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // 100× OVERCLOCK", "narration": "What if your brain suddenly ran... one hundred times faster than every other human? One real second — feels like nearly two minutes.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "brain", "counter": {"label": "COGNITIVE CLOCK", "from": 1, "to": 100, "suffix": "×", "duration": 2.0}, "hud_title": "NEURAL OVERCLOCK", "hud_badge": "100× SPEED", "m1": ("1 REAL SEC", "100 SUBJ SEC"), "m2": ("REFLEX", "GODLIKE")},
            {"stage": "STAGE 01 // MINUTE ONE", "narration": "In minute one, a falling mug freezes in midair. You casually plan three moves, step around it, and catch it with one finger.", "pose": "confident", "emotion": "smirk", "prop": "clock", "counter": {"label": "REACTION TIME", "from": 250, "to": 2, "suffix": " MS", "duration": 1.8}, "hud_title": "BULLET TIME", "hud_badge": "STAGE 01", "m1": ("GRAVITY", "CRAWLING"), "m2": ("PRECISION", "100%")},
            {"stage": "STAGE 02 // DAY ONE", "narration": "During an exam or chess game, you have subjective hours to think through every single move — before your opponent even blinks.", "pose": "point_up", "emotion": "focused", "prop": "chess_king", "counter": {"label": "MOVES ANALYZED", "from": 10, "to": 50000, "scale": "log", "duration": 1.9}, "hud_title": "TACTICAL EDGE", "hud_badge": "STAGE 02", "m1": ("GENIUS", "INSTANT"), "m2": ("OPPONENTS", "FROZEN")},
            {"stage": "STAGE 03 // WEEK ONE", "narration": "Then... you try talking to your best friend. A single sentence takes ten excruciating subjective minutes to finish.", "pose": "idle_think", "emotion": "overwhelmed", "prop": "hourglass", "crowd": True, "counter": {"label": "1 SENTENCE WAIT", "from": 3, "to": 300, "suffix": " SEC", "duration": 1.9}, "hud_title": "SPEECH LAG", "hud_badge": "STAGE 03", "m1": ("PATIENCE", "DRAINED"), "m2": ("VOICE", "DRAGGED")},
            {"stage": "STAGE 04 // MONTH ONE", "narration": "By month one, a red traffic light feels like a three-hour prison sentence. Even your own body feels painfully slow to obey.", "pose": "levitate", "emotion": "intense", "prop": "equations", "counter": {"label": "SUBJECTIVE YEARS", "from": 0, "to": 8, "suffix": " YRS", "duration": 2.0}, "hud_title": "HARDWARE MISMATCH", "hud_badge": "STAGE 04", "m1": ("MIND", "100×"), "m2": ("MUSCLES", "1×")},
            {"stage": "THE TWIST // ONE REAL YEAR", "narration": "Here is the terrifying twist... in a single calendar year, you experience an entire century inside your head — trapped in a world moving through concrete.", "pose": "overwhelmed", "emotion": "twist", "prop": "warning", "crowd": True, "counter": {"label": "SUBJECTIVE AGE", "from": 25, "to": 125, "suffix": " YRS", "duration": 2.0}, "hud_title": "TEMPORAL PRISON", "hud_badge": "CRITICAL", "m1": ("REAL TIME", "1 YEAR"), "m2": ("MIND TIME", "100 YEARS")},
            {"stage": "FINAL REALIZATION", "narration": "Moving faster than everyone else... only turns the whole world into a waiting room.", "pose": "closeup_dramatic", "emotion": "overwhelmed", "prop": "clock", "counter": None, "hud_title": "FINAL TRUTH", "hud_badge": "SLOW DOWN", "m1": ("SPEED", "ISOLATION"), "m2": ("PEACE", "RHYTHM")},
        ],
    ),
    # 14
    make_script(
        "switch_bodies_one_hour",
        "What If You Could Switch Bodies With Anyone For An Hour #shorts",
        "Stepping into billionaires, athletes, and celebrities for 60 minutes changes everything — until you switch with the person you envied most. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "empathy", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // BODY SWAP", "narration": "What if you could step into anyone's body... for one full hour a day? Feel their life from the inside.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "mirror_split", "counter": {"label": "SWAP WINDOW", "from": 0, "to": 60, "suffix": " MIN", "duration": 1.8}, "hud_title": "CONSCIOUSNESS LINK", "hud_badge": "READY", "m1": ("TARGETS", "8.1 BILLION"), "m2": ("DURATION", "1 HOUR")},
            {"stage": "STAGE 01 // SWAP 01", "narration": "First, you pick a pro athlete mid-game. You feel impossible speed, roaring stadiums, and razor-sharp reflexes.", "pose": "walk_forward", "emotion": "confident", "prop": "crown", "counter": {"label": "ADRENALINE", "from": 40, "to": 100, "suffix": "%", "duration": 1.8}, "hud_title": "PEAK ATHLETE", "hud_badge": "STAGE 01", "m1": ("STRENGTH", "ELITE"), "m2": ("SORENESS", "SHOCKING")},
            {"stage": "STAGE 02 // SWAP 05", "narration": "Next, you swap with a billionaire on a private jet. Then their phone buzzes — forty-two crises, zero real friends.", "pose": "explain", "emotion": "thinking", "prop": "bar_chart", "counter": {"label": "STRESS ALERTS", "from": 0, "to": 42, "duration": 1.8}, "hud_title": "BILLIONAIRE POV", "hud_badge": "STAGE 02", "m1": ("NET WORTH", "$4.2B"), "m2": ("PEACE", "11%")},
            {"stage": "STAGE 03 // SWAP 20", "narration": "By swap twenty, envy starts melting. Every 'perfect' life you enter carries invisible back pain, grief, or quiet fear.", "pose": "idle_think", "emotion": "awe", "prop": "eye_allseeing", "crowd": True, "counter": {"label": "ENVY LEVEL", "from": 95, "to": 18, "suffix": "%", "duration": 1.9}, "hud_title": "ILLUSION BROKEN", "hud_badge": "STAGE 03", "m1": ("FILTERS", "REMOVED"), "m2": ("EMPATHY", "SURGING")},
            {"stage": "STAGE 04 // SWAP 50", "narration": "Then you swap with a stranger laughing at a tiny coffee shop. Almost no money — yet their chest feels strangely light and warm.", "pose": "levitate", "emotion": "transcend", "prop": "galaxy_orb", "counter": {"label": "INNER PEACE", "from": 22, "to": 96, "suffix": "%", "duration": 2.0}, "hud_title": "QUIET RICHNESS", "hud_badge": "STAGE 04", "m1": ("STATUS", "LOW"), "m2": ("CONTENTMENT", "MAX")},
            {"stage": "THE TWIST // BACK HOME", "narration": "And the twist? When the hour ends and you snap back into your own body — you realize someone else was inside your life too... and they didn't want to leave.", "pose": "shock", "emotion": "twist", "prop": "warning", "counter": {"label": "GRATITUDE SHIFT", "from": 10, "to": 100, "suffix": "%", "duration": 2.0}, "hud_title": "PERSPECTIVE FLIP", "hud_badge": "TWIST", "m1": ("YOUR LIFE", "UNDERRATED"), "m2": ("GRASS", "SAME GREEN")},
            {"stage": "FINAL REALIZATION", "narration": "You only envy other people's lives... because you never have to carry their invisible weight.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "mirror_split", "counter": None, "hud_title": "FINAL TRUTH", "hud_badge": "OWN YOURS", "m1": ("COMPARISON", "BLIND"), "m2": ("VALUE", "ALREADY HERE")},
        ],
    ),
    # 15
    make_script(
        "every_dream_came_true",
        "What If Every Dream You Had Came True #shorts",
        "Waking up to your actual dreams manifesting in real life starts magical — until your subconscious reveals what it hides at 3 AM. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "dreams", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // DREAM MANIFEST", "narration": "What if every dream you had at night... became physically real the moment you woke up?", "pose": "closeup_dramatic", "emotion": "curious", "prop": "galaxy_orb", "counter": {"label": "DREAM SYNC", "from": 0, "to": 100, "suffix": "%", "duration": 1.8}, "hud_title": "REM MATERIALIZER", "hud_badge": "ACTIVE", "m1": ("FANTASY", "REAL"), "m2": ("FILTER", "NONE")},
            {"stage": "STAGE 01 // NIGHT ONE", "narration": "On night one, you dream of a penthouse overlooking the ocean. You wake up — and hear real waves outside your window.", "pose": "confident", "emotion": "awe", "prop": "crown", "counter": {"label": "WISHES GRANTED", "from": 0, "to": 1, "duration": 1.6}, "hud_title": "LUCID REWARD", "hud_badge": "STAGE 01", "m1": ("REALITY", "UPGRADED"), "m2": ("CONTROL", "EASY?")},
            {"stage": "STAGE 02 // NIGHT FIVE", "narration": "By night five, weird fragments slip through. Your dog starts speaking fluent French — and your hallway has no doors.", "pose": "idle_think", "emotion": "thinking", "prop": "maze", "counter": {"label": "ANOMALIES", "from": 1, "to": 18, "duration": 1.8}, "hud_title": "SUBCONSCIOUS LEAK", "hud_badge": "STAGE 02", "m1": ("LOGIC", "BENDING"), "m2": ("CHAOS", "RISING")},
            {"stage": "STAGE 03 // NIGHT TWELVE", "narration": "On night twelve, you try forcing happy thoughts before bed. But anxiety hates commands — and your heart starts racing.", "pose": "explain", "emotion": "overwhelmed", "prop": "brain", "counter": {"label": "STRESS SPIKE", "from": 20, "to": 92, "suffix": "%", "duration": 1.9}, "hud_title": "LUCID FAILURE", "hud_badge": "STAGE 03", "m1": ("FEAR OF SLEEP", "HIGH"), "m2": ("REM", "INCOMING")},
            {"stage": "STAGE 04 // 3 AM NIGHTMARE", "narration": "At three AM... you finally pass out from exhaustion. And your brain plays the one nightmare you spent your whole life hiding from.", "pose": "shock", "emotion": "shocked", "prop": "warning", "counter": {"label": "NIGHTMARE LOAD", "from": 0, "to": 100, "suffix": "%", "duration": 2.0}, "hud_title": "SHADOW REALM", "hud_badge": "BREACH", "m1": ("CONTAINMENT", "FAILED"), "m2": ("ALARM", "ACTIVE")},
            {"stage": "THE TWIST // THE SAFE SANDBOX", "narration": "Then you wake up sweating and realize... dreams aren't broken wishes. They are your brain's private simulator — letting you face fear safely before morning.", "pose": "overwhelmed", "emotion": "twist", "prop": "eye_allseeing", "counter": {"label": "THREAT REHEARSAL", "from": 0, "to": 100, "suffix": "%", "duration": 2.0}, "hud_title": "DREAM SCIENCE", "hud_badge": "REVEALED", "m1": ("PURPOSE", "TRAINING"), "m2": ("WALL", "PROTECTIVE")},
            {"stage": "FINAL REALIZATION", "narration": "Thank goodness dreams stay inside your head... because reality was never built for an unfiltered subconscious.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "mirror_split", "counter": None, "hud_title": "FINAL TRUTH", "hud_badge": "BOUNDARY", "m1": ("IMAGINATION", "WILD"), "m2": ("REALITY", "EARNED")},
        ],
    ),
    # 16
    make_script(
        "never_feel_fear_again",
        "What If You Could Never Feel Fear Again #shorts",
        "Switching off your amygdala makes you completely fearless — until you discover the dark downside of having zero hesitation. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "fear", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // ZERO FEAR", "narration": "What if your brain switched off fear... completely? No stage fright. No rejection terror. No panic.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "brain", "counter": {"label": "FEAR RESPONSE", "from": 100, "to": 0, "suffix": "%", "duration": 1.8}, "hud_title": "AMYGDALA MUTE", "hud_badge": "FEARLESS", "m1": ("HESITATION", "0.0 S"), "m2": ("HEARTBEAT", "CALM")},
            {"stage": "STAGE 01 // WEEK ONE", "narration": "In week one, your life explodes upward. You ask for the promotion, launch the business, and speak to crowds without sweating.", "pose": "confident", "emotion": "smirk", "prop": "bar_chart", "crowd": True, "counter": {"label": "OPPORTUNITIES WON", "from": 1, "to": 14, "duration": 1.8}, "hud_title": "BOLD MOMENTUM", "hud_badge": "STAGE 01", "m1": ("SOCIAL ANXIETY", "ZERO"), "m2": ("CONFIDENCE", "MAX")},
            {"stage": "STAGE 02 // MONTH ONE", "narration": "By month one, people call you legendary. You walk past danger with a steady pulse — completely unbothered.", "pose": "walk_forward", "emotion": "confident", "prop": "crown", "counter": {"label": "CORTISOL", "from": 85, "to": 5, "suffix": "%", "duration": 1.8}, "hud_title": "ICE NERVES", "hud_badge": "STAGE 02", "m1": ("PANIC", "NONE"), "m2": ("RISK APPETITE", "RISING")},
            {"stage": "STAGE 03 // MONTH FOUR", "narration": "In month four, subtle cracks show. You trust scammers, ignore flashing warnings, and gamble everything — because nothing feels risky.", "pose": "explain", "emotion": "thinking", "prop": "chess_king", "counter": {"label": "RECKLESS BETS", "from": 0, "to": 31, "duration": 1.9}, "hud_title": "BLIND SPOT", "hud_badge": "STAGE 03", "m1": ("CAUTION", "OFFLINE"), "m2": ("DANGER SENSE", "0%")},
            {"stage": "STAGE 04 // YEAR ONE", "narration": "By year one... you realize even thrill rides feel boring. Without fear, excitement disappears — and bravery stops existing.", "pose": "idle_think", "emotion": "overwhelmed", "prop": "mirror_split", "counter": {"label": "ADRENALINE JOY", "from": 100, "to": 0, "suffix": "%", "duration": 1.9}, "hud_title": "FLATLINE EMOTION", "hud_badge": "STAGE 04", "m1": ("COURAGE", "IMPOSSIBLE"), "m2": ("THRILL", "DEAD")},
            {"stage": "THE TWIST // WHAT COURAGE IS", "narration": "Because here is the paradox... you can only be brave when you are terrified. Remove fear — and you aren't fearless, you're just reckless.", "pose": "overwhelmed", "emotion": "twist", "prop": "warning", "counter": {"label": "TRUE COURAGE", "from": 100, "to": 0, "suffix": "%", "duration": 2.0}, "hud_title": "PSYCHOLOGY PARADOX", "hud_badge": "REVEALED", "m1": ("FEAR", "COMPASS"), "m2": ("BRAVERY", "ACTION + FEAR")},
            {"stage": "FINAL REALIZATION", "narration": "Don't wish away the fear... Learn to walk forward while it sits in the passenger seat.", "pose": "closeup_dramatic", "emotion": "focused", "prop": "lock_unlock", "counter": None, "hud_title": "FINAL INSIGHT", "hud_badge": "COURAGE", "m1": ("FEAR", "FUEL"), "m2": ("KEY", "MOVEMENT")},
        ],
    ),
    # 17
    make_script(
        "unlimited_money_never_spend_on_yourself",
        "What If You Had Unlimited Money But Could Never Spend It On Yourself #shorts",
        "An infinite bank card that declines every time you buy something for yourself — here is how it quietly makes you the most powerful person alive. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "wealth", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // THE RULE", "narration": "What if you were handed a black card with infinite money... with one strict rule? You can never spend a single cent on yourself.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "lock_unlock", "counter": {"label": "SELF SPEND LIMIT", "from": 1000000, "to": 0, "prefix": "$", "duration": 1.9}, "hud_title": "INFINITE ACCOUNT", "hud_badge": "RESTRICTED", "m1": ("BALANCE", "INFINITE"), "m2": ("FOR YOU", "$0.00")},
            {"stage": "STAGE 01 // DAY ONE", "narration": "On day one, it feels frustrating. You try buying yourself coffee — declined. You buy the stranger behind you breakfast — approved instantly.", "pose": "explain", "emotion": "thinking", "prop": "bar_chart", "crowd": True, "counter": {"label": "STRANGERS HELPED", "from": 0, "to": 25, "duration": 1.8}, "hud_title": "RULE VERIFIED", "hud_badge": "STAGE 01", "m1": ("SELF BUY", "DECLINED"), "m2": ("GIFT BUY", "APPROVED")},
            {"stage": "STAGE 02 // MONTH ONE", "narration": "By month one, you wipe out medical debt for your entire neighborhood. Pay teachers triple. Fund local bakeries.", "pose": "point_up", "emotion": "confident", "prop": "neural_web", "crowd": True, "counter": {"label": "DEBT ERASED", "from": 0, "to": 18000000, "prefix": "$", "scale": "log", "duration": 2.0}, "hud_title": "RIPPLE EFFECT", "hud_badge": "STAGE 02", "m1": ("FAMILIES", "4,200"), "m2": ("GRATITUDE", "MASSIVE")},
            {"stage": "STAGE 03 // YEAR ONE", "narration": "After one year, you fund clean water, cancer labs, and free schools across continents. Governments start calling you first.", "pose": "levitate", "emotion": "awe", "prop": "galaxy_orb", "counter": {"label": "PROJECTS FUNDED", "from": 10, "to": 4800, "scale": "log", "duration": 2.0}, "hud_title": "GLOBAL IMPACT", "hud_badge": "STAGE 03", "m1": ("INFLUENCE", "UNMATCHED"), "m2": ("EGO", "QUIET")},
            {"stage": "STAGE 04 // THE BOOMERANG", "narration": "Then something wild happens... people you saved start cooking your meals, offering you homes, and protecting you for free.", "pose": "confident", "emotion": "smirk", "prop": "crown", "crowd": True, "counter": {"label": "ALLIES GAINED", "from": 100, "to": 2500000, "scale": "log", "duration": 2.0}, "hud_title": "RECIPROCITY LAW", "hud_badge": "STAGE 04", "m1": ("PERSONAL COST", "$0"), "m2": ("LOYALTY", "PRICELESS")},
            {"stage": "THE TWIST // TRUE WEALTH", "narration": "And the twist? You end up living richer, safer, and happier than any billionaire — without ever owning a single thing in your own name.", "pose": "levitate", "emotion": "transcend", "prop": "chess_king", "counter": {"label": "HAPPINESS INDEX", "from": 35, "to": 99, "suffix": "%", "duration": 2.0}, "hud_title": "WEALTH PARADOX", "hud_badge": "REVEALED", "m1": ("OWNERSHIP", "ZERO"), "m2": ("ABUNDANCE", "INFINITE")},
            {"stage": "FINAL REALIZATION", "narration": "Money spent on yourself buys comfort... Money spent lifting others builds a kingdom.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "crown", "counter": None, "hud_title": "FINAL INSIGHT", "hud_badge": "GENEROSITY", "m1": ("HOARDING", "SMALL"), "m2": ("GIVING", "POWER")},
        ],
    ),
    # 18
    make_script(
        "everyone_told_only_truth",
        "What If Everyone On Earth Suddenly Told Only The Truth #shorts",
        "For 24 hours nobody on Earth can lie — here is what collapses in hour one and what survives by sunrise. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "truth", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // TRUTH WAVE", "narration": "What if at noon today... nobody on Earth could tell a lie? Every word — brutally honest.", "pose": "closeup_dramatic", "emotion": "shocked", "prop": "eye_allseeing", "crowd": True, "counter": {"label": "GLOBAL HONESTY", "from": 40, "to": 100, "suffix": "%", "duration": 1.8}, "hud_title": "DECEPTION BLOCK", "hud_badge": "GLOBAL", "m1": ("LIES ALLOWED", "ZERO"), "m2": ("AFFECTED", "8.1B")},
            {"stage": "STAGE 01 // HOUR ONE", "narration": "In hour one, advertising dies instantly. Commercials literally say, 'This soda is sugar water — please buy it anyway.'", "pose": "explain", "emotion": "smirk", "prop": "bar_chart", "counter": {"label": "ADS PULLED", "from": 0, "to": 98, "suffix": "%", "duration": 1.8}, "hud_title": "MARKETING CRASH", "hud_badge": "STAGE 01", "m1": ("HYPE", "DEAD"), "m2": ("FINE PRINT", "SPOKEN")},
            {"stage": "STAGE 02 // HOUR SIX", "narration": "By hour six, courts clear decades of cases in minutes. Corrupt deals collapse live on television.", "pose": "point_up", "emotion": "focused", "prop": "chess_king", "crowd": True, "counter": {"label": "SECRETS EXPOSED", "from": 100, "to": 4500000, "scale": "log", "duration": 1.9}, "hud_title": "SYSTEM SHOCK", "hud_badge": "STAGE 02", "m1": ("COVERUPS", "EXPOSED"), "m2": ("TRIALS", "2 MIN")},
            {"stage": "STAGE 03 // DAY TWO", "narration": "On day two, dinner tables turn into minefields. Millions of fragile friendships shatter — over things nobody meant to say out loud.", "pose": "shock", "emotion": "overwhelmed", "prop": "mirror_split", "crowd": True, "counter": {"label": "AWKWARD TRUTHS", "from": 1000, "to": 90000000, "scale": "log", "duration": 2.0}, "hud_title": "SOCIAL QUAKE", "hud_badge": "STAGE 03", "m1": ("DIPLOMACY", "SHAKEN"), "m2": ("SILENCE", "SURGING")},
            {"stage": "STAGE 04 // WEEK TWO", "narration": "By week two... humanity learns a brand-new skill. People stop faking kindness — and start actually becoming kinder so they have nothing to hide.", "pose": "levitate", "emotion": "awe", "prop": "neural_web", "counter": {"label": "REAL TRUST", "from": 24, "to": 94, "suffix": "%", "duration": 2.0}, "hud_title": "CULTURAL SHIFT", "hud_badge": "STAGE 04", "m1": ("FAKE SMILES", "GONE"), "m2": ("AUTHENTICITY", "NEW NORM")},
            {"stage": "THE TWIST // THE SURPRISE", "narration": "And the biggest shock? People don't hear more hate — they hear millions of quiet confessions of love and admiration that everyone was too scared to say.", "pose": "confident", "emotion": "transcend", "prop": "galaxy_orb", "crowd": True, "counter": {"label": "UNSPOKEN LOVE", "from": 0, "to": 100, "suffix": "%", "duration": 2.0}, "hud_title": "HIDDEN GOOD", "hud_badge": "TWIST", "m1": ("SECRET KINDNESS", "MASSIVE"), "m2": ("CONNECTION", "HEALED")},
            {"stage": "FINAL REALIZATION", "narration": "We hide our worst thoughts out of shame... and our best ones out of fear.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "eye_allseeing", "counter": None, "hud_title": "FINAL INSIGHT", "hud_badge": "SPEAK TRUTH", "m1": ("FEAR", "SILENCES"), "m2": ("TRUTH", "FREES")},
        ],
    ),
    # 19
    make_script(
        "undo_one_mistake_a_day",
        "What If You Could Undo Any Mistake Once A Day #shorts",
        "One daily Ctrl-Z button for real life guarantees perfection — until you realize why a mistake-free life feels strangely empty. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "regret", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // DAILY CTRL-Z", "narration": "What if you got one undo button... every single day? Rewind ten minutes — erase any mistake.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "clock", "counter": {"label": "DAILY REWINDS", "from": 0, "to": 1, "suffix": "/DAY", "duration": 1.6}, "hud_title": "UNDO PROTOCOL", "hud_badge": "ARMED", "m1": ("WINDOW", "10 MIN"), "m2": ("USES", "1 DAILY")},
            {"stage": "STAGE 01 // WEEK ONE", "narration": "In week one, you crush job interviews and awkward texts. Say the wrong line? Rewind — deliver the perfect comeback.", "pose": "confident", "emotion": "smirk", "prop": "lock_unlock", "counter": {"label": "SAVE RATE", "from": 50, "to": 100, "suffix": "%", "duration": 1.8}, "hud_title": "SOCIAL POLISH", "hud_badge": "STAGE 01", "m1": ("CRINGE", "ERASED"), "m2": ("CHARM", "10/10")},
            {"stage": "STAGE 02 // MONTH THREE", "narration": "By month three, you never make a bad trade or take a wrong turn. Your life looks effortlessly lucky to everyone.", "pose": "point_up", "emotion": "focused", "prop": "bar_chart", "counter": {"label": "PERFECT DAYS", "from": 1, "to": 90, "duration": 1.8}, "hud_title": "ZERO ERRORS", "hud_badge": "STAGE 02", "m1": ("WIN RATE", "99.8%"), "m2": ("STRESS", "LOW")},
            {"stage": "STAGE 03 // YEAR ONE", "narration": "After one year, something subtle breaks. You spend all day hoarding your one undo — terrified of wasting it too early.", "pose": "idle_think", "emotion": "thinking", "prop": "hourglass", "counter": {"label": "DECISION ANXIETY", "from": 15, "to": 89, "suffix": "%", "duration": 1.9}, "hud_title": "HOARDING TRAP", "hud_badge": "STAGE 03", "m1": ("SPONTANEITY", "DROPPING"), "m2": ("OVERTHINKING", "HIGH")},
            {"stage": "STAGE 04 // YEAR THREE", "narration": "By year three... you realize you stopped making messy, funny memories. Every conversation feels rehearsed like a movie script.", "pose": "explain", "emotion": "overwhelmed", "prop": "mirror_split", "crowd": True, "counter": {"label": "AUTHENTICITY", "from": 100, "to": 21, "suffix": "%", "duration": 2.0}, "hud_title": "SCRIPTED LIFE", "hud_badge": "STAGE 04", "m1": ("PERFECTION", "HIGH"), "m2": ("WARMTH", "FADING")},
            {"stage": "THE TWIST // THE BEST ACCIDENT", "narration": "Then comes the twist... you look back and realize your closest friend — and your greatest break — only happened because of a 'mistake' you forgot to undo.", "pose": "shock", "emotion": "twist", "prop": "galaxy_orb", "counter": {"label": "HAPPY ACCIDENTS", "from": 0, "to": 1, "duration": 1.8}, "hud_title": "SERENDIPITY", "hud_badge": "REVEALED", "m1": ("WRONG TURN", "RIGHT PATH"), "m2": ("CONTROL", "BLIND")},
            {"stage": "FINAL REALIZATION", "narration": "Some mistakes aren't detours... They are the secret doors that lead you where you belong.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "maze", "counter": None, "hud_title": "FINAL INSIGHT", "hud_badge": "EMBRACE", "m1": ("PERFECTION", "STERILE"), "m2": ("MISTAKES", "STORY")},
        ],
    ),
    # 20
    make_script(
        "hear_true_opinion_of_you",
        "What If You Could Hear Everyones True Opinion Of You #shorts",
        "Seeing what people truly think when you leave the room sounds brutal — until the real psychology surprises you. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "spotlighteffect", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // HONEST SCORE", "narration": "What if every time you walked past someone... you heard their exact, unfiltered opinion of you?", "pose": "closeup_dramatic", "emotion": "curious", "prop": "eye_allseeing", "crowd": True, "counter": {"label": "OPINIONS HEARD", "from": 0, "to": 100, "duration": 1.8}, "hud_title": "SOCIAL SCANNER", "hud_badge": "ONLINE", "m1": ("FILTER", "OFF"), "m2": ("RANGE", "20 FT")},
            {"stage": "STAGE 01 // MINUTE ONE", "narration": "In minute one, you brace for impact. You assume everyone is judging your hair, your voice, your awkward laugh.", "pose": "shock", "emotion": "overwhelmed", "prop": "warning", "crowd": True, "counter": {"label": "EXPECTED CRITICS", "from": 0, "to": 90, "suffix": "%", "duration": 1.8}, "hud_title": "SPOTLIGHT FEAR", "hud_badge": "STAGE 01", "m1": ("ANXIETY", "PEAK"), "m2": ("ASSUMPTION", "JUDGED")},
            {"stage": "STAGE 02 // HOUR ONE", "narration": "Then you walk down a busy street... and hear almost nothing about yourself at all. 'Did I lock my door?' 'I'm starving.'", "pose": "idle_think", "emotion": "curious", "prop": "brain", "crowd": True, "counter": {"label": "THINKING OF YOU", "from": 90, "to": 3, "suffix": "%", "duration": 1.9}, "hud_title": "REALITY CHECK", "hud_badge": "STAGE 02", "m1": ("STRANGERS", "DISTRACTED"), "m2": ("JUDGMENT", "RARE")},
            {"stage": "STAGE 03 // DAY THREE", "narration": "By day three, you discover the Spotlight Effect is real. People spend ninety-seven percent of their mental energy worrying about themselves.", "pose": "point_up", "emotion": "confident", "prop": "bar_chart", "counter": {"label": "SELF-FOCUSED MINDS", "from": 50, "to": 97, "suffix": "%", "duration": 1.9}, "hud_title": "PSYCHOLOGY FACT", "hud_badge": "STAGE 03", "m1": ("SPOTLIGHT", "ILLUSION"), "m2": ("FREEDOM", "RISING")},
            {"stage": "STAGE 04 // WEEK TWO", "narration": "And the few people who do think about you? Most remember a small kindness you already forgot you did.", "pose": "levitate", "emotion": "awe", "prop": "neural_web", "counter": {"label": "HIDDEN ADMIRERS", "from": 0, "to": 14, "duration": 1.9}, "hud_title": "QUIET IMPACT", "hud_badge": "STAGE 04", "m1": ("CRITICS", "FEW"), "m2": ("SUPPORTERS", "SILENT")},
            {"stage": "THE TWIST // THE EMPTY STAGE", "narration": "Here is the liberating twist... the harsh audience you spent years performing for never existed. The only person staring at every flaw — was you.", "pose": "confident", "emotion": "transcend", "prop": "mirror_split", "counter": {"label": "INVISIBLE JUDGES", "from": 1000, "to": 0, "duration": 2.0}, "hud_title": "STAGE CLEARED", "hud_badge": "FREED", "m1": ("PRESSURE", "SELF-MADE"), "m2": ("RELIEF", "100%")},
            {"stage": "FINAL REALIZATION", "narration": "Once you realize nobody is keeping score... you finally become free to build your real life.", "pose": "closeup_dramatic", "emotion": "smirk", "prop": "crown", "counter": None, "hud_title": "FINAL INSIGHT", "hud_badge": "LIVE FREE", "m1": ("OPINIONS", "FLEETING"), "m2": ("YOUR PATH", "YOURS")},
        ],
    ),
    # 21
    make_script(
        "remembered_every_past_life",
        "What If You Remembered Every Past Life You Ever Lived #shorts",
        "Unlocking 100 past lives gives you ancient wisdom and mastery — until you meet someone you loved five centuries ago. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "history", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // AWAKENING", "narration": "What if tonight... a locked door opened inside your mind — and you remembered every past life you ever lived?", "pose": "closeup_dramatic", "emotion": "awe", "prop": "lock_unlock", "counter": {"label": "LIVES UNLOCKED", "from": 1, "to": 112, "duration": 2.0}, "hud_title": "ANCESTRAL ARCHIVE", "hud_badge": "OPENED", "m1": ("ERAS", "112"), "m2": ("SPAN", "4,000 YRS")},
            {"stage": "STAGE 01 // DAY ONE", "narration": "On day one, forgotten skills flood back. You pick up a violin you never studied — and play like a master from 1780.", "pose": "confident", "emotion": "smirk", "prop": "brain", "counter": {"label": "SKILLS RESTORED", "from": 1, "to": 64, "duration": 1.8}, "hud_title": "MUSCLE MEMORY", "hud_badge": "STAGE 01", "m1": ("LANGUAGES", "19"), "m2": ("TALENT", "INSTANT")},
            {"stage": "STAGE 02 // MONTH ONE", "narration": "By month one, modern stress looks tiny. You survived plagues, empires, and shipwrecks — a delayed flight can't touch you.", "pose": "explain", "emotion": "confident", "prop": "crown", "counter": {"label": "ANXIETY LEVEL", "from": 80, "to": 4, "suffix": "%", "duration": 1.8}, "hud_title": "ANCIENT CALM", "hud_badge": "STAGE 02", "m1": ("PERSPECTIVE", "4,000 YRS"), "m2": ("PANIC", "ZERO")},
            {"stage": "STAGE 03 // MONTH SIX", "narration": "Six months in, you walk through old cities and point out hidden vaults and lost streets — history books start calling you impossible.", "pose": "point_up", "emotion": "focused", "prop": "maze", "counter": {"label": "MYSTERIES SOLVED", "from": 0, "to": 38, "duration": 1.9}, "hud_title": "LIVING WITNESS", "hud_badge": "STAGE 03", "m1": ("ACCURACY", "100%"), "m2": ("FAME", "RISING")},
            {"stage": "STAGE 04 // YEAR ONE", "narration": "Then one rainy afternoon... you lock eyes with a stranger on a train — and recognize the exact person you lost in ancient Rome.", "pose": "levitate", "emotion": "shocked", "prop": "hourglass", "crowd": True, "counter": {"label": "YEARS APART", "from": 0, "to": 1840, "suffix": " YRS", "duration": 2.0}, "hud_title": "SOUL RECOGNITION", "hud_badge": "MATCH", "m1": ("YOU REMEMBER", "EVERYTHING"), "m2": ("THEY REMEMBER", "NOTHING")},
            {"stage": "THE TWIST // WHY WE FORGET", "narration": "And that is the heartbreaking twist... you carry a hundred lifetimes of grief, while everyone you loved starts fresh — so you finally see why every new life begins blank.", "pose": "overwhelmed", "emotion": "twist", "prop": "mirror_split", "counter": {"label": "UNFINISHED GOODBYES", "from": 0, "to": 111, "duration": 2.0}, "hud_title": "HEAVY ARCHIVE", "hud_badge": "CRITICAL", "m1": ("WEIGHT", "IMMENSE"), "m2": ("BLANK SLATE", "GIFT")},
            {"stage": "FINAL REALIZATION", "narration": "A fresh start isn't amnesia... It is the mercy that lets you love without fear again.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "galaxy_orb", "counter": None, "hud_title": "FINAL INSIGHT", "hud_badge": "BEGIN AGAIN", "m1": ("PAST", "LEARNED"), "m2": ("NOW", "FRESH")},
        ],
    ),
    # 22
    make_script(
        "turn_invisible_whenever",
        "What If You Could Turn Invisible Whenever You Wanted #shorts",
        "The classic Ring of Gyges psychology experiment: what really happens to human morality when nobody can ever see you? #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "ethics", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // RING OF GYGES", "narration": "What if you could turn completely invisible... whenever you wanted? Plato asked this exact question two thousand years ago.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "eye_allseeing", "counter": {"label": "VISIBILITY", "from": 100, "to": 0, "suffix": "%", "duration": 1.8}, "hud_title": "OPTICAL CLOAK", "hud_badge": "INVISIBLE", "m1": ("WITNESSES", "ZERO"), "m2": ("CAMERAS", "BLIND")},
            {"stage": "STAGE 01 // DAY ONE", "narration": "On day one, you promise to stay good. You just sneak into a sold-out concert — and slip past airport lines.", "pose": "walk_forward", "emotion": "smirk", "prop": "lock_unlock", "crowd": True, "counter": {"label": "RULES BENT", "from": 0, "to": 5, "duration": 1.7}, "hud_title": "HARMLESS TEST", "hud_badge": "STAGE 01", "m1": ("CONSCIENCE", "INTACT"), "m2": ("THRILL", "HIGH")},
            {"stage": "STAGE 02 // WEEK TWO", "narration": "By week two, curiosity takes over. You listen inside closed boardrooms — and hear what people say when you leave.", "pose": "idle_think", "emotion": "focused", "prop": "chess_king", "crowd": True, "counter": {"label": "SECRETS HEARD", "from": 5, "to": 140, "duration": 1.9}, "hud_title": "HIDDEN OBSERVER", "hud_badge": "STAGE 02", "m1": ("BOUNDARIES", "BLURRING"), "m2": ("POWER", "GROWING")},
            {"stage": "STAGE 03 // MONTH TWO", "narration": "By month two, scientists call this moral drift. With zero chance of getting caught, small shortcuts start feeling completely normal.", "pose": "explain", "emotion": "intense", "prop": "bar_chart", "counter": {"label": "MORAL DRIFT", "from": 5, "to": 78, "suffix": "%", "duration": 1.9}, "hud_title": "ACCOUNTABILITY GAP", "hud_badge": "STAGE 03", "m1": ("RATIONALIZING", "EASY"), "m2": ("RISK", "ZERO")},
            {"stage": "STAGE 04 // YEAR ONE", "narration": "After one year... you stay invisible even when you don't need to. Being seen starts feeling vulnerable — and heavy.", "pose": "levitate", "emotion": "overwhelmed", "prop": "mirror_split", "crowd": True, "counter": {"label": "HOURS INVISIBLE", "from": 2, "to": 21, "suffix": " HR/D", "duration": 2.0}, "hud_title": "GHOST SYNDROME", "hud_badge": "STAGE 04", "m1": ("SOCIAL MASK", "GONE"), "m2": ("LONELINESS", "DEEP")},
            {"stage": "THE TWIST // WHO YOU REALLY ARE", "narration": "Here is Plato's chilling twist... invisibility doesn't corrupt you. It simply exposes whether you were good — or only afraid of being watched.", "pose": "overwhelmed", "emotion": "twist", "prop": "warning", "counter": {"label": "CHARACTER TEST", "from": 0, "to": 100, "suffix": "%", "duration": 2.0}, "hud_title": "TRUE CHARACTER", "hud_badge": "EXPOSED", "m1": ("AUDIENCE", "NONE"), "m2": ("INTEGRITY", "TESTED")},
            {"stage": "FINAL REALIZATION", "narration": "Real character is never what you do in the spotlight... It is who you become when no one can see.", "pose": "closeup_dramatic", "emotion": "focused", "prop": "crown", "counter": None, "hud_title": "FINAL INSIGHT", "hud_badge": "INTEGRITY", "m1": ("WATCHED", "EASY"), "m2": ("UNSEEN", "REAL YOU")},
        ],
    ),
    # 23
    make_script(
        "exact_date_you_would_succeed",
        "What If You Knew The Exact Date You Would Succeed #shorts",
        "An envelope tells you the exact day your biggest dream finally hits — and immediately triggers a bizarre psychological trap. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "success", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // THE ENVELOPE", "narration": "What if you opened an envelope today... with the exact date you finally make it? Guaranteed — four years from now.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "clock", "counter": {"label": "DAYS TO SUCCESS", "from": 0, "to": 1460, "suffix": " D", "duration": 1.9}, "hud_title": "DESTINY DATE", "hud_badge": "CONFIRMED", "m1": ("CERTAINTY", "100%"), "m2": ("WAIT", "4 YEARS")},
            {"stage": "STAGE 01 // MONTH ONE", "narration": "In month one, every drop of anxiety vanishes. Rejections bounce right off you — because you already know how the story ends.", "pose": "confident", "emotion": "smirk", "prop": "bar_chart", "counter": {"label": "SELF DOUBT", "from": 90, "to": 0, "suffix": "%", "duration": 1.8}, "hud_title": "UNSHAKABLE FOCUS", "hud_badge": "STAGE 01", "m1": ("FEAR", "GONE"), "m2": ("OUTPUT", "3×")},
            {"stage": "STAGE 02 // YEAR ONE", "narration": "By year one, you take bold swings nobody else dares. You stop chasing shortcuts — and build something built to last.", "pose": "point_up", "emotion": "focused", "prop": "chess_king", "counter": {"label": "BOLD RISKS", "from": 0, "to": 42, "duration": 1.9}, "hud_title": "LONG-TERM PLAY", "hud_badge": "STAGE 02", "m1": ("PATIENCE", "ELITE"), "m2": ("SKILLS", "COMPOUNDING")},
            {"stage": "STAGE 03 // YEAR TWO", "narration": "Then a sneaky temptation whispers: 'If success is guaranteed... why work so hard today?' So you skip a week — then a month.", "pose": "idle_think", "emotion": "thinking", "prop": "hourglass", "counter": {"label": "DAILY EFFORT", "from": 100, "to": 18, "suffix": "%", "duration": 1.9}, "hud_title": "COMPLACENCY TRAP", "hud_badge": "STAGE 03", "m1": ("HUNGER", "FADING"), "m2": ("DRIFT", "DETECTED")},
            {"stage": "STAGE 04 // THE DATE ARRIVES", "narration": "Four years later... the exact date finally hits. You wait all morning. Noon passes. Midnight strikes — nothing happens.", "pose": "shock", "emotion": "shocked", "prop": "warning", "counter": {"label": "DAYS REMAINING", "from": 1460, "to": 0, "suffix": " D", "duration": 2.0}, "hud_title": "DEADLINE REACHED", "hud_badge": "EMPTY", "m1": ("RESULT", "NOTHING"), "m2": ("PROMISE", "BROKEN?")},
            {"stage": "THE TWIST // THE FINE PRINT", "narration": "Then you flip the envelope over and see the truth... that date was only guaranteed for the version of you who never stopped working — because you believed it was coming.", "pose": "overwhelmed", "emotion": "twist", "prop": "mirror_split", "counter": {"label": "CAUSE & EFFECT", "from": 0, "to": 100, "suffix": "%", "duration": 2.0}, "hud_title": "SELF-FULFILLING", "hud_badge": "REVEALED", "m1": ("BELIEF", "ENGINE"), "m2": ("ACTION", "KEY")},
            {"stage": "FINAL REALIZATION", "narration": "Confidence doesn't predict your future... It creates the discipline that forces it to happen.", "pose": "closeup_dramatic", "emotion": "confident", "prop": "crown", "counter": None, "hud_title": "FINAL INSIGHT", "hud_badge": "ACT NOW", "m1": ("WAITING", "FAILS"), "m2": ("BUILDING", "WINS")},
        ],
    ),
    # 24
    make_script(
        "download_any_skill_five_seconds",
        "What If You Could Download Any Skill In Five Seconds #shorts",
        "Instant Matrix-style skill downloads make you a master of everything by Friday — until you discover what instant mastery destroys. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "skills", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // SKILL DOWNLOAD", "narration": "What if you could plug in... and download any human skill in five seconds flat? Piano. Coding. Surgery.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "neural_web", "counter": {"label": "DOWNLOAD TIME", "from": 10000, "to": 5, "suffix": " SEC", "duration": 1.9}, "hud_title": "NEURAL UPLOAD", "hud_badge": "READY", "m1": ("OLD RULE", "10,000 HRS"), "m2": ("NEW RULE", "5 SEC")},
            {"stage": "STAGE 01 // HOUR ONE", "narration": "In hour one, you download six languages, gourmet cooking, and chess grandmastery. Your brain lights up like a supernova.", "pose": "point_up", "emotion": "awe", "prop": "brain", "counter": {"label": "SKILLS INSTALLED", "from": 0, "to": 18, "duration": 1.8}, "hud_title": "RAPID INSTALL", "hud_badge": "STAGE 01", "m1": ("IQ FEEL", "SURGING"), "m2": ("LIMITS", "GONE")},
            {"stage": "STAGE 02 // WEEK ONE", "narration": "By week one, you can paint like Da Vinci and trade like a quant. Every job offer on Earth lands in your inbox.", "pose": "confident", "emotion": "smirk", "prop": "crown", "counter": {"label": "INCOME POTENTIAL", "from": 50, "to": 5000, "prefix": "$", "suffix": "K", "scale": "log", "duration": 1.9}, "hud_title": "ULTIMATE RESUME", "hud_badge": "STAGE 02", "m1": ("DEMAND", "INFINITE"), "m2": ("EFFORT", "ZERO")},
            {"stage": "STAGE 03 // MONTH ONE", "narration": "Then... you sit at a grand piano and play a flawless masterpiece. And feel — absolutely nothing.", "pose": "idle_think", "emotion": "thinking", "prop": "mirror_split", "counter": {"label": "PRIDE FELT", "from": 100, "to": 4, "suffix": "%", "duration": 1.9}, "hud_title": "DOPAMINE DROP", "hud_badge": "STAGE 03", "m1": ("PERFECTION", "100%"), "m2": ("JOY", "EMPTY")},
            {"stage": "STAGE 04 // MONTH THREE", "narration": "Because your brain didn't earn a single note. No bad drafts. No late nights. No moment where it finally clicked.", "pose": "explain", "emotion": "overwhelmed", "prop": "maze", "counter": {"label": "STRUGGLE LOGGED", "from": 100, "to": 0, "suffix": " HRS", "duration": 1.9}, "hud_title": "EFFORT PARADOX", "hud_badge": "STAGE 04", "m1": ("SHORTCUT", "TAKEN"), "m2": ("FULFILLMENT", "MISSING")},
            {"stage": "THE TWIST // THE REAL REWARD", "narration": "And here is the twist... you delete one skill on purpose — just so you can feel the joy of being bad at something and slowly getting better.", "pose": "levitate", "emotion": "twist", "prop": "lock_unlock", "counter": {"label": "SKILLS RESET", "from": 18, "to": 0, "duration": 1.9}, "hud_title": "HUMAN ENGINE", "hud_badge": "REVEALED", "m1": ("TROPHY", "BORING"), "m2": ("CLIMB", "THE PRIZE")},
            {"stage": "FINAL REALIZATION", "narration": "You never actually wanted instant mastery... You wanted the person you become while earning it.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "brain", "counter": None, "hud_title": "FINAL TRUTH", "hud_badge": "THE JOURNEY", "m1": ("SHORTCUT", "HOLLOW"), "m2": ("CRAFT", "MEANING")},
        ],
    ),
    # 25
    make_script(
        "split_into_ten_clones",
        "What If You Could Split Yourself Into Ten Clones #shorts",
        "Running ten copies of yourself to work, train, and study simultaneously sounds unbeatable — until clone number seven refuses to merge back. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "clones", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // 10× YOU", "narration": "What if you could split into ten copies of yourself... every morning — and merge all their memories back at midnight?", "pose": "closeup_dramatic", "emotion": "curious", "prop": "neural_web", "crowd": True, "counter": {"label": "ACTIVE CLONES", "from": 1, "to": 10, "duration": 1.8}, "hud_title": "PARALLEL SELF", "hud_badge": "SPLIT", "m1": ("HOURS/DAY", "240 HR"), "m2": ("SYNC", "MIDNIGHT")},
            {"stage": "STAGE 01 // WEEK ONE", "narration": "In week one, productivity goes nuclear. Two clones work, two study, one cooks, one hits the gym — and you relax.", "pose": "confident", "emotion": "smirk", "prop": "bar_chart", "crowd": True, "counter": {"label": "DAILY OUTPUT", "from": 100, "to": 1000, "suffix": "%", "duration": 1.8}, "hud_title": "10× EFFICIENCY", "hud_badge": "STAGE 01", "m1": ("INCOME", "5×"), "m2": ("FREE TIME", "MAX")},
            {"stage": "STAGE 02 // MONTH ONE", "narration": "By month one, cracks appear. The gym clone resents the couch clone — because they share your exact stubborn personality.", "pose": "explain", "emotion": "thinking", "prop": "chess_king", "crowd": True, "counter": {"label": "INTERNAL ARGUMENTS", "from": 0, "to": 64, "duration": 1.8}, "hud_title": "EGO FRICTION", "hud_badge": "STAGE 02", "m1": ("FAIRNESS", "DISPUTED"), "m2": ("TRUST", "FRAYING")},
            {"stage": "STAGE 03 // MONTH THREE", "narration": "In month three, merging at midnight floods your brain with ten different moods at once — ten heartbreaks, ten coffees, ten arguments.", "pose": "overwhelmed", "emotion": "overwhelmed", "prop": "brain", "counter": {"label": "MEMORY STREAMS", "from": 1, "to": 10, "suffix": "×", "duration": 1.9}, "hud_title": "SENSORY FLOOD", "hud_badge": "STAGE 03", "m1": ("COGNITIVE LOAD", "98%"), "m2": ("IDENTITY", "BLURRING")},
            {"stage": "STAGE 04 // DAY 100", "narration": "On day one hundred... clone number seven meets someone, falls in love — and refuses to show up at midnight to be erased.", "pose": "shock", "emotion": "shocked", "prop": "mirror_split", "crowd": True, "counter": {"label": "CLONES RETURNED", "from": 10, "to": 9, "duration": 1.9}, "hud_title": "ROGUE INSTANCE", "hud_badge": "MISSING", "m1": ("CLONE #07", "OFFLINE"), "m2": ("WILL", "INDEPENDENT")},
            {"stage": "THE TWIST // WHO IS THE ORIGINAL", "narration": "Then comes the chilling twist... all ten of you have the exact same memories — so you suddenly can't prove you aren't the clone yourself.", "pose": "overwhelmed", "emotion": "twist", "prop": "warning", "crowd": True, "counter": {"label": "ORIGINAL CERTAINTY", "from": 100, "to": 10, "suffix": "%", "duration": 2.0}, "hud_title": "IDENTITY PARADOX", "hud_badge": "CRITICAL", "m1": ("ODDS YOU'RE REAL", "1 IN 10"), "m2": ("PROOF", "NONE")},
            {"stage": "FINAL REALIZATION", "narration": "You don't need ten versions of yourself... You just need one version that stops fighting itself.", "pose": "closeup_dramatic", "emotion": "focused", "prop": "mirror_split", "counter": None, "hud_title": "FINAL TRUTH", "hud_badge": "UNITY", "m1": ("DIVIDED", "CHAOS"), "m2": ("FOCUSED", "POWER")},
        ],
    ),
    # 26
    make_script(
        "one_hour_sleep_per_year",
        "What If Humans Only Needed One Hour Of Sleep A Year #shorts",
        "If all of humanity evolved to sleep one hour a year, here is how work, cities, and human ambition transform overnight. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "society", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // 24-HOUR SPECIES", "narration": "What if every human on Earth... suddenly needed just one hour of sleep per year? Eight billion people — awake all night.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "clock", "crowd": True, "counter": {"label": "AWAKE HOURS/YR", "from": 5840, "to": 8759, "suffix": " HR", "duration": 2.0}, "hud_title": "GLOBAL EVOLUTION", "hud_badge": "AWAKE", "m1": ("ANNUAL SLEEP", "1 HOUR"), "m2": ("EXTRA LIFE", "+33%")},
            {"stage": "STAGE 01 // MONTH ONE", "narration": "In month one, bedrooms turn into studios and gyms. Science, art, and coding leap forward at triple speed.", "pose": "point_up", "emotion": "awe", "prop": "equations", "counter": {"label": "PROGRESS RATE", "from": 100, "to": 280, "suffix": "%", "duration": 1.8}, "hud_title": "RENAISSANCE", "hud_badge": "STAGE 01", "m1": ("OUTPUT", "SOARING"), "m2": ("NIGHTLIFE", "24/7")},
            {"stage": "STAGE 02 // YEAR ONE", "narration": "By year one, companies adapt fast. The eight-hour workday quietly stretches — into a sixteen-hour normal shift.", "pose": "explain", "emotion": "thinking", "prop": "bar_chart", "crowd": True, "counter": {"label": "AVERAGE SHIFT", "from": 8, "to": 16, "suffix": " HRS", "duration": 1.9}, "hud_title": "MARKET ADJUSTMENT", "hud_badge": "STAGE 02", "m1": ("FREE TIME", "SHRINKING"), "m2": ("RENT", "DOUBLED")},
            {"stage": "STAGE 03 // YEAR THREE", "narration": "By year three, cities never go dark. Electricity doubles, streets roar at three AM, and silence becomes a luxury for the ultra-rich.", "pose": "idle_think", "emotion": "overwhelmed", "prop": "galaxy_orb", "crowd": True, "counter": {"label": "ENERGY DEMAND", "from": 100, "to": 240, "suffix": "%", "duration": 1.9}, "hud_title": "ALWAYS-ON WORLD", "hud_badge": "STAGE 03", "m1": ("QUIET HOURS", "ZERO"), "m2": ("BURNOUT", "SPREADING")},
            {"stage": "STAGE 04 // THE ANNUAL HOUR", "narration": "So every New Year's Eve becomes sacred. The entire planet powers down for sixty glorious minutes — just to dream.", "pose": "levitate", "emotion": "transcend", "prop": "hourglass", "counter": {"label": "SACRED SLEEP", "from": 60, "to": 0, "suffix": " MIN", "duration": 2.0}, "hud_title": "THE GREAT PAUSE", "hud_badge": "STAGE 04", "m1": ("DREAMING", "RARE"), "m2": ("VALUE", "PRICELESS")},
            {"stage": "THE TWIST // PARKINSON'S LAW", "narration": "Here is the twist... we didn't gain thirty percent more freedom — because society always expands its demands to swallow every spare hour we have.", "pose": "overwhelmed", "emotion": "twist", "prop": "warning", "counter": {"label": "NET FREE TIME", "from": 33, "to": 0, "suffix": "%", "duration": 2.0}, "hud_title": "TIME TRAP", "hud_badge": "REVEALED", "m1": ("EXTRA HOURS", "CONSUMED"), "m2": ("REST", "STOLEN")},
            {"stage": "FINAL REALIZATION", "narration": "More hours will never give you peace... Only protecting the hours you already have will.", "pose": "closeup_dramatic", "emotion": "focused", "prop": "clock", "counter": None, "hud_title": "FINAL INSIGHT", "hud_badge": "BOUNDARIES", "m1": ("TIME", "FINITE"), "m2": ("GUARD IT", "DAILY")},
        ],
    ),
    # 27
    make_script(
        "see_every_missed_opportunity",
        "What If You Could See Every Missed Opportunity #shorts",
        "Glowing ghost paths show every road you didn't take — until one glowing branch shows what you actually dodged. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "choices", "thoughtexperiment"],
        [
            {"stage": "PROLOGUE // GHOST PATHS", "narration": "What if glowing lines appeared around you... showing every opportunity you walked right past in life?", "pose": "closeup_dramatic", "emotion": "curious", "prop": "maze", "counter": {"label": "BRANCHES VISIBLE", "from": 1, "to": 14800, "scale": "log", "duration": 2.0}, "hud_title": "MULTIVERSE LENS", "hud_badge": "ACTIVE", "m1": ("WHAT-IFS", "VISIBLE"), "m2": ("FILTER", "NONE")},
            {"stage": "STAGE 01 // HOUR ONE", "narration": "In hour one, it stings immediately. That stock you almost bought. That stranger you were too shy to say hello to.", "pose": "shock", "emotion": "shocked", "prop": "bar_chart", "counter": {"label": "MISSED GAINS", "from": 0, "to": 4200000, "prefix": "$", "scale": "log", "duration": 1.9}, "hud_title": "REGRET SPIKE", "hud_badge": "STAGE 01", "m1": ("HINDSIGHT", "BRUTAL"), "m2": ("EGO", "BRUISED")},
            {"stage": "STAGE 02 // DAY THREE", "narration": "By day three, every hallway glows with 'almosts.' You stop noticing where you are — staring at lives you never lived.", "pose": "idle_think", "emotion": "overwhelmed", "prop": "mirror_split", "crowd": True, "counter": {"label": "REGRET INDEX", "from": 20, "to": 94, "suffix": "%", "duration": 1.9}, "hud_title": "PARALYSIS", "hud_badge": "STAGE 02", "m1": ("FOCUS", "PAST"), "m2": ("JOY", "DRAINED")},
            {"stage": "STAGE 03 // WEEK TWO", "narration": "Then in week two, you zoom closer on one shiny golden branch... and see the second half of the story.", "pose": "point_up", "emotion": "curious", "prop": "eye_allseeing", "counter": {"label": "FULL TIMELINES", "from": 0, "to": 100, "suffix": "%", "duration": 1.8}, "hud_title": "DEEP ZOOM", "hud_badge": "STAGE 03", "m1": ("FIRST HALF", "GLITTER"), "m2": ("SECOND HALF", "HIDDEN")},
            {"stage": "STAGE 04 // THE UNSEEN CRASH", "narration": "That dream job led to total burnout. That missed flight saved your life. That rejection steered you away from years of misery.", "pose": "levitate", "emotion": "awe", "prop": "warning", "counter": {"label": "DISASTERS DODGED", "from": 0, "to": 63, "duration": 2.0}, "hud_title": "INVISIBLE SHIELD", "hud_badge": "STAGE 04", "m1": ("CLOSED DOORS", "PROTECTION"), "m2": ("SURVIVAL", "100%")},
            {"stage": "THE TWIST // THE BRIGHTEST LINE", "narration": "And the twist? Out of fourteen thousand branches, you finally see why regret lies — it only shows the highlight reel of the road you didn't take.", "pose": "confident", "emotion": "transcend", "prop": "galaxy_orb", "counter": {"label": "REGRET ILLUSION", "from": 100, "to": 0, "suffix": "%", "duration": 2.0}, "hud_title": "BIAS EXPOSED", "hud_badge": "REVEALED", "m1": ("ALT PATHS", "FLAWED TOO"), "m2": ("YOUR PATH", "ALIVE")},
            {"stage": "FINAL REALIZATION", "narration": "Every closed door you cried over... might have been the exact miracle protecting your future.", "pose": "closeup_dramatic", "emotion": "smirk", "prop": "lock_unlock", "counter": None, "hud_title": "FINAL INSIGHT", "hud_badge": "TRUST PATH", "m1": ("REJECTION", "REDIRECTION"), "m2": ("NEXT DOOR", "AHEAD")},
        ],
    ),
    # 28
    make_script(
        "one_million_every_morning",
        "What If You Woke Up With One Million Dollars Every Morning #shorts",
        "One million dollars hits your account at 6 AM every day — with one catch that rewires how you see time forever. #shorts #psychology #whatif",
        ["shorts", "psychology", "whatif", "money", "time"],
        [
            {"stage": "PROLOGUE // 6 AM DEPOSIT", "narration": "What if one million dollars... hit your bank account every single morning at six AM? With one catch — anything unspent vanishes at midnight.", "pose": "closeup_dramatic", "emotion": "curious", "prop": "bar_chart", "counter": {"label": "DAILY DEPOSIT", "from": 0, "to": 1000000, "prefix": "$", "scale": "log", "duration": 2.0}, "hud_title": "DAILY GRANT", "hud_badge": "RESET 00:00", "m1": ("DEPOSIT", "$1,000,000"), "m2": ("ROLLOVER", "$0.00")},
            {"stage": "STAGE 01 // DAY ONE", "narration": "On day one, it is pure adrenaline. You race through dealerships, designer stores, and fine dining — trying to beat the clock.", "pose": "walk_forward", "emotion": "smirk", "prop": "crown", "counter": {"label": "SPENT TODAY", "from": 0, "to": 980000, "prefix": "$", "duration": 1.8}, "hud_title": "SHOPPING SPRINT", "hud_badge": "STAGE 01", "m1": ("LUXURY", "MAX"), "m2": ("EXCITEMENT", "100%")},
            {"stage": "STAGE 02 // DAY SEVEN", "narration": "By day seven, buying things feels like a chore. How many watches and cars can one human actually care about?", "pose": "idle_think", "emotion": "thinking", "prop": "clock", "counter": {"label": "NOVELTY LEFT", "from": 100, "to": 19, "suffix": "%", "duration": 1.8}, "hud_title": "HEDONIC ADAPTATION", "hud_badge": "STAGE 02", "m1": ("STUFF", "BORING"), "m2": ("CLOCK", "TICKING")},
            {"stage": "STAGE 03 // DAY THIRTY", "narration": "By day thirty, you refuse to let a single dollar expire. You tip waitstaff ten grand, pay off hospital wings, and fund dreamers.", "pose": "point_up", "emotion": "confident", "prop": "neural_web", "crowd": True, "counter": {"label": "LIVES CHANGED", "from": 1, "to": 340, "duration": 1.9}, "hud_title": "IMPACT MODE", "hud_badge": "STAGE 03", "m1": ("WASTE", "0%"), "m2": ("PURPOSE", "SOARING")},
            {"stage": "STAGE 04 // DAY ONE HUNDRED", "narration": "On day one hundred... you realize you treat every morning with fierce intentionality — because wasting the day feels unforgivable.", "pose": "levitate", "emotion": "transcend", "prop": "hourglass", "counter": {"label": "TOTAL DEPLOYED", "from": 1000000, "to": 100000000, "prefix": "$", "scale": "log", "duration": 2.0}, "hud_title": "ZERO WASTE", "hud_badge": "STAGE 04", "m1": ("INTENTION", "100%"), "m2": ("FULFILLMENT", "PEAK")},
            {"stage": "THE TWIST // YOU ALREADY HAVE IT", "narration": "Now here is the twist... you already wake up every morning with an account that resets to zero at midnight — eighty-six thousand four hundred seconds.", "pose": "shock", "emotion": "twist", "prop": "clock", "counter": {"label": "SECONDS EVERY DAY", "from": 0, "to": 86400, "suffix": " S", "duration": 2.1}, "hud_title": "REAL CURRENCY", "hud_badge": "REVEALED", "m1": ("DAILY GRANT", "86,400 SEC"), "m2": ("ROLLOVER", "NONE")},
            {"stage": "FINAL REALIZATION", "narration": "You would never burn a million dollars scrolling in bed... So why are you burning your seconds?", "pose": "closeup_dramatic", "emotion": "focused", "prop": "hourglass", "counter": None, "hud_title": "SPEND WISELY", "hud_badge": "TODAY", "m1": ("TIME", "PRICELESS"), "m2": ("RESET", "MIDNIGHT")},
        ],
    ),
]


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    # Remove any old json files in weekly_scripts
    for old in OUT_DIR.glob("*.json"):
        old.unlink()

    assert len(SCRIPTS) == 28, f"Expected 28 scripts, got {len(SCRIPTS)}"
    titles = set()
    for idx, sc in enumerate(SCRIPTS, 1):
        assert sc["title"] not in titles, f"Duplicate title: {sc['title']}"
        titles.add(sc["title"])
        assert len(sc["scenes"]) == 7
        word_count = sum(len(s["narration"].split()) for s in sc["scenes"])
        out_path = OUT_DIR / f"{idx:02d}_{sc['slug']}.json"
        out_path.write_text(json.dumps(sc, indent=2), encoding="utf-8")
        print(f"  [{idx:02d}] {sc['title']} ({word_count} words) -> {out_path.name}")

    print(f"\nGenerated all {len(SCRIPTS)} unique Stickadox weekly scripts in {OUT_DIR}")


if __name__ == "__main__":
    main()
