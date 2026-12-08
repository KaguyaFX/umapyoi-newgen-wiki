# Race Guide

Live races use an independent racing physics and pacing system where every runner competes under the same speed, acceleration, and stamina rules (sprint bonuses and potions from the survival world do not carry over to the racecourse). By mastering **pre-race aptitudes, gate timing, stamina management, strategies, and passing lanes**, you can win even with slightly lower stats.

---

## How the Five Stats Map to Racing

| Stat | Core Role in Live Races |
| :--- | :--- |
| **Speed** | Determines your **top sprint speed** (scaled by distance aptitude) |
| **Stamina** | Determines your **total stamina bar capacity** (too little stamina causes early slowdown or exhaustion) |
| **Power** | Determines **acceleration** and **gate break burst** (scaled by surface aptitude) |
| **Guts** | Lowers the stamina low line, raises floor speed when out of stamina, and boosts speed gains from **position fights** and **Final leg duels** |
| **Wisdom** | Determines **action points (AP) recovery speed** for skills during a race |

- In live races, **both unretired and retired Umamusume run at full strength** (unlike the 25% cap in the survival world).
- Mood has a much milder impact in races than in survival (Great +4%, Good +2%, Bad -2%, Awful -4%).

---

## Pre-Race Preparation

Before the race starts, check the race conditions in the terminal preview or on the Course tab of the Race Phone:

- **Distance aptitude (Sprint / Mile / Medium / Long)**: Directly scales your speed bonus. `A` is 100%, `S` is 105%, `B` is 90%, `C` is 80%, and from `D` down it drops sharply (`G` leaves only 10%). **Picking races with high distance aptitude matters most.**
- **Surface aptitude (Turf / Dirt / Synthetic)**: Directly scales your acceleration (does not affect the initial burst out of the gate).
- **Weather and ground conditions**:
  - **Sunny / firm** (75%): No penalty.
  - **Rain / yielding** (20%): Acceleration **-5%**, sprint stamina drain **+3%**.
  - **Thunderstorm / heavy** (5%): Acceleration **-12%**, sprint stamina drain **+8%**.
  - In rain and thunderstorms, be sure to save extra stamina early for the Final leg.

> [!NOTE]
> All tracks in the current version are flat, with **no uphill or downhill speed or stamina modifiers** (hills outside the turns are purely background scenery). Slope mechanics will be added in a future update.

---

## The Starting Gate

Once in the stalls, there is **no countdown**. After the message "All in the stalls" appears, the gates swing open suddenly at a **random moment within 2–5 seconds**.

The indicator board overhead starts with **3 green lights**, meaning you are allowed at most 2 accidental movement key presses (`W/A/S/D/Space`).

Move 1 time → yellow light warning; move 2 times → 1 red light left as your final warning;

**Move a 3rd time → all red lights, guaranteeing a "late out" (late start)** when the gates open (stuck in place for **0.5 seconds** before moving).
**Do not hold `W` in advance**: if you are still holding forward when the gates open, the input is ignored and you must **fully release the movement key and press it again** to start running. The right approach is to **keep your hands off the keys, watch the gate closely, and press forward the instant you see it open or hear the gate sound**.

---

## Pacing and Stamina Management

On the track you only need to control two speeds, and all acceleration and deceleration carry momentum:

- **Walking (Cruising)**: Slightly slower, **consumes no stamina at all**.
- **Sprinting (Full speed)**: Accelerates gradually to top speed based on Power, **consuming stamina in proportion to how far above cruising speed you run**; running on outer lanes covers more blocks and drains slightly more stamina.
- **Smooth key release**: Releasing the movement key lets you coast smoothly for about 1 second and automatically exit sprinting, making it easy to ease back into cruising without braking abruptly.

### Two Things to Watch Out For
> [!WARNING]
>
> Never jump while running. Every jump immediately deducts stamina equal to 10 blocks of full-speed sprinting, and jumping too much will run you straight into exhaustion.
>
> Avoid sharp side-to-side weaving. Cutting sideways too fast triggers the "Swerving" alert and sharply slows you down (up to **-30%**). When you spot a slower runner ahead, steer diagonally ahead of time to change lanes smoothly.

### Four-Phase Pacing System
Every race is divided into four phases by distance covered, and **the value of sprinting differs drastically by phase**:

