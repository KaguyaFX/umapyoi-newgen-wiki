# Traits, Personalities, and Career Events

Every Umamusume Soul activated at the [Three Goddesses Statue](Summoning-and-Goddesses) randomly receives innate traits and a personality (hover and press `Shift` to view):
- **Uma traits** (2 traits): Innate traits that **remain active permanently regardless of training route, both before and after retirement**.
- **Personality traits** (1 negative + 1 positive): Exclusive to a [career](Training-and-Career) (choosing auto-training clears them); in a career, you keep the negative personality and pick 1 positive personality, which **remain active permanently even after retirement**.

---

## Uma Traits (7 Total)

When a new soul awakens, 2 of the following 7 are rolled at random (no duplicates):

| Trait | Type | Trigger Condition and Effect |
| :--- | :---: | :--- |
| **Afraid of [Mob]** | Negative | Continuously triggers **Fright** when the target mob is within 8 blocks with unobstructed line of sight (1 target rolled randomly from 8 vanilla mobs: **Wolf, Bee, Polar Bear, Spider, Creeper, Zombie, Skeleton, Enderman**) |
| **Afraid of Fire** | Negative | Triggers **Fright** when on fire, in lava, or within 3 blocks of fire, lava, or a lit campfire |
| **Claustrophobic** | Negative | Triggers **Fright** after staying continuously for **30 seconds** indoors (no sky overhead) in a cramped space (paused while sleeping) |
| **Restless** | Negative | Drops mood by **-1** after **5 minutes** without sprinting (timer pauses while sleeping); more likely to trigger the "Want to exercise" event |
| **Curious** | Positive | Raises mood by **+1** when entering a biome never visited before (5-minute cooldown; biomes passed through during cooldown do not consume the trigger); more likely to trigger the "Something new" event |
| **Night Vision** | Positive | Automatically grants continuous Night Vision outdoors at night (no flickering) |
| **Loves Horses** | Positive | Raises mood by **+1** after staying within 8 blocks of a horse, donkey, or mule for **60 seconds**; unlocks the "Want to see... myself?" event |

> [!NOTE]
> **Fright effect**: Lasts 10 seconds and **reduces your Umamusume Soul's stat bonuses by 20%** (never below having no soul equipped); every full 60 seconds spent in Fright has a 50% chance to drop mood by -1. Recovers automatically 10 seconds after leaving the source of fear.

---

## Personality Traits (17 Total)

### Negative Personalities (12 Total; 1 Rolled Randomly at Awakening)

| Personality | Effect | Related Career Events |
| :--- | :--- | :--- |
| **Timid** | 30% chance when hurt to get Slowness I for 3 seconds | Homesick |
| **Cowardly** | Always gets Weakness I for 5 seconds when hurt with no companion (other player, tamed pet, or Iron Golem) within 8 blocks | A bit lonely |
| **Dull** | 50% chance for each mood increase to fail; career event frequency is halved | All events occur half as often |
| **Afraid of the Dark** | Continuously receives Darkness in dark areas with light level ≤ 3 | Don't want to be swallowed by the dark |
| **Glutton** | Hunger drain **+30%** | Craving [Food], Craving a golden carrot (Required) |
| **Picky Eater** | Eating disliked food always drops mood by -1; **eating the same food 3 times in a row** drops mood by -1 | Want soup or stew |
| **Sleepy** | More easily gets Night Owl (threshold without sleeping is halved to 30 minutes) | Sleepy (Required) |
| **Hates Rain** | Drops mood by -1 after being out in the rain for **60 seconds** | Don't want to go out |
| **Lazy** | More easily enters Lazy period (can trigger even at high mood, and at double the chance) | Lazy period |
| **Impatient** | Required event deadlines are 1 turn shorter (4 → 3 turns), and failing deducts 1 extra mood level (-2 total) | All Required events |
| **Fragile** | Chance to lose mood when hurt is doubled (default 50% → **100%**) | — |
| **Light-Averse** | Training points **-10%** outdoors in sunny daytime, **+15%** at night (unchanged indoors or in rain) | — |

### Positive Personalities (5 Total; Choose 1 at the Start of a Career)

| Personality | Effect | Related Career Events |
| :--- | :--- | :--- |
| **Tenacious** | Automatically gains Resistance I at health ≤ 25% | — |
| **Cheerful** | **Halves** the chance of losing mood from all sources | — |
| **Studious** | Grants **+15%** bonus XP from picking up XP orbs | Want to study |
| **Steady** | Grants **+10%** to all training points while mood is Normal, Good, or Great | — |
| **Excitable** | Grants **+20%** training points from combat actions (melee, taking damage, blocking); downside: **pauses action points (AP) recovery for 10 seconds** after fighting or taking damage | Want a fight |

