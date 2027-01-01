# Race Guide

Live races use an independent racing physics and pacing system where every runner competes under the same speed, acceleration, and stamina rules (sprint bonuses and potions from the survival world do not carry over to the racecourse). By mastering **pre-race aptitudes, gate timing, stamina management, strategies, and passing lanes**, you can win even with slightly lower stats.

---

## How the Five Stats Map to Racing

| Stat | Core Role in Live Races |
| :--- | :--- |
| **Speed** | Determines your **top sprint speed** (scaled by distance aptitude) |
| **Stamina** | Determines your **total stamina bar capacity** (too little stamina causes early slowdown or exhaustion) |
| **Power** | Determines **acceleration** and **gate break burst** (scaled by surface aptitude), and reduces speed and acceleration loss going uphill |
| **Guts** | Lowers the stamina low line, raises floor speed when out of stamina, boosts speed gains from **position fights** and **Final leg duels**, and reduces extra stamina drain while sprinting uphill |
| **Wit** | Determines **action points (AP) recovery speed** for skills during a race, and improves speed gain and stamina savings going downhill |

- In live races, **both unretired and retired Umamusume run at full strength** (unlike the 25% cap in the survival world).
- Mood has a much milder impact in races than in survival (Great +4%, Good +2%, Bad -2%, Awful -4%).

---

## Pre-Race Preparation

Before the race starts, check the race conditions in the terminal preview, on the Course tab of the Race Phone, or on the **race detail page** from your own runner card in the Entries tab:

- **Distance aptitude (Sprint / Mile / Medium / Long)**: Directly scales your speed bonus. `A` is 100%, `S` is 105%, `B` is 90%, `C` is 80%, and from `D` down it drops sharply (`G` leaves only 10%). **Picking races with high distance aptitude matters most.**
- **Surface aptitude (Turf / Dirt / Synthetic)**: Directly scales your acceleration (does not affect the initial burst out of the gate).
- **Weather and ground conditions**:
  - **Sunny / firm** (75%): No penalty.
  - **Rain / yielding** (20%): Acceleration **-5%**, sprint stamina drain **+3%**.
  - **Thunderstorm / heavy** (5%): Acceleration **-12%**, sprint stamina drain **+8%**.
  - In rain and thunderstorms, be sure to save extra stamina early for the Final leg.

### Racecourses, Inner/Outer Courses, and Mid-Race Switches
- Each of the 14 Japanese racecourses, plus ParisLongchamp in France and Santa Anita in the United States, has its own course: bends, chutes (pockets), starts and the final straight differ from venue to venue. The other overseas races are held at the default venue Nullum for now; the URA Finale is held only at five venues (Tokyo, Nakayama, Kyoto, Hanshin, and Hakodate), picking a suitable one at random for your Umamusume's best surface and distance. See [Race and Racecourse Data](Race-List) for the full venue table.
- **Inner / outer courses**: Kyoto, Nakayama, Hanshin, Niigata, Oi, and Funabashi have two courses of one surface. Official races use the course they use in reality; where both courses have that distance and the race does not specify one, a course is picked at random.
- **Mid-race course switches**: The Arima Kinen, Takarazuka Kinen, and 3200 m races at Nakayama and Hanshin start on the outer course and finish on the inner one. The track starts laid out as the outer course and switches to the inner one once the last runner passes the junction (or the leader reaches a deadline). **A player still behind the junction when the course switches is disqualified**, sent to the stand, and given the spectator kit.
- **Niigata straight 1000 m**: A straight course with no turns, used by the Ibis Summer Dash and two other races (the phone shows a 1000 m straight length). On the straight course, duels can trigger soon after the gates open.
- **ParisLongchamp**: Has a Large, Middle, and Small course, plus a 1000 m straight course. ParisLongchamp's False straight counts as a straight, but not as the Final straight.

### Slopes
Of the 14 Japanese racecourses, 11 have uphill and downhill slopes, and ParisLongchamp and Santa Anita have slopes too; Oi, Funabashi, Kawasaki, and the default venue Nullum (where the other overseas races are held) are flat. The steepest uphills are ParisLongchamp 2.4%, Nakayama 2.0%, Chukyo 1.9%, Hanshin 1.5%, Tokyo 1.5%, and Kyoto 1.3%. See [Race and Racecourse Data](Race-List) for each venue's numbers.

