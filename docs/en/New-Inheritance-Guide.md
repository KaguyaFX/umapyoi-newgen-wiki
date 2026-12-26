# New Inheritance Guide

> Applies to: **0.2.1 beta** and later.

Version `0.2.1` completely reworks the factor and inheritance system. The main goal is to curb the stat inflation of earlier versions and fix the loose flow and hard-to-follow progression of the old setup.

Built on the original Umapyoi framework, this new system borrows from the pedigree design of the original *Umamusume* game as well as real-world horse breeding logic.

Unlike the original game, where training scenarios carry most of the stat-cap growth, stat caps in this mod are still decided primarily by pedigree inheritance and actual training.

That said, this rework may not have solved every theoretical pain point, and it may even have introduced new tediousness :(
So if you have any questions, suggestions, or complaints while playing, feedback is always welcome. Because the strategic depth and underlying rules have changed significantly in this version, this page serves as a transition guide from the old inheritance system to the new one. For basic retirement steps and reference rules, see [Retirement, Graduation, and Factor Inheritance](Retirement-and-Inheritance).

Compared to earlier versions, the new system spreads direct stat gains that used to be packed into a single inheritance across a multi-generation pedigree and subsequent training, while adding resource costs to decomposition, merging, and breeding. (Although durability limits on Spirits were considered early in the design,) Spirits carried over from older saves remain compatible and usable.
Below is a side-by-side comparison of the old and new systems:

| Mechanic | Old Version | Current Version (0.2.1+) |
| :--- | :--- | :--- |
| **Blue factor bonus** | Raised both cap and starting value equally | Cap rises as before; starting value rises slightly (+1 at I–II, +2 at III–IV, +3 at V) |
| **Red factor pool** | Physique, Talent, Memory, Action Pt only | Adds **6 aptitudes** (Turf, Dirt, Sprint, Mile, Medium, Long), with an 80% chance to roll an aptitude on retirement |
| **Max level on retirement** | Up to V | Up to **III**; higher levels require merging at the Factor Research Table |
| **Factor roll tendency** | Completely random | **Depends on the Umamusume's own stats and aptitudes** (see below) |
| **Grandparent lineage** | Not counted | Contributes half value (50%) |
| **Capacity per Spirit** | Unlimited blue and red factors stacked together | **One each** of blue, red, and green; unlimited white factors |
| **Factor decomposition** | Free; randomly extracted up to 9 shards | Costs 1 **Factor Study Book** to extract chosen factors; at most 2 coloured factors |
| **White stat factors** | Raised both cap and starting value | Raises cap only; 50% chance of +1 per level |
| **Factor merging** | Free | Costs 1 merge use each time (1 Carat refills 2 uses) |
| **Three Goddesses inheritance** | Free | Costs **Grace** based on the strength of the parent Spirits' factors |
| **Starting Physique of new souls** | 1 | **2** |

---

## Pedigree Passing and Factor Generation Rules

The most fundamental structural change in the new system is extending factor bonuses from a single parent generation to three generations.

Suppose a first-generation **Special Week** retires and leaves an Umamusume Spirit with "Speed III" (it is normal for first-generation Umamusume or Spirits from older versions to have no parent records). Her child **Tokai Teio** bred from her receives 100% of the parent bonus, raising her Speed cap by 3. When Tokai Teio finishes training and retires, the Spirit she leaves automatically records both of her parents' coloured factors.

If Tokai Teio's Spirit is then used to breed a third-generation **Gold Ship**, Tokai Teio as a parent still provides the full bonus (Speed cap +3), while Special Week steps back to grandparent and provides 50% (Speed III converts to cap +2). When breeding a fourth generation after that, Special Week drops out of the pedigree and is no longer counted, while Tokai Teio steps back to grandparent.

As a result, any new Umamusume can inherit from at most **6 ancestors across two generations** (2 parents and 4 grandparents; grandparents may repeat characters). Only by breeding to the third generation to form a complete pedigree tree do you get the full benefit of the inheritance system.

> [!TIP]
> After placing both parent Spirits in the Three Goddesses Statue, hover over the empty **result slot** to view the "New Soul Preview," which lists all guaranteed cap and aptitude increases the new soul will receive. White factors are omitted because they trigger by chance.

With tighter cap gains and the new Research Table rules, it is no longer easy to casually raise an all-purpose Umamusume that has both top five-stat numbers and ideal factors at the same time.

Instead, the roles of **legacy parents** and **main runners** are now clearly separated.

Legacy parents no longer need impressive all-around stats—they only need to reliably leave the right factors behind. Even if a retirement roll is not ideal, its factors can still be extracted into shards as material for raising levels at the Research Table later.

At the same time, each Umamusume's retirement result is fixed when she is created. Taking her in and out of the lectern or enchanting will not change the Spirit she leaves behind; if the result is not what you want, you will have to raise another one.

Which factors a Spirit receives on retirement now depends directly on that Umamusume's own stats and aptitudes. Each Spirit always receives one blue factor and one red factor, with at most one green factor, and factors rolled directly from retirement cap at level III.

Blue factors are drawn weighted by the share of each of the five stats: an evenly trained Umamusume has only about a 20% chance to roll Speed, while one trained exclusively in Speed has a **60% to 80%** chance to leave a Speed factor. When the chosen stat is at **B or better**, it can roll levels I to III; below B, it only rolls I to II.

Red factors have an 80% chance to roll a surface or distance aptitude, drawn from the Umamusume's aptitudes at **A or better** (or from her highest aptitudes if she has no A), so only genuine dirt runners will leave a Dirt factor. Red factor level depends on total rating: at **UG- or better**, it rolls levels I to III; otherwise it stops at I to II.

As for the green factor representing a unique skill, it is produced on retirement only by Umamusume from addons that come with their own built-in unique skill; green factors already present on Spirits from older versions are still kept. When the child has a free skill slot, the green factor passes that skill down to the next generation (grandparent green factors are not counted). Custom unique skills are not inherited, and Basic Pace rolls as a white factor just like other skills.

When planning a breeding goal, the most reliable approach is to lock in **one core main stat** (Speed is recommended for beginners) and **one target aptitude**, leaving the other stats aside for now.

Aptitude increases are calculated from the sum of effective levels of the same aptitude factor across both generations—parents count at full value and the four grandparents count at half. Each new generation is still counted from her **inborn starting aptitude**, and inheritance can raise an aptitude to **S** at most (going from A to S takes 3 more grades):

| Effective Level Sum | Aptitude Increase | Common Example |
| :---: | :---: | :--- |
| 1 | +1 grade | One parent has level I |
| 4 | +2 grades | Both parents have level II |
| 7 | +3 grades | Both parents have level II, and all four grandparents have level II (4 + 4 = 8) |
| 10 | +4 grades | Both parents have level III, and all four grandparents have level II (6 + 4 = 10) |

Because a quickly trained single-stat legacy parent will not have a high total rating, she can leave at most a level II aptitude factor on retirement. Getting a level III aptitude factor requires either merging at the Factor Research Table or raising the parent to a high rating.

This means an Umamusume with an inborn **C** aptitude only needs a sum of 4 (+2 grades) to reach A; an inborn **D** needs a full three-generation pedigree reaching 7; an inborn **E** reaching 10 takes considerable effort; and an inborn **F** or **G** aptitude can at best reach B or C even with the full +4 grades. To take an inborn **A** aptitude on to **S**, you need a sum of 7; an inborn **B** needs 10. Aptitude factors can be merged up to Level V at the research table, so one Level V parent and one Level II parent are enough to reach 7.

> [!TIP]
> The four **Nameless Umamusume** (R-tier) have C aptitude in Turf, Dirt, and every distance, making them natural bases for aptitude customization. In addition, a future version will add a hidden race where R-tier Umamusume (or Easter egg Umamusume) have an advantage :3

---

## Raising Legacy Parents and Reworking Factors

When raising your first-generation legacy parents, the key is choosing characters with **as few inborn A aptitudes as possible**, giving the highest chance of rolling your target red factor. Most Umamusume have three inborn A aptitudes, while characters with only two make it much easier to target a specific surface or distance.

Since the Three Goddesses Statue requires the two parent Spirits to come from different characters, you need at least two legacy candidates to start (different costumes of the same Umamusume count as different characters for inheritance):

| Target Aptitude Direction | Recommended First-Generation Legacy Parents |
| :--- | :--- |
| Turf, Sprint | Sakura Bakushin O, King Halo, Curren Chan, Hishi Akebono |
| Turf, Mile | Maruzensky, Fuji Kiseki, Gold City |
| Turf, Medium | Tokai Teio, Winning Ticket, Mihono Bourbon, Neo Universe |
| Turf, Long | Manhattan Cafe; next best are Gold Ship, Mejiro McQueen, Cheval Grand (these three have 3 A aptitudes) |
| Dirt | Haru Urara; next best are Smart Falcon, Transcend, Forever Young, Hokko Tarumae (these four have 3 A aptitudes) |

Once you have picked your characters, raise legacy parents directly via **auto-training**, filling all support slots with Support Cards or training books of the same single main stat. Even without SSR Support Cards, low-tier cards such as `[Advanced Training] Speed Training`, `[Basic Training] Speed Training`, and `[Tracen Academy] Standard Turf Training` paired with basic `[Tracen Academy] Agnes Tachyon` or `[Tracen Academy] Kitasan Black` are completely sufficient.

Newly activated Umamusume Souls start with 2 Physique by default. After two rounds of training, Speed reaches roughly A while the other stats stay very low, which greatly increases the chance of rolling the target blue factor. For a character with only two A aptitudes, retiring about four runs on average yields a Spirit with both the right blue factor and the right aptitude directly. Once you have two qualifying Spirits from different characters, you can breed your first child.

If a retired Spirit rolls the aptitude red factor you want but misses on the blue factor, you can fix it using the Decomposition Table and Research Table.

Craft a **Factor Study Book** from 1 Book, 1 Water Bottle, and 2 Carats (crafting returns an empty glass bottle). After spending 1 study book in the **Factor Decomposition Table** to unlock a Spirit, you can choose up to 2 coloured factors to extract from it—just enough to strip the unwanted blue factor off the first Spirit, extract the target blue factor shard from another Spirit, and merge it onto the first Spirit at the **Factor Research Table**.

Keep in mind that both decomposition and merging carry losses and costs: any factor at level II or above has an **80%** chance to drop by one level when extracted (level I does not drop further), and every merge at the Research Table consumes 1 merge use (each Carat adds 2 uses).

If no result appears after placing materials into the Research Table, the bar at the top explains why. The most common reason is a colour conflict such as already having another blue factor—simply decompose the existing factor of that colour first before merging in the new shard. Unwanted Spirits can be recycled directly in the Decomposition Table for 2 Carats (or 1 Carat if already unlocked with a study book) to fund your next Factor Study Book.

---

## Finishing the Pedigree, White Factors, and Training Choices

Using the two first-generation Spirits prepared in the first step, breed two second-generation parents of different characters. Raise both parents on the same single-stat route, make the same targeted repairs to their retired Spirits if needed, and then use those two second-generation Spirits to breed your third-generation main runner for racing or other uses.

In this process, the original two first-generation Spirits automatically move into the grandparent slots on both sides, effectively stacking the first generation's bonuses across all four grandparent slots and completing your first full three-generation pedigree tree.

Taking Speed as the main stat, thousands of simulations under the current rules give roughly the following median investment and results (a single legacy parent takes about one minute from pull to retirement, and placing multiple training terminals lets you batch-raise several at once):

| Breeding Stage | Est. Horses Raised | Est. Study Books Used | Main Runner Speed Cap | Aptitude Increase |
| :--- | :---: | :---: | :---: | :---: |
| No inheritance | 1 | 0 | SS+ | Unchanged |
| First-gen parents only | 6 to 8 | 2 to 4 | **UF** | +1 grade |
| Full three-gen pedigree | 11 to 15 | 6 to 8 | **UC** | +2 grades |

Beyond the main coloured pedigree, white stat factors such as "Speed Experiences" remain a solid way to patch up secondary stat caps. These white factors now raise only the child's stat cap without increasing the starting value, do not carry down the pedigree, and do nothing from grandparent slots. Each level has a 50% chance to grant +1 cap, so two level V parents average +5 cap combined.

Because every retired Umamusume can generate white factors regardless of how high her stats are, ordinary Nameless Umamusume from gacha pulls can also be used as decomposition material.

Extracting white factors also requires unlocking the Spirit with a Factor Study Book first. Taking out white factors does not consume the coloured decomposition count, but **each white factor extracted randomly destroys another white factor on that Spirit**, so always pull your highest-priority factors first. Multiple different white factor shards can also be combined into a single composite shard at the Research Table before merging into your target Spirit to save merge uses.

Breeding with two Spirits at the Three Goddesses Statue typically costs 20 to 30 Grace per activation (roughly 20 to 30 Iron Ingots, or 6 to 8 Carats), with an extra 8 Grace per level if a Spirit carries an extra-stat red factor such as Physique.

Raising the cap is only the first step, however—actually filling that higher cap depends on your Support Card strength and training route. Before you have SSR Support Cards, it can be difficult to max out even the base SS+ cap, so blue factors mostly show their value through starting stats; once your Support Card lineup is built, the higher caps pay off fully.

For that reason, main runners are strongly recommended to take the [career](Training-and-Career) route, where reading training books during the career breaks stat caps further and patches specific stats, and finishing awards the Strange Carat needed for evolved skills (auto-training can use training books to raise stats, but cannot break caps).

On the other hand, a **Physique** red factor can raise the number of trainings up to 5, which is crucial for players focusing on automated mass-training, letting them push stats directly without a long manual career. Unless you are specifically tuning distance or surface modifiers for high-difficulty races, aptitude red factors matter less than extra-stat red factors, especially in auto-resolved quick races.

Of course, if you have no interest in planning three-generation pedigrees or decomposing and merging shards, the system still works cleanly at its simplest. Just remember one rule: **for whichever stat you want, put two Spirits carrying that stat's blue factor into the Three Goddesses Statue**. For example, with two "Speed III" parents, the new Umamusume starts with +4 starting Speed and +6 Speed cap right away. Dropping in any two Spirits still makes the Umamusume stronger; the bonuses are simply spread out instead of focused on one stat.
