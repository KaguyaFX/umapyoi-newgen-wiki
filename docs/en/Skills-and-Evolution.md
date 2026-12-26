# Skills and Evolution

The mod's built-in **skills** fall into four categories: buff, recovery, debuff, and passive, plus each Umamusume Soul's own unique skill and a Drawback category assigned only by specific races. Normally, press **`↑` / `↓`** to switch skills and **`[`** to spend action points (AP) to activate one; when running live races at the racecourse, skills automatically switch to their dedicated race effects.

---

## Skill Rarities and Acquisition

### 5 Rarity Tiers
- **Normal (silver frame)**: Basic active and passive skills.
- **Upper (gold frame)**: Upgraded versions of normal skills; upgrading at the Skill Learning Table requires already having the corresponding lower skill.
- **Evolved (pink frame)**: Evolved from specific skills by spending a Strange Carat; **cannot** be learned from Skill Books and **cannot** be inherited by the next generation.
- **Unique / Special (rainbow frame)**: Includes each Umamusume Soul's own unique skill (Nyoom before customization), 1 universal unique skill (Japan's #1 Umamusume), and 4 Zodiac Cup-exclusive skills that are **usable only in races**.
- **Drawback (purple frame)**: 3 permanent negative effects assigned only by specific races or Race Circuit conditions to runners. They cannot be activated, learned, inherited, bought, or found in chests, and are not written to the Umamusume Soul.

### Skill Slots and the Skill Learning Table
Every Umamusume Soul starts with **5 skill slots** by default (its unique skill takes 1 slot), which can be expanded using "Memory Increase" Support Cards or a red Memory Factor. Skills can be forgotten for free at a **Skill Learning Table**: place an **unretired** Umamusume Soul in the table, select a skill in the right-hand list, and click "Forget" twice to free the slot (materials are not refunded). The soul's unique skill, rainbow-frame Unique / Special skills, and the last remaining skill on the soul cannot be forgotten.

Place an **unretired** Umamusume Soul into a **Skill Learning Table** to learn, evolve, or forget skills:

| Action | Materials Required | Conditions |
| :--- | :--- | :--- |
| **Learn Basic / Special Skill** | Matching Skill Book ×1 + Carat **×3** | Meets Wit requirement + at least 1 empty slot |
| **Upgrade to Upper Skill** | Matching Skill Book ×1 + Carat **×2** | Meets Wit requirement + already knows the corresponding lower skill (**uses no extra slot**; replaces in place) |
| **Skill Evolution** | Strange Carat **×1** | Meets Wit requirement + select an evolvable skill on the right (replaces in place) |
| **Forget Skill** | Free (no materials refunded) | Select a skill in the right-hand list and click "Forget" twice |

**Common skill sources**:
- **Trainer villagers** Levels 2–5 randomly sell 28 regular Skill Books (excluding evolved skills and Zodiac Cup skills).
- **Support Cards and factor inheritance** Learned for free during training or Three Goddesses inheritance (note: learning via Support Cards or factors requires an empty slot, and does not check the Wit requirement).
- **Winning Twelve Zodiac Cups** When you hold and personally win a Twelve Zodiac Cups race meeting, there is an **8%** chance to receive a rare Skill Book via race meeting mail (60% chance for one of the 4 race-only skills, 40% chance for one of the 8 upper skills).
- **Dungeon and structure chests** Skill Books can be found in chests while exploring the world.

> [!NOTE]
> Evolved skills can **only** be obtained by evolving with a Strange Carat and cannot be learned directly from Skill Books at the Skill Learning Table. Starting in 0.1.3, chests no longer generate Skill Books for evolved skills (a new use for them will be designed later).

### Skill Book Appearance and Tooltips
- **Cover and bookmark**: Cover color indicates skill type (orange for buff, blue for recovery, red for debuff, green for passive), and bookmark color indicates rarity (white for Normal, gold for Upper, pink for Evolved, rainbow for Unique / Special).
- **Tooltip card**: Hover to view learning requirements and survival effects, and hold `Shift` to view race effects.

---

## Unique Skills

