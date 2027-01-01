# Becoming an Umamusume: Soul, Stats, and Status

After equipping an **Umamusume Soul**, you gain an Umamusume's appearance, bonuses from the five stats, active/passive skills, and a set of characteristics related to food and drink, mood, and the environment.

---

## Umamusume Soul Growth Stages

An Umamusume Soul goes through different stages during training, which directly affects how much of its strength applies in the **survival world**:

| Stage | Equippable | Survival Stat Effectiveness | Notes |
| :--- | :---: | :---: | :--- |
| **Faded Umamusume Soul** | No | — | Raw item drawn from a pedestal; must first be activated at a [Three Goddesses Statue](Summoning-and-Goddesses) |
| **Newly Activated ("Undecided" Route)** | **No** | — | Must first be placed in a Training Terminal or Self-Training Terminal to choose a route |
| **In Training** (Auto-Training / Career) | Yes | **25%** | Use skills, build stats, and enter races normally (calculated at full value at the racecourse) |
| **Career Complete (Pending Registration)** | Yes | **25%** | Can still learn skills, but must retire at a Retire Register Lectern to achieve graduation (full awakening) |
| **Retired (Graduation)** | Yes | **100%** | The item gains an enchantment glint and shows a gold Total Ranking; **the Umamusume Soul itself does not disappear** |

> [!TIP]
> Only dying **during a career** deducts 10% of the five stats and drops mood to Awful (can be negated with the Sorrow blessing). Souls in auto-training, with a completed career, or already retired suffer **no stat penalty** on death.

---

## Effects of the Five Stats and Extra Stats

Each of the five stats ranges from `G-` (0) to `MAX` (59), with `LG-` (39) to `LSS+` (58) forming the L tier. The initial cap is usually `SS+` (18), and can be raised up to `MAX` (59) through dual-parent blue factor inheritance, notepads, or events. Past `SS+`, stat gains scale slightly more slowly.

### Effects of the Five Stats in Survival and Races

| Stat | Survival World Effect | Live Race Effect |
| :--- | :--- | :--- |
| **Speed** | Increases **sprint speed** and **swim speed** (at `LG-` (level 39), about +70% sprinting and +99% swimming) | Determines the top sprint speed cap |
| **Stamina** | Increases **max health** (about +16.6 health at level 39, about +19.1 at level 59) and greatly reduces hunger drain | Determines the total capacity of the race stamina bar |
| **Power** | Increases **attack damage** (about +166% at level 39, about +191% at level 59) | Determines acceleration and burst out of the gate, and reduces speed and acceleration loss going uphill |
| **Guts** | Increases **armor** and **armor toughness** (about +4.1 armor and +3.3 toughness at level 39, about +4.8 and +3.8 at level 59) | Lowers the low line, raises floor speed when out of stamina, strengthens position fights and final leg duels, and reduces extra stamina drain while sprinting uphill |
| **Wit** | Determines the **max action points (AP)** cap and skill evolution threshold | Increases AP recovery speed during races, and improves speed gain and stamina savings going downhill |

> [!NOTE]
>
> Regardless of how high or low the five stats are, equipping any valid Umamusume Soul grants base physical bonuses: **max health +1 heart** and **movement speed +5%**.
>
> **Growth rates** (such as Speed +20%) affect not only training growth, but also directly amplify the final output of the corresponding stat in the survival world.

### Extra Stats
- **Physique**: Defaults to 2 for newly activated souls (existing souls keep their previous value; up to 5 via factor inheritance). Auto-training consumes 1 point per training session; at the start of a career, Physique is factored in once to determine the guaranteed minimum and Support Card durability.
- **Talent (Learning Uses)**: Defaults to 6. Consumes 1 point when right-clicking directly to read training Notepads/Writings/Scrolls.
- **Memory (Skill Slots)**: Defaults to 5 slots (the unique skill takes 1 slot), determining how many skills can be learned at most.
- **Action Points (AP)**: The resource spent to cast active skills. Normally regenerates automatically at **20 points/sec**; higher Wit increases the cap.

---

## 5 Mood Levels (Motivation)

Mood acts as a direct multiplier on survival stats, career training points, and race performance:

| Mood | Survival Stats & Training Points Multiplier | Live Race Multiplier |
| :---: | :---: | :---: |
| **Great** | **+25%** | +4% |
| **Good** | **+10%** | +2% |
| **Normal** | Baseline (0%) | Baseline (0%) |
| **Bad** | **-10%** | -2% |
| **Awful** | **-25%** | -4% |

**Common ways to raise mood**: eating specialty sweets/Hachimi Drinks, eating a **golden carrot** (always +1), eating a regular carrot (25% +1), eating that soul's **liked foods** (always +1), sleeping through a full night (+1, or +2/+3 with the Slumber blessing), completing career events, or letting the Happiness blessing expire naturally.

**Common ways mood drops**: taking ≥ 2 hearts of damage in a single hit (50% chance), eating raw meat/disliked foods/Royal BitterJuice/rotten flesh/poisonous potatoes/spider eyes, nearby explosions (50% within 8 blocks; wind charges do not count) or lightning strikes (30% within 32 blocks), wearing a regular helmet for 5 minutes, or negative traits and failed events.

> [!TIP]
> Triggering another mood increase while mood is already **Great** grants **Hyper Mood** for 1 minute (levels can stack infinitely): temporarily raises all five stat grades and **halves the AP cost** of active skills.

---

## 5 Exclusive Status Effects