> [!IMPORTANT]
> **Mutually Exclusive Personality Rules** (only the following **2 pairs** cannot be chosen together):
> - When the negative personality is **Fragile**, you cannot choose **Cheerful**;
> - When the negative personality is **Lazy**, you cannot choose **Steady**.

---

## Career Events

During a career, each new turn has a chance to trigger a new career event; press **`J`** at any time to view active events and remaining turns. Events fall into four categories:

- **Optional events (green)**: Last **7 turns** by default; completing grants **+1** mood, and expiring has no penalty.
- **Required events (red)**: Last **4 turns** by default (3 turns with Impatient); completing grants **+1** mood, while **failing to finish in time drops mood by -1 (-2 with Impatient) and reduces all five stats by 2%**.
- **State events (purple)**: Currently only "Lazy period," lasting 7 turns and halving training points; eating a liked food or a mood-boosting food ends it early.
- **Notice events (orange)**: Take effect immediately upon appearing (such as New Year's blessings, random stat gains, or learning a Support Card skill), with no manual completion needed.

### Required Events (3 Total; Prioritize Handling These)

| Event | Source | How to Complete | Notes |
| :--- | :--- | :--- | :--- |
| **Hungry** | All Umamusume | Eat any food (only appears when hunger ≤ 14) | Most common; carrying food lets you clear it instantly |
| **Craving a golden carrot** | Glutton | Eat 1 Golden Carrot | Recommended to keep Golden Carrots on hand with Glutton |
| **Sleepy** | Sleepy | Sleep in a bed | Cancels automatically without penalty at dawn or in dimensions where you cannot sleep |

### General Optional Events (8 Total)

| Event | How to Complete | Practical Tips |
| :--- | :--- | :--- |
| **Want to exercise** | Sprint for 60 seconds total | Tracked cumulatively; stopping midway does not reset progress |
| **Want to race** | Complete 1 quick race or official race meeting | Only appears when carrying a Race Ticket in your inventory; Custom Races do not count |
| **Want a carrot** | Eat a Carrot or Golden Carrot | Eating 1 Golden Carrot clears "Hungry," "Want a carrot," and "Lazy period" all at once |
| **Want a Hachimi drink** | Drink a Hachimi Drink or Hachimi Extreme | — |
| **Want to change clothes** | Swap the Umamusume Apparel in your apparel slot | You must put on a different outfit; leaving the slot empty does not count |
| **Something new** | Enter a biome different from the one you were in when the event appeared | It only needs to differ from that biome, not be unvisited in the whole save |
| **Want to see the sunrise / Want to see the sunset** | Go outdoors under the open sky during sunrise or sunset | Only appears near dawn/dusk; cancels automatically if you miss the time window |

### Trait- and Personality-Exclusive Events (10 Total)

| Event | Source | How to Complete |
| :--- | :--- | :--- |
| **Want to see... myself?** | Loves Horses | Stay within 8 blocks of a horse, donkey, or mule continuously for 30 seconds |
| **Homesick** | Timid | Return within 10 blocks of your respawn point |
| **A bit lonely** | Cowardly | Stay within 8 blocks of another player, tamed pet, or Iron Golem continuously for 60 seconds |
| **Don't want to be swallowed by the dark** | Afraid of the Dark | Stay continuously in a bright area (light level ≥ 12) for 60 seconds |
| **Craving [Food]** | Glutton | Eat the 1 common food randomly specified by the event |
| **Want soup or stew** | Picky Eater | Eat any soup or stew (Mushroom Stew, Rabbit Stew, Beetroot Soup, etc.) |
| **Don't want to go out** | Hates Rain | Stay sheltered indoors continuously for 60 seconds while it rains (cancels automatically if rain stops) |
| **Want a fight** | Excitable | Defeat any 1 hostile mob |
| **Want to study** | Studious | Spend any XP levels (such as enchanting or using an anvil), or learn 1 new skill |
| **Lazy period** (State) | Lazy / Awful mood | Halves training points for 7 turns; eating a **liked food**, **Hachimi Drink**, **cupcake**, or **Golden Carrot** ends it immediately |

### Fixed and Support Card Events (Notice)
**Both New Years** trigger at fixed times in Classic Early January and Senior Early January, granting **3 minutes of Hyper Mood**.

**Support Card events**: When you bring matching Support Cards at the start, a career randomly triggers **Learned [Skill]** (about 90% over the full career), **A lucky find** (+1 to a random one of the five stats), and **Acupuncturist's visit** (40% chance for +1 to all five stat caps; failure drops mood by -1).