Every newly activated Umamusume Soul comes with the unique skill **Nyoom** (takes 1 skill slot, 400 AP, no Wit requirement, rainbow frame). Switch to the second tab on the left of the **Skill Learning Table** ("Unique Skill") to customize a unique skill for the soul for free.

- **One-time customization**: Clicking "Set" twice locks it in permanently. This tab only accepts **unretired** Umamusume Souls, so finish before retiring.
- **Older souls and addon souls**:
  - An older soul from an earlier version that has **Basic Pace** can convert it into a custom unique skill here; if it does not have Basic Pace, learn Basic Pace from a Skill Book first (Normal skill, Wit G- or higher, available from Trainers or chests).
  - A soul from an addon with its own built-in unique skill displays "Built in" and cannot be changed.

### Options and Points
- **Name**: Up to 12 characters.
- **Trigger timing**: Any (+0 pts), Opening leg / Middle leg / Final leg (+1 pt), End straight / End corner (+2 pts; any straight or corner during the Final leg, not only the one before the finish).
- **Limits** (pick up to 2 of different categories, +1 pt each):
  - Distance: Sprint / Mile / Medium / Long
  - Position: In front / Midfield / At back (field split into thirds)
  - Stamina: Stamina above 50% / Stamina below 50%
  - Nearby: Runner within 2 blocks
  - Cost: Costs 1.5% stamina / Slows yourself for 3 s after activating
- **Points and AP**: Available points = `2 + timing points + limit points`, capped at **5 points**. Spend points on the race effects below, up to 4 points per effect. AP cost = `100 + 100 × points spent`.

| Race Effect | 1 pt | 2 pts | 3 pts | 4 pts |
| :--- | :--- | :--- | :--- | :--- |
| **Target speed** | I, 3 s | I, 6 s | I, 9 s | II, 6 s |
| **Release** (final leg triggers only) | Restores 4% saved energy, +0.15 blocks/s on release for 8 s | Restores 8% saved energy, +0.30 blocks/s on release for 8 s | Restores 12% saved energy, +0.45 blocks/s on release for 8 s | Restores 16% saved energy, +0.60 blocks/s on release for 8 s |
| **Restore stamina** | 3% | 6% | 9% | 12% |
| **Slow rivals** (within 4 blocks) | I, 4 s | I, 8 s | II, 6 s | II, 8 s |

- **Survival effect** (pick 1 of 12 Level I effects):
  - 20 s duration: Speed, Haste, Strength, Jump Boost, Resistance, Regeneration, Absorption, Invisibility.
  - 60 s duration: Night Vision, Water Breathing, Fire Resistance, Slow Falling.

### Race and Restriction Rules
- A unique skill can be activated **only once per race** (in the survival world it can be used repeatedly whenever AP is sufficient).
- If the Umamusume Soul's AP cap is lower than its unique skill's AP cost, it can still activate once the **AP bar is completely full**, spending all AP. This applies only to the Umamusume's own unique skill (Nyoom, a customized one, or one built in by an addon), not to Japan's #1 Umamusume or the 4 Zodiac Cup skills.
- Custom unique skills **cannot be forgotten**, have no Skill Book, are not learned from Support Cards or careers, and **cannot be inherited**—they do not produce a green factor on retirement.

---

## Skill Evolution Paths

The only regular way to obtain a **Strange Carat** is by **completing a career** (1 is awarded each time you complete a career). After placing it into a Skill Learning Table, evolvable skills are highlighted on the right:

(PS: Starting in 0.1.3, Highlander first upgrades into the upper skill Mountaintop, which then evolves into I Haven't Lost Yet!)

| Original Skill | Evolved Skill | Wit Required | AP Cost |
| :--- | :--- | :---: | :---: |
| **Dominator** (Upper) | **Requiem** | **A** (13) | 700 |
| **From the Brink** (Upper) | **Trinitas** | **A** (13) | 1250 |
| **Prepared to Die** (Upper) | **Determination** | **A** (13) | 1400 |
| **Mountaintop** (Upper Passive) | **I Haven't Lost Yet!** | **S** (15) | 0 (Passive) |

---

## Complete Data for All Skills

### 1. Speed and Burst Buffs

| Skill Name | Rarity | AP | Wit Req. | Upgrade / Evolution | Survival World Effect | Live Race Effect |
| :--- | :---: | :-: | :-: | :--- | :--- | :--- |
| **Nyoom** | **Unique** | 400 | — | — | Speed I for 20 s (24 s at Wit C+ or higher) | Middle leg: Target speed I for 10 s (12 s at Wit C+ or higher); once per race |
| **Basic Pace** | Normal | 400 | G- | — | Speed I for 20 s (24 s at Wit ≥ C+) | Middle leg: slight speed boost for 10 s (12 s at Wit ≥ C+) |
| **Homestretch Haste** | Normal | 350 | G+ | → In Body and Mind | Speed + Strength for 5 s (Level I; II at Power ≥ B, III at ≥ A) | Final leg: speed boost for 5 s; boost tier increases further at Power B / A |
| **In Body and Mind** | Upper | 650 | F+ | Upgraded from Homestretch Haste | Speed + Strength for 5 s (Level II; III at Power ≥ B, IV at ≥ A) | Final leg: major speed boost for 5 s; increases further at Power B / A |
| **All I Have** | Normal | 400 | G+ | → Prepared to Die | Speed I + Strength I for 5 s (Level II at health < 60%) | Final leg while in 20%–60% position: slight speed boost for 10 s |
| **Prepared to Die** | Upper | 700 | F+ | → **Determination** | Speed II + Strength II for 10 s (Level III at health < 60%) | Final leg while in 20%–60% position: moderate speed boost for 10 s |
| **Determination** | **Evolved** | 1400 | A | Evolved from Prepared to Die | Speed III + Strength III for 15 s | Final leg (non-Long) with Speed/Stamina ≥ S: massive speed boost for 7 s, but stamina drain **×1.7** (ends immediately if exhausted) |
| **Rapid** | Normal | 450 | G+ | → Divine Speed | Speed I (10 s) + Saturation I (0.5 s) | Anytime: slight speed boost for 6 s; restores an extra **3%** stamina if used in the final leg |
| **Divine Speed** | Upper | 1000 | E | Upgraded from Rapid | Speed II (20 s) + Saturation II (1 s) | Anytime: moderate speed boost for 8 s; restores an extra **3%** stamina if used in the final leg |
| **Straightaway Adept** | Normal | 450 | G+ | → Beeline Burst | Speed II for 30 s | On a straight with stamina not below the low line: slight speed boost for 5 s |
| **Beeline Burst** | Upper | 750 | F+ | Upgraded from Straightaway Adept | Speed II for 60 s | On a straight with stamina not below the low line: moderate speed boost for 5 s; if still on a straight when it ends, slight speed boost for another 4 s |
| **Japan's #1 Umamusume** | **Unique** | 1000 | D+ | — | Mood +1 + Strength II (15 s) + Speed II (5 s) | Final leg corner of Medium/Long races: acceleration **×1.5** for 5 s + massive speed boost |
| **Conqueror of Stars** | **Special** | 750 | S | Zodiac Cup exclusive | *Race only (cannot activate in survival)* | Medium/Long: immediately restores **10%** saved energy; for 15 s, release +0.35 blocks/s and saved energy lasts **×1.3**; restores **15%** stamina when stamina is below 50% |
| **Galaxy Destroyer** | **Special** | 700 | S | Zodiac Cup exclusive | *Race only (cannot activate in survival)* | Sprint/Mile: consumes up to 25% stamina (keeps at least 50%), 6 s of zero stamina drain and major flat speed boost |
| **Blueshift** | **Special** | 1000 | S | Zodiac Cup exclusive | *Race only (cannot activate in survival)* | Late/End in the back 40% of the field: empties remaining AP for a 120 s progressive speed boost (gets faster over time, but acceleration slows) and saved energy lasts **×1.2** |

### 2. Recovery and Defense

| Skill Name | Rarity | AP | Wit Req. | Upgrade / Evolution | Survival World Effect | Live Race Effect |
| :--- | :---: | :-: | :-: | :--- | :--- | :--- |
| **Deep Breaths** | Normal | 400 | G+ | → Cooldown | Regeneration I for 6 s (8 s at Wit ≥ D, 10 s at ≥ C+) | Middle leg: restores **5%** stamina |
| **Cooldown** | Upper | 700 | F+ | Upgraded from Deep Breaths | Regeneration II for 6 / 8 / 10 s (same as above) | Middle leg: restores **10%** stamina |
| **One Chance** | Normal | 400 | G+ | → From the Brink | Resistance I (5 s) + Regeneration I (10 s); Level II plus Instant Health I at health < 60% | Medium final leg: restores **3%** stamina + slight speed boost for 5 s |
| **From the Brink** | Upper | 650 | F+ | → **Trinitas** | Resistance II (10 s) + Regeneration II (20 s); Level III plus Instant Health II at health < 60% | Medium final leg: restores **5%** stamina + slight speed boost for 6 s |
| **Trinitas** | **Evolved** | 1250 | A | Evolved from From the Brink | Resistance II (30 s) + Regeneration II (40 s); Level III plus Instant Health II at health < 75% | Outside the opening leg with Stamina ≥ A: restores **10%** stamina + moderate speed boost for 6 s while **ignoring low-stamina slowdown** |
| **Hydrate** | Normal | 350 | F | → Big Eater | Health Boost I + Saturation I + brief Slowness I (duration 4 / 6 / 9 s by Wit) | Middle leg: restores **7%** stamina, slight self-slowdown for 5 s |
| **Big Eater** | Upper | 600 | E | Upgraded from Hydrate | Health Boost II + Saturation II + brief Slowness I (same as above) | Middle leg: restores **12%** stamina, slight self-slowdown for 6 s |
| **Serene** | Normal | 300 | G+ | → Iron Will | Regeneration I (8 s) + **clears Panicking** | **Becomes passive**: with End aptitude ≥ A, in the back 30% of the field, and blocked: saving up **+5%** |
| **Iron Will** | Upper | 1200 | D+ | Upgraded from Serene | Mood +1 + Absorption II (15 s) + Resistance II (15 s) + **clears Panicking** | **Becomes passive**: same conditions as above, saving up **+10%** |

> *Note: Serene and Iron Will are active skills in survival, and automatically turn into 0-cost passive effects at the racecourse; the actual secondary survival effect of Rapid and Divine Speed is Saturation (restoring hunger).*

### 3. Debuff Skills (4)

| Skill Name | Rarity | AP | Wit Req. | Upgrade / Evolution | Survival World Effect | Live Race Effect |
| :--- | :---: | :-: | :-: | :--- | :--- | :--- |
| **Tether** | Normal | 350 | G+ | → Dominator | Slowness II to enemies within 25 blocks (20 s) | Anytime: slightly slows rivals within 2.5 blocks for 5 s |
| **Dominator** | Upper | 550 | F+ | → **Requiem** | Slowness III to enemies within 25 blocks (30 s) | Anytime: slightly slows rivals within 2.5 blocks for 8 s |
| **Requiem** | **Evolved** | 700 | A | Evolved from Dominator | Slowness III to enemies within 35 blocks (60 s) | Guts ≥ A: moderately slows rivals within 3 blocks for 5 s, stamina drain +10%, interrupts cruising rivals' saving up |
| **Redshift** | **Special** | 1200 | S | Zodiac Cup exclusive | *Race only (cannot activate in survival)* | Front/Runaway/Pace in the middle leg: slows rivals within 2 blocks for 3 s and steals 25% saving up; heavily slows rivals at 2–4.5 blocks for 5 s and interrupts saving up |

### 4. Passive Skills (9, All Cost 0 AP)

| Skill Name | Rarity | Wit Req. | Upgrade / Evolution | Survival World Effect | Live Race Effect |
| :--- | :---: | :-: | :--- | :--- | :--- |
| **Highlander** | Normal | G+ | → Mountaintop | Auto step height +0.5 (can walk directly up 1-block-tall blocks) | Applies unconditionally for the entire race: uphill speed loss is halved, and extra uphill stamina drain is reduced by 25% (does not stack with Mountaintop or I Haven't Lost Yet!) |
| **Mountaintop** | Upper | F+ | Upgraded from Highlander → **I Haven't Lost Yet!** | Same as Highlander (step height +0.5) | Same uphill effect as Highlander; Speed and Guts ≥ A: extra slight speed boost when past 60% position in the final leg; stops once back ahead |
| **I Haven't Lost Yet!** | **Evolved** | S | Evolved from Mountaintop | Same as Highlander (step height +0.5) | Same uphill effect as Highlander; Speed and Guts ≥ S: retains a 20% saving-up floor speed at any position; extra major speed boost in the back half of the field during the final leg |
| **Mining Skills** | Normal | G+ | — | Mining speed **+10%** | No race effect |
| **Turf Runner** | Normal | G+ | — | Movement speed **+10%** on grass blocks/dirt paths/nylium | Slightly increases full speed on Turf courses |
| **Dirt Runner** | Normal | G+ | — | Movement speed **+10%** on dirt/sand/podzol | Slightly increases full speed on Dirt courses |
| **Snow Runner** | Normal | G+ | — | Movement speed **+10%** on snow | No race effect |
| **Inquisitive Mind** | Normal | G+ | — | Attack speed **+5%** (**+7.5%** when both Speed and Wit ≥ B+) | Noticeably increases full speed when Speed ≥ S (increases further when Wit ≥ S as well) |
| **Impulse** | Normal | SS+ | — (non-inheritable) | Combines the effects of Highlander, Turf Runner, Dirt Runner, Snow Runner, and Mining Skills | On Turf courses when the Umamusume Soul's innate strategy is Late/End: slight full speed boost for the entire race (+0.05 blocks/s), saved energy lasts **×1.1**, and an extra +0.2 blocks/s when saving up releases, with +10% stamina drain before the final leg |

### 5. Drawback Skills (3, Race-Assigned Only)

Drawback skills are assigned only by specific races or Race Circuit conditions to runners. They cannot be learned, inherited, bought, or found in chests, and are not written to the Umamusume Soul.

| Skill Name | Rarity | Live Race Effect |
| :--- | :---: | :--- |
| **Malacclimatization** | Drawback | Full speed -1.0 blocks/s |
| **Decompensation** | Drawback | Stamina drain ×1.5; drains at least 1% of max stamina per 100 m (including while cruising) |
| **Being the Favourite Is Amazing!** | Drawback | Assigned only by the Race Circuit random condition of the same name; the favourite when betting closes has full speed -0.2 blocks/s |

### 6. Computer Rivals' Unique Skills

Every computer rival carries 1 unique skill: half carry the unique skill matching their own strategy, and the other half draw at random from the 4 universal unique skills. Computer rivals only carry skills they can actually activate—their stats, strategy, distance, surface, and AP cap must all meet the requirements.

| Used By | Name | Trigger and Limits | Effect | AP |
| :--- | :--- | :--- | :--- | :-: |
| Front, Runaway | **Skedaddle** | Final leg, in front | Restores 9% stamina, Target speed I for 3 s | 500 |
| Pace | **Yoink** | End straight | Target speed I for 9 s, restores 3% stamina | 500 |
| Late | **Zoomies** | Final leg, stamina below 50% | Target speed I for 6 s, restores 8% saved energy, release +0.30 blocks/s for 8 s | 500 |
| End | **Kaboom** | End straight | Restores 16% saved energy, release +0.60 blocks/s for 8 s | 500 |
| Universal | **Nyoom** | Middle leg | Target speed I for 10 s (12 s at Wit C+ or higher) | 400 |
| Universal | **Meh** | Final leg | Restores 6% stamina, Target speed I for 3 s | 400 |
| Universal | **YEET** | End straight, stamina below 50% | Target speed II for 6 s, restores 3% stamina | 600 |
| Universal | **Bonk** | Final leg, runner within 2 blocks | Slows rivals within 4 blocks by I for 8 s, restores 6% stamina | 500 |
