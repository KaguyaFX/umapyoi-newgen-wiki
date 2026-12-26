# Retirement, Graduation, and Factor Inheritance

After training finishes, place the Umamusume Soul into a **Retire Register Lectern** (Carat + 3× Gold Ingot + Lectern) to complete retirement registration—graduation (full awakening).

The Umamusume Soul is not consumed upon retirement. It stays in its original slot and can still be equipped, entered in races, and used for skills. Its five-stat effectiveness in the survival world rises from **25% during training to 100%**, and the item gains an enchantment glint and displays a gold Total Ranking at the top. At the same time, it generates an **Umamusume Spirit** item recording this run's factors and parents for passing down to the next generation.

A retired soul **cannot** enter a training terminal, and cannot use a Skill Learning Table to learn, evolve, or forget skills or customize a unique skill (these must be done before retiring); all existing traits, personalities, food preferences, skills, and race history are kept intact.

> [!NOTE]
> - **When you can retire**: On the **auto-training** route, you can retire anytime after completing at least 1 round; on the **career** route, you must wait until all 62 turns of the career are complete before retiring.
> - **Breeding strategy and transition notes**: This page is a reference for the rules. For breeding plans, legacy parent picks, and an old-vs-new overview, see the [New Inheritance Guide](New-Inheritance-Guide).

---

## Factor Effects Quick Reference

Factors are divided by colour into four types: **Blue (five stats), Red (aptitudes and extra stats), Green (unique skill), and White (skills and experiences)**. Levels are written **I to V**:

| Type | Factor Name | Max Level | Parent Effect (at Level L) | Grandparent Effect (Up to 4) |
| :--- | :--- | :---: | :--- | :--- |
| **Blue** | Speed / Stamina / Power / Guts / Wit | V | Stat cap `+L`; starting value `+1` (I, II) / `+2` (III, IV) / `+3` (V) | Stat cap `+1` (I, II) / `+2` (III, IV) / `+3` (V); starting value `+1` from III |
| **Red (Aptitude)** | Turf / Dirt / Sprint / Mile / Medium / Long | V | Counts at full level toward matching aptitude (see below) | Counts at half level toward matching aptitude (see below) |
| **Red (Extra Stat)** | Physique | III | Level I `+1`; Level II `+2` (1 in 3 chance of `+1`); Level III `+3` (max Physique 5) | Half level rounded down (`+1` at II and III) |
| **Red (Extra Stat)** | Talent | III | Level I `+1`; Level II `+2` (1 in 3 chance of `+1`); Level III `+3` training book uses | Half level rounded down (`+1` at II and III) |
| **Red (Extra Stat)** | Memory | III | Level I `+1`; Level II `+2` (1 in 3 chance of `+1`); Level III `+3` skill slots | Half level rounded down (`+1` at II and III) |
| **Red (Extra Stat)** | Action Pt | III | Level I `+100`; Level II `+200` (1 in 3 chance of `+100`); Level III `+300` extra AP cap | Half level rounded down (`+100` at II and III) |
| **Green** | Unique Skill (only addon-provided built-in unique skills, or green factors kept on older Spirits) | I | Teaches the skill if a free skill slot is available | Does nothing |
| **White** | Skill Factor (inheritable skills, including Basic Pace) | V | Chance to teach the skill (**100%** at Level IV or higher; needs an empty slot) | Does nothing |
| **White** | Speed / Stamina / Power / Guts / Wit Experiences | V | **Cap only**: each level has a 50% chance of `+1` (average `+2.5` at Level V); no longer raises starting value | Does nothing |
| **White** | Effective Learning | V | Chance to add up to `+L` training book uses (guaranteed `+5` at Level V) | Does nothing |
| **White** | Action Planning | V | Chance to add up to `+(L × 100)` extra AP cap (guaranteed `+500` at Level V) | Does nothing |

### Aptitude Inheritance Thresholds
Levels of the same aptitude factor add up across both generations—**parents count at full value, grandparents at half**. Each new generation is counted from her **inborn starting aptitude**, and an aptitude can reach **S** at most:
- Total effective level **1 / 4 / 7 / 10** raises the aptitude by **+1 / +2 / +3 / +4 grades**.
- An inborn `C` needs a total of 4 to reach `A`, `D` needs 7, and `E` needs 10; an inborn `F` can reach `B` at most, and `G` can reach `C` at most.
- Going from `A` to `S` takes **3 more grades**: an inborn `A` needs a total of 7 to reach `S`, an inborn `B` needs 10; an inborn `C` or lower cannot reach `S`.

---

## Retirement Factors and Levels

Every Umamusume Spirit produced on retirement contains **1 blue factor + 1 red factor** (only a soul with an addon-provided built-in unique skill also produces **1 green factor (Level I)**; otherwise it normally has no green factor), plus white factors rolled by chance, and records its **two parents** (name, blue factor, and red factor).

Levels rolled directly on retirement cap at **III**; **IV and V** can only be reached by merging at the Factor Research Table (Physique, Talent, Memory and Action Points stop at III).