On the ParisLongchamp Large course, the climb starts on the backstretch and reaches a 10 m peak in the bend (2.4% at its steepest), then runs downhill to the False straight, with a flat Final straight. Santa Anita's Downhill Turf starts on a hillside and runs downhill (2.2% at its steepest) for a total drop of 11.5 m; Santa Anita's main loop is flat.

Slope effects on speed and stamina scale proportionally with the slope percentage, and slopes under 0.18% count as flat. Effects per 1% slope (from lowest to LG- (level 39) in the matching stat):

| Effect | Stat | Lowest Stat | LG- (Level 39) |
| :--- | :---: | :---: | :---: |
| Uphill: full speed and cruising speed reduced | Power | 3.0% | 0.8% |
| Uphill: acceleration reduced | Power | 25% | 8% |
| Uphill: extra sprinting stamina drain | Guts | 60% | 30% |
| Downhill: full speed and cruising speed increased | Wit | 0.2% | 0.5% |
| Downhill: sprinting stamina drain reduced | Wit | 5% | 20% |

- Cruising uphill still uses no stamina. Going downhill does not affect acceleration, and the initial burst out of the gate is unaffected by slopes.
- Highlander, Mountaintop, and I Haven't Lost Yet! apply unconditionally for the entire race: uphill speed loss is halved, and extra uphill stamina drain is reduced by 25% (holding more than one does not stack).
- **Slope meter**: On sloped racecourses, a slope meter appears above the stamina bar on the left side of the screen, showing the slope underfoot, `▲` uphill / `▼` downhill / gray bar flat, and the terrain from 35 m behind to about 130 m ahead.
- **Pacing tips**: Where you can, get over a steep hill first and sprint after it. At Nakayama, Hanshin, Chukyo, and Tokyo, a hill sits within the final 500 m before the finish line and cannot be avoided, so save extra stamina ahead of time. Steep courses favor Power and Guts, and skills from the Highlander line also help.

---

## The Starting Gate