All of the effects below can be removed by **drinking milk** or **unequipping the Umamusume Soul**:

(Note: Removing negative effects by unequipping the Umamusume Soul is currently an expected behavior without a proper solution yet. This issue may be fixed in the future.)

| Status | Trigger | Effect | Special Removal |
| :--- | :--- | :--- | :--- |
| **Hyper Mood** | Raising mood again at Great mood; or a career New Year event | Temporarily raises all five stats (+1 grade per level) and **halves active skill AP cost** | Expires on its own (default 1 minute / New Year 3 minutes) |
| **Panicking** | 50% chance to trigger when taking heavy damage (≥ 2 hearts) at Awful mood | Lasts 3 minutes and **completely stops AP regeneration** (if you have Hyper Mood, it is consumed first to negate this) | Skills: Serene, Iron Will |
| **Slow Metabolism** | 5% chance to trigger when consuming Hachimi Extreme or a Sweet Cupcake | Lasts 3 minutes: **Speed bonus drops to zero**, but health and armor bonuses are each **+5%** | Wait for it to expire or drink milk |
| **Night Owl** | Gained after going 3 consecutive in-game days (60 minutes) without sleep when Phantoms can spawn (halved to 30 minutes with Sleepy) | Lasts indefinitely; **blocks all normal ways of raising mood** and triggering Hyper Mood | **Removed immediately upon lying in a bed** (no need to sleep the whole night) |
| **Fright** | Triggered by negative traits such as "Afraid of [Mob]", "Afraid of Fire", and "Claustrophobic" | Lasts 10 seconds, **reducing Umamusume Soul bonuses by 20%**; lasting a full 60 seconds has a 50% chance to drop mood | Move away from the source of fear and wait 10 seconds |

---

## Specialty Foods and Drinks & Food Preferences

### 8 Specialty Foods and Drinks (No Cooldown; Drinks Can Be Consumed at Full Hunger)

| Food / Drink | Hunger / Saturation | Core Effect | Crafting Recipe (Shapeless) |
| :--- | :---: | :--- | :--- |
| **Hachimi Drink** | 2 / 2.4 | Mood **+1** | Honey Bottle + 2× Sugar + Water Bucket |
| **Hachimi Extreme** | 4 / 6.4 | Mood **+2**; 5% chance of Slow Metabolism for 3 minutes | 2× Honey Bottle + 2× Sugar + Water Bucket |
| **Plain Cupcake** | 7 / 7.0* | Mood **+1** | Carrot + Wheat + Egg + Sugar + Milk Bucket |
| **Sweet Cupcake** | 9 / 9.4* | Mood **+2**; 5% chance of Slow Metabolism for 3 minutes | 2× Carrot + Wheat + Egg + 2× Sugar + Milk Bucket |
| **Vital 20** | 2 / 2.4 | Immediately restores **20%** max AP | Carrot + Nether Wart + Sugar + Water Bucket |
| **Vital 40** | 2 / 2.4 | Immediately restores **40%** max AP | 2× Carrot + Redstone Dust + Nether Wart + Sugar + Water Bucket |
| **Vital 65** | 2 / 2.4 | Immediately restores **65%** max AP | 2× Carrot + Redstone Dust + Glowstone Dust + Nether Wart + Sugar + Water Bucket |
| **Royal BitterJuice** | 2 / 2.4 | **Instantly refills 100% AP**, but mood **-1** | Wheat Seeds + Glistering Melon Slice + Redstone Dust + Nether Wart + Water Bucket |

*\* Cupcakes count as sweets favored by Umamusume; the extra +2 hunger / +1 saturation when eaten while wearing an Umamusume Soul is already included.*

### Food Preferences
Every soul activated at a Three Goddesses Statue is randomly assigned **2 liked foods** and **1 disliked food** from 18 common vanilla foods (bread, baked potatoes, cooked meats/fish, apples, berries, pumpkin pie, stews, honey bottles, etc.) (hold `Shift` to view):
- Eating a **liked food**: always mood **+1**.
- Eating a **disliked food**: 50% chance of mood **-1** (always -1 with the Picky Eater personality; negated by the Survival blessing).

---

## General Umamusume Characteristics

Active whenever you wear an Umamusume Soul:
- **Prefers Carrots and Sweets** Eating carrots, golden carrots, cookies, pumpkin pie, and cupcakes restores an extra 2 hunger and 1 saturation.
- **Cannot Ride Horses** Unable to ride horses, donkeys, mules, skeleton horses, and zombie horses (llamas and camels can still be ridden).
- **Fragile Legs** Falls are no longer counted 1 block higher (stepping off a 3-block ledge no longer causes fall damage); a fall that already deals damage deals **1 extra damage**, which armor and Feather Falling still reduce. There is no built-in jump height bonus (stepping up 1-block ledges requires learning passive skills such as Highlander).
- **Hungrier While Sprinting** Hunger drain while sprinting is increased by an extra +20%.
- **Sensitive Ears and Helmet Discomfort** Nearby explosions (within 8 blocks; wind charges from players and breezes do not count) or lightning strikes (within 32 blocks) can drop mood (30-second cooldown after triggering); wearing a regular helmet, pumpkin, or head in the helmet slot for a cumulative 5 minutes drops mood by 1 level (resets when sleeping or removing it).
- **Sensitive Stomach** When eating foods with negative effects (such as rotten flesh, poisonous potatoes, or pufferfish), the duration of those negative effects is doubled.