| Factor Type | Selection Rule | Base Level | Higher-Level Threshold and Range |
| :--- | :--- | :---: | :--- |
| **Blue** | Drawn weighted by the five stats: higher stats are more likely (~20% for Speed if trained evenly; 60%–80% if trained only in Speed) | I–II | That stat at **B or better** → **I–III** |
| **Red** | **80%** an aptitude (config `aptitude_factor_chance`), drawn from aptitudes at **A or better** (or her best ones if she has no A); **20%** Physique, Talent, Memory, or Action Pt (5% each) | I–II | Total rating at **UG- or better** → **I–III** |
| **Green** | Produced only when the soul has an addon-provided built-in unique skill (custom unique skills and Basic Pace do not produce green factors) | I | Fixed at **I** |
| **White** | Each stat experience, Effective Learning, Action Planning, and each learned inheritable skill (including Basic Pace) rolls independently (custom unique skills, the 4 evolved skills, Iron Will, Japan's #1 Umamusume, and other non-inheritable skills do not produce skill factors) | 0–III (0 = none) | Max **III** on retirement |

> [!NOTE]
> Each Umamusume's retirement result is fixed to its own number assigned when the soul is created at the Three Goddesses Statue (older souls receive one the first time they are placed on a Retire Register Lectern). Taking her in and out or enchanting **no longer changes** the result; raising her stats or learning skills before registering can still change it, since factors follow her stats and skills.

### Umamusume Spirit Tooltip
Hovering over an Umamusume Spirit displays her name, coloured plates with levels for her blue, red, and green factors, her two parents below with their blue and red factors, and the white factor count with a `Shift` prompt. Holding `Shift` displays the white factors instead. Spirits that have been unlocked for decomposition display their remaining coloured decomposition count in the corner.

---

## Three Goddesses Statue Inheritance Rules

When activating a Faded Umamusume Soul at a [Three Goddesses Statue](Summoning-and-Goddesses), you may place **2** Umamusume Spirits in the left and right slots (0 or 2; all three characters must be different, though different costumes of the same character count as different). **Spirits are not consumed** and can be reused indefinitely.

- **Parents and grandparents**: Both parent Spirits apply at full value, and each Spirit's recorded parents (up to 4 grandparents, which may repeat) apply at half rules; grandparent white factors, green factors, and skills do nothing.
- **Starting Physique of new souls**: Newly activated souls start with **2 Physique** (2 trainings; previously 1); Physique factors raise it up to 5. Existing souls keep their original Physique.
- **Grace cost**: Breeding with two Spirits consumes **Grace** stored in the statue: base **8**, plus **2** per level of blue and aptitude factors, plus **8** per level of Physique, Talent, Memory, and Action Pt factors across both parent Spirits. Green factors, white factors, and grandparents cost nothing. A usual pair costs **20–30** Grace. If Grace is insufficient, the statue waits until enough is offered; activating without Spirits stays free. The statue screen displays the cost against stored Grace (green when sufficient, red when not).
- **New soul preview**: With two Spirits placed, hover over the empty **result slot** to see guaranteed bonuses (stat caps, Physique and other extra stats, aptitude shifts such as Turf Aptitude `G → D`) and which parent or grandparent provides them. White factors and skills are left out because they are chance-based.
- **Older Spirits**: Spirits from earlier versions remain usable. They may still hold multiple coloured factors and higher levels, have no parents recorded, and factors they already have can still be upgraded at the Research Table.

---

## Factor Study Book, Decomposition Table, and Research Table

### Factor Study Book
Shaped crafting recipe: top row `Carat + Water Bottle + Carat`, center `Book`. The water bottle returns as an empty Glass Bottle. Used to unlock an Umamusume Spirit for decomposition.

### Factor Decomposition Table
- **Layout**: Left side has the Spirit slot, the Factor Study Book slot, and your inventory; right side lists coloured factors and white factors separately, with the selected factor shown in a bar at the top.
- **Unlocking**: Before paying, you can inspect all factors freely. With a **Factor Study Book** placed in the book slot, clicking prompts to unlock the Spirit (`-1` Factor Study Book) and confirming pays the book.
- **Extracting coloured factors**: Once unlocked, a Spirit can give up **2 coloured factors** (tracked on the Spirit). Picking a factor prompts to decompose it (`-1` decomposition use); confirming extracts it as a **Factor Shard** into your inventory. **Green factors can now be extracted.**
- **Extracting white factors**: Does not use the coloured decomposition count, but taking one out **destroys another white factor on the Spirit at random**; extracting the last remaining white factor is free.
- **Level loss**: Every factor extracted has an **80%** chance to lose 1 level (Level I stays Level I).
- **Progress saved**: Decomposition progress stays on the Spirit—you can stop at any time, take it out, return to it later, or breed with it.
- **Scrap**: Clicking the Scrap button turns the Spirit into **2 Carats**, or **1 Carat** if it has already been unlocked; the confirmation box turns orange and asks a second time before scrapping.
- **Result bar**: After taking a factor, the top bar displays what was gained (with any level change) and what was lost.

### Factor Research Table
- **Layout**: Four slots in one row—Carat slot with a rainbow bar beside it, Spirit (or shard), shard, and result.
- **Merge uses**: Each Carat converts immediately into **2 merge uses**, stored up to **10** (hover the bar to see `X / 10`); extra Carats wait in the slot. Carats and uses stay stored in the table; breaking it drops the remaining Carats, while stored uses are lost.
- **Merging rules**: Every merge consumes **1 use**. When combining two identical factors, equal levels produce the next level (up to the factor's max level), while different levels keep the higher one.
- **Capacity and shard rules**: A Spirit holds at most **1 blue**, **1 red** (aptitude or extra-stat type), and **1 green** factor, plus any number of white factors. Coloured shards only merge with the exact same factor; multiple white shards can be bundled together into a single shard.
- **Preview and refusal**: The top bar shows what changes (for example, `Speed II → III`, adding a white skill), or explains why no result is produced (missing materials, conflicting blue/red/green factor, mismatched factor types, no level change, or not enough merge uses). Merges that change nothing are refused without consuming shards or uses.
- **Parents preserved**: Merging into a Spirit **keeps its recorded parents**, and it still counts as a grandparent when bred later.