Once in the stalls, there is **no countdown**. After the message "All in the stalls" appears, the gates swing open suddenly at a **random moment within 2–5 seconds**. Stall numbers appear above the starting gates, with a golden arrow over your own stall.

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
Look at the green stamina bar on the left side of the screen: there is a **white horizontal line (the low line)**, located around **35%** by default (higher Guts lowers it, down to about **27%** at LG- (level 39) Guts and about **26%** at MAX (level 59) Guts).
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
In multi-runner races, your **live position** before entering the Final leg (2/3 of the race) grants two completely different advantages (efficiency depends on your strategy aptitude for that position; hover over an Umamusume Soul and hold `Shift` to see all four. They are inborn and can't be raised by inheritance):

- **Saving up (thin gold bar on the left)**: Running farther back in the pack before the Final leg continuously builds up savings—the farther back you are, the faster it fills.
  - **Lost touch**: If you fall more than **10 blocks** behind **the runner immediately ahead of you**, a "lost touch" notice appears and normal saving up pauses until you speed up and catch back up to the pack. Conversely, if Front Runners or Pace Chasers ahead deliberately pull away by more than 10 blocks—or if the pack stretches out too far—they can intentionally deny a trailing runner saving up by forcing them to lose touch.
  - **Final leg release**: Once you enter the Final leg without being Exhausted, sprinting past normal full speed automatically spends what you saved—**+14% extra speed with no extra stamina drain for that bonus speed** (a full bar provides roughly 24 blocks of extra overtaking distance). Some skills have "Saved energy lasts": at the same speed, the same saved energy covers a longer distance.
- **Lead stamina savings**: Running at the very front before the Final leg (full effect in 1st place, half effect from 2nd place onward in the front group; **excludes Runaway**) directly cuts sprint stamina drain by up to **8%**.

### Blocking and Passing Lanes
Runners have no physical collision with each other, but a wedge-shaped blocking zone extends about **3 blocks** behind each Umamusume—running straight behind the runner ahead forces your speed down, so you must steer diagonally around them early. Hug the inside rail on turns to shorten your distance and save stamina, then swing outside entering the final corner to find an open lane based on where the pack is.

### Position Fights and Final Leg Duels
- **Fighting for position (Front / Runaway only)**: Between 150 m from the start and the first 1/4 of the race, running tightly alongside fellow Front Runners triggers "Fighting for position" for several seconds—a small speed boost (+2% at level 39 Guts), but **greatly increased stamina drain** (Front ×1.4, Runaway ×2.5); ease off in time so you do not collapse late.
- **Duel (all strategies)**: On the **final straight**, if your stamina is ≥ 15% and you run side by side with an opponent in the top half of the field (within **2 blocks** along the course and across it) for **1.5 seconds**, "Duel" triggers—**no extra stamina cost**, boosting both top speed (**+14%** at level 39 Guts, about +16% at level 59) and acceleration (+30% at level 39, about +35% at level 59) until you cross the line, nobody is within **2.5 blocks** of you either way, or you drop below 5% stamina.
  - The bonus depends **only on Guts**. It is counted apart from speed skills, so both work at once. With all stats about equal it is worth roughly Target speed II: about level 1.5 at stat level 10, 1.8 at 18 (SS+), and 2.1 at LG- (level 39). With Guts far below Speed it is worth less than Target speed I.
  - Get **beside** your opponent. Right behind them you are blocked and slowed, and too far to the side doesn't count either.

---

## Using Skills in Races

- Upon entering the racecourse, skills automatically switch to their **race-specific effects** (no longer granting vanilla potion effects); press `[` to activate and `↑` / `↓` to switch.
- A grayed-out skill slot means the current phase, position, or condition is not met (cannot be used); when lit up and your AP bar reaches the white line, you can activate it, and the skill box displays a flame effect while active.
- An Umamusume's own unique skill (Nyoom, or a customized one) can be used only once per race.
- For the exact trigger conditions and effects of every skill in races, see [Skills and Evolution](Skills-and-Evolution).

### Skill Effect Panel
During a race, a **skill effect panel** appears at the top left of the screen, showing all currently active skills and their effects:

<img width="1605" height="980" alt="image" src="https://github.com/user-attachments/assets/d1112e5c-c147-475e-bfae-4bf8f939bb86" />
This image was quickly generated using AI, and I apologize if it looks a little strange? Please review the content below to determine its actual purpose :)

- **Top summary line (wind icon)**: Shows the combined change to the **Umamusume speed bonus**. For example, `+12%` with Speed II (+40%) and Slowness I (-20%) is calculated as `(1 + 0.4) × (1 - 0.2) - 1`. This changes the speed bonus, not your whole speed.
- **Skill rows and time bars**: One row per active skill, showing the skill's icon, one small icon per effect with its level or factor, and a time bar underneath. All time bars share one scale so their lengths can be compared directly. Rows stay on screen for at least **2 seconds**.
- **Rival hindrances**: A rival's hindering skill shows her gate number in a red badge at the right of its row.
- **Stacking and inactive rules**:
  - Among speed effects and among slowness effects, only the **highest active level** counts; a lower level does nothing until the higher one ends.
  - For acceleration effects, only the highest raising effect and the lowest lowering effect apply, and those two multiply; saving rate and stamina use effects **multiply**.
  - An effect that does nothing for now is greyed out and struck through with a white slash. If every effect of a skill is inactive, the skill's icon greys out as well.

| Effect | Icon | Value Shown |
| :--- | :--- | :--- |
| Target speed | Double chevron up | Level `I` – `V` (`X` for Name of Sin) |
| Slowness | Red double chevron down | Level |
| Acceleration | Double chevron right | `×factor` |
| Top speed + | Arrow up under a bar | `+ blocks/s` |
| Stamina use | Battery | `×factor` |
| No stamina used | Battery with a pause sign | — |
| Stamina back | Battery with a plus | `+%` |
| Ends when stamina runs out | Small sideways battery after the time bar | — |
| Saving rate | Arrow into a tray | `×factor` |
| Lost touch (nothing saved up) | Cross over the tray | — |
| Release + | Arrow out of the tray | `+ blocks/s` |
| Saved energy lasts | Arrow out of the tray (same as Release +) | `×factor` |
| Keep bonus | Lock (keeps the full speed bonus even below half stamina) | — |