| Phase | Distance | Effect |
| --- | --- | --- |
| Opening leg | First 1/6 | Normal speed boost, normal stamina drain |
| Middle leg | 1/6 – 2/3 | **Smaller sprint boost (×0.8)** |
| Final leg | 2/3 – 5/6 | **Huge sprint boost (×1.15)**, releases saving up, heavy stamina drain (×1.3) |
| **Last spurt** | Final 1/6 | Same high burst and heavy stamina drain as Final leg |

### Low Line and Exhaustion
Look at the green stamina bar on the left side of the screen: there is a **white horizontal line (the low line)**, located around **35%** by default (higher Guts lowers it, down to about **27%** at MAX Guts).
Dropping below the white line turns the stamina bar orange/red and causes your speed bonus to fall in steps—the lower your stamina, the slower you go (higher Guts keeps more floor speed).
Once stamina hits empty, you become "Exhausted"—cruising and sprint speed plummet, acceleration is halved, jumping is disabled, skill AP stops recovering, and it only clears once stamina recovers to 10% (standing still takes over 20 seconds, or use a recovery skill).

---

## Stage 3: Strategies, Saving Up, Blocking, and On-Track Contests

### 5 Innate Strategies
Each Umamusume has a fixed primary strategy (cannot be switched for now), which determines the base speed profile across race phases:
- **Runaway / Front (Front Runner)**: Fastest opening acceleration and early pace, slightly lower Final leg base cap
- **Pace (Pace Chaser)**: Balanced and steady across all phases
- **Late (Late Surger) / End (End Closer)**: Slower opening acceleration, but **highest base speed in the Middle leg and Final leg**

### Saving Up and Lead Stamina Savings
In multi-runner races, your **live position** before entering the Final leg (2/3 of the race) grants two completely different advantages (efficiency depends on your aptitude for that running position):

- **Saving up (thin gold bar on the left)**: Running farther back in the pack before the Final leg continuously builds up savings—the farther back you are, the faster it fills.
  - **Lost touch**: If you fall more than **10 blocks** behind **the runner immediately ahead of you**, a "lost touch" notice appears and normal saving up pauses until you speed up and catch back up to the pack. Conversely, if Front Runners or Pace Chasers ahead deliberately pull away by more than 10 blocks—or if the pack stretches out too far—they can intentionally deny a trailing runner saving up by forcing them to lose touch.
  - **Final leg release**: Once you enter the Final leg without being Exhausted, sprinting past normal full speed automatically spends what you saved—**+14% extra speed with no extra stamina drain for that bonus speed** (a full bar provides roughly 24 blocks of extra overtaking distance).
- **Lead stamina savings**: Running at the very front before the Final leg (full effect in 1st place, half effect from 2nd place onward in the front group; **excludes Runaway**) directly cuts sprint stamina drain by up to **8%**.

### Blocking and Passing Lanes
Runners have no physical collision with each other, but a wedge-shaped blocking zone extends about **3 blocks** behind each Umamusume—running straight behind the runner ahead forces your speed down, so you must steer diagonally around them early. Hug the inside rail on turns to shorten your distance and save stamina, then swing outside entering the final corner to find an open lane based on where the pack is.

### Position Fights and Final Leg Duels
- **Fighting for position (Front / Runaway only)**: Between 150 m from the start and the first 1/4 of the race, running tightly alongside fellow Front Runners triggers "Fighting for position" for several seconds—a small speed boost (+2% at MAX Guts), but **greatly increased stamina drain** (Front ×1.4, Runaway ×2.5); ease off in time so you do not collapse late.
- **Duel (all strategies)**: On the **final straight**, if your stamina is ≥ 15% and you run neck and neck with an opponent in the top half of the field for **2 seconds**, "Duel" triggers—**no extra stamina cost**, boosting both top speed (+4% at MAX Guts) and acceleration (+30% at MAX Guts) until you cross the line, pull away from the rival, or drop below 5% stamina.

---

## Using Skills in Races

- Upon entering the racecourse, skills automatically switch to their **race-specific effects** (no longer granting vanilla potion effects); press `[` to activate and `↑` / `↓` to switch.
- A grayed-out skill slot means the current phase, position, or condition is not met (cannot be used); when lit up and your AP bar reaches the white line, you can activate it, and the skill box displays a flame effect while active.
- For the exact trigger conditions and effects of every skill in races, see [Skills and Evolution](Skills-and-Evolution).
