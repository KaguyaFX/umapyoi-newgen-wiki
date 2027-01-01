# Wiki Changelog / Content Changelog


To avoid confusion, future updates will also be archived here.

## 2027-01-01 PST (0.2.4 beta)

### Mod Updates

**Overseas racecourses**
- Added two dedicated overseas racecourses: **ParisLongchamp** in France and **Santa Anita** in the United States (both with slopes and a country-styled big screen). The Prix de l'Arc de Triomphe and Prix du Cadran are held at ParisLongchamp, Downhill Turf is held at Santa Anita, and the other 7 overseas races remain at Nullum.
- ParisLongchamp has a Large, Middle, and Small course (selectable or random in custom races, shown with a small icon on the Race Ticket) and a 1000 m straight course, with some distances ending at the second finish. Added the **False straight** section (counts as a straight, not as the Final straight).
- Santa Anita is left-handed, with the dirt course outside and the turf course inside. Downhill Turf (changed to 1310 m) starts on a hillside with an 11.5 m drop, switching to a gentler 1308 m route in thunderstorms (custom races are unaffected). The Kentucky Derby is now 2012 m, and the Belmont Stakes is now 2414 m.
- Custom races add an official-start toggle button at ParisLongchamp, Santa Anita, Fukushima (Dirt), and Kawasaki, with each slider step matching one official start (such as 1850 m at ParisLongchamp, 1150 m at Fukushima, and 900 m at Kawasaki).

**Harder overseas races**
- In the four French GI races (Prix de l'Arc de Triomphe, Prix du Cadran, Prix de Diane, Prix Jacques Le Marois), every runner carries **Decompensation** and the new Drawback skill **Where Am I!?** (surface and distance aptitudes drop 2 grades each, G at lowest). Computer rivals are raised to UG in the Prix de l'Arc de Triomphe and Prix du Cadran, and to SS+ in the Prix de Diane and Prix Jacques Le Marois (previously S).
- In the three US races (Downhill Turf, Kentucky Derby, Belmont Stakes), every runner carries **Malacclimatization**.
- The Race Circuit can now draw the Prix de l'Arc de Triomphe, Prix du Cadran, and Downhill Turf; their built-in Drawbacks still apply, and rival levels follow the circuit's settings.

**New skills**
- Added 12 regular skills (Trainer-sold Skill Books increase to 40, also found in chests): speed skills Corner Adept / Professor of Curvature, Early Lead / Taking the Lead, Prepared to Pass / Speed Star, Position Pilfer / Fast & Furious, and Early Start / Daring Strike; debuff skills Stamina Eater / Stamina Siphon.
- Added the Zodiac Cup-exclusive recovery skill **Name of Sin** (Special, 2300 AP, Wit at S to learn, usable by Late / End with Stamina and Wit at UG or better, also usable in the survival world). In Twelve Zodiac Cup victory Skill Book drops, Special skills increase to 5 at 12% each (previously 4 at 15% each).
- Added the Drawback skill **Where Am I!?** (4 Drawback skills total).

**Skill changes**
- Rapid and Divine Speed are now usable only outside the Opening leg. Homestretch Haste and In Body and Mind are now usable only on the Final straight of the Final leg and step up to II / III with Power at A or better. All I Have and Prepared to Die now grant Target speed III / IV for 8 s. Determination's stamina drain drops to ×1.35. One Chance and From the Brink are now usable in the Final leg at any distance, restoring 5% / 10% stamina and granting full speed +0.2 / +0.4 blocks/s. Hydrate and Big Eater now restore 9% / 15% stamina.
- Serene (350 AP) and Iron Will (650 AP) are now active skills pressed with the key in races: for Late / End in the Middle leg, they restore 3% / 6% stamina and 6% / 12% saved energy, with a 20 s cooldown.
- Tether, Dominator, and Requiem are now usable only outside the Opening leg, and the radius of Tether and Dominator shrinks to 2 blocks. Dominator now slows by II for 6 s with acceleration ×0.5. Requiem now takes 5% stamina with acceleration ×0.5. Redshift drops to 1050 AP and is usable outside the Opening leg. Impulse now gives saved energy lasts ×2.0 and release +0.4 blocks/s.
- Acceleration stacking now takes only the highest raising effect and the lowest lowering effect and multiplies the two (previously all multiplied together).

**Levels**
- Added the L tier after USS+ (level 38): LG- (level 39) to LSS+ (level 58), raising MAX to level 59. This applies to training book cap breakthroughs, custom races, the Race Circuit, and the Twelve Zodiac Cups; existing level 39 Umamusume Souls display as LG-.
- In the Race Circuit at rival level 39 or higher, the step N becomes 5 (capped at MAX), and MAX (level 59) has a ×21.76 multiplier.
- Mood and growth rate bonuses can now push the race effects of Guts, Power, and Wit past the old cap.

**Computer rivals**
- Computer rivals now plan AP for the Final leg and spend the remainder in the Middle leg, compare the value of speed skills, move up earlier as Late / End when far behind, make fewer or more mistakes based on Wit, and may carry Straightaway Adept, Beeline Burst, Highlander, Mountaintop, and Impulse.
- Rivals draw more ordinary skills at higher levels (3–4 for UG- to USS+, 4–5 for LG- to LSS+, and 5–6 at MAX). From LG on, an upper skill has a chance to upgrade to its evolved version (+2.5% per level, 50% at MAX, up to 2 per rival). Computer rivals never draw Name of Sin.

**Racecourses**
- Starting chutes outside the main loop are now permanently laid at all 16 implemented racecourses. Infields have been redesigned (service roads, tool sheds, lamp towers, striped lawns, and groups of trees; Kyoto's infield is a pond).
- Big screens use country-specific styles (French and American styles), and the host country's flag flies beside the big screen. Stall numbers appear above the starting gates, with a golden arrow over the player's stall.

**Flagpole**
- Added the **Flagpole** decorative block (shaped recipe: top row Iron Ingot + White Wool, middle row Iron Ingot, bottom row Smooth Stone Slab; yields 4). Right-click with a Flagpole to raise it 1 block at a time across 5 flag sizes (largest at 12 blocks or higher); sneak and right-click with an empty hand to cycle through white, Japan, France, the United States, and Australia (breaking it resets it to white).

**Fixes**
- Fixed 19 multi-lap routes falsely triggering swerving and slowing down when passing the starting chute junction on the second lap, and fixed 17 of those distances showing an extra finish line on the Race Phone map.
- Fixed Niigata 3000 / 3200 m, inner 2000 / 2200 / 2400 m, and Hanshin Dirt 2000 m undercounting distance when cutting inside before joining the main loop.
- Fixed getting stopped by small ground steps when climbing a slope at an angle, not triggering gasping when exhausted by another runner's skill, and missing rail segments on some chutes on the Race Phone map.
- Unified hindering skill messages to "Runners affected: N". Centered the five levels on the Retire Register page. Removed the `race_meters_per_block` config option (fixed at 1 block = 3.2 m).
- Updated the multiplayer network protocol from 1.2 to 1.3; the server and all players must use 0.2.4 (cannot connect with 0.2.3). Existing worlds open as they are, and already-built racecourses rebuild once automatically before their next race.

### Wiki Updates

- [Skills and Evolution](Skills-and-Evolution): Updated Trainer-sold Skill Books (40), Zodiac Cup Special skills (5), and Drawback skills (4); added 13 skills and Where Am I!?; updated existing skill values and the Serene / Iron Will note; added the "Computer Rivals' Ordinary Skills" section.
- [Becoming an Umamusume: Soul, Stats, and Status](Umamusume-Basics): Updated the five-stat level cap to MAX (59) and added L-tier (LG- to LSS+) details.
- [Race Circuit](Race-Circuit): Updated the rival level cap to 59 (adding LG- and MAX multipliers), updated the step for level 39 or higher and the count of Turf races at 2500 m or longer (13), added draw rules for ParisLongchamp and Santa Anita races, and updated the Zodiac Cup skill count under Unique Lock.
- [Live Race Guide](Race-Guide): Added ParisLongchamp and Santa Anita course, False straight, and slope details; updated level 39 labels to LG- (level 39) and added the MAX (level 59) low line; updated acceleration stacking rules and starting gate stall numbers and golden arrow.
- [Race and Racecourse Data](Race-List): Updated the implemented racecourse table (added ParisLongchamp and Santa Anita, 16 venues total, 313 races at their own venue and 7 overseas races at Nullum), corrected distances for the Kentucky Derby, Belmont Stakes, and Downhill Turf, and added Drawbacks and rival levels for the four French GI races and three US races.
- [Racing System Overview](Racing-Overview): Updated the Zodiac Cup-exclusive skill count (5) and both level caps (1–59), added the "Drawbacks in Overseas Races" section, and added ParisLongchamp course selection and the official-start toggle button under custom races.
- [Two Training Routes](Training-and-Career): Updated both training book stat cap breakthrough limits to 59.
- [Getting Started and Basic Controls](Getting-Started): Updated the multiplayer version requirement to 0.2.4 (network protocol 1.3; cannot connect with 0.2.3).
- [World Exploration, Decorations, and Misc](World-and-Misc): Added the "Flagpole" section and updated Trainer-sold regular Skill Books (40) and Zodiac Cup skills (5).
- [Course Preview](Course-Preview): Updated the intro sentence to note coverage of the 14 Japanese venues, ParisLongchamp in France, and Santa Anita in the United States, with the other overseas races held at Nullum.
- [Home](/en/): Updated the supported version to 0.2.4 beta.

## 2026-12-29 PST

### Wiki Updates

- [Course Preview](Course-Preview): Added ParisLongchamp in France (you'll find out why later :D)

## 2026-12-26 PST (0.2.3 beta)

### Mod Updates

**Race Circuit**
- Added the **Race Circuit Machine** block (shaped recipe: top row Iron Ingot + Race Ticket + Iron Ingot, middle center Lectern, bottom row Iron Ingot + Gold Nugget + Iron Ingot; mined with an axe): equip an Umamusume Soul and enter with any 1 Race Ticket to run 5 consecutive live races against computer rivals only for a combined score. No Debut race is required, retired souls can enter, and the calendar does not restrict it.
- Supports choosing surface (Turf / Dirt / both ×1.1), distance (1–4 categories or 1000–4000 m custom range), rival level (1–39, default S+, multiplier `level² ÷ 160`), schedule mode (Shown / Hidden ×1.1), and 18 combinable Extra Rules. The 5 races are drawn from regular Pre-OP to GI races (Race 5 is always a GI if any is in the pool), with rivals distributed randomly at `−N / +0 / +0 / +N` for Races 1–4 and fixed at `+N` for Race 5, and an 80% / 30% chance per race to add 1–2 random conditions.
- Circuit races do not count as official races (no rewards, records, or prerequisite wins). Between races you can train, learn skills, or retire the soul (must use the same soul; changes do not apply when True to the End is active), and disconnected races can be re-entered. Other players can spectate and bet (stakes are refunded in full). Keeps the last 10 circuits and your all-time high score, and adds Race Circuit advancements.

**Unique skills and forgetting skills**
- Newly activated Umamusume Souls now start with the unique skill **Nyoom** (replacing Basic Pace; 400 AP, no Wit requirement, rainbow frame, once per race).
- Added a "Unique Skill" tab to the **Skill Learning Table**, letting an unretired Umamusume Soul customize a unique skill once for free (cannot be changed after clicking Set twice): choose a name (up to 12 characters), trigger timing, up to 2 limits (2–5 available points, AP = `100 + 100 × points spent`), race effects (Target speed / Release / Restore stamina / Slow rivals), and 1 of 12 Level I survival effects. Older souls with Basic Pace can convert it directly; addon souls with built-in unique skills display "Built in" and cannot be changed.
- Unique skills can activate only once per race; if a soul's AP cap is lower than its unique skill's AP cost, filling the AP bar completely still lets it activate by spending all AP (unique skills only). Custom unique skills cannot be forgotten, have no Skill Book, do not come from Support Cards or careers, and are not inherited.
- Added skill forgetting to the **Skill Learning Table**: place an unretired Umamusume Soul inside, select a skill on the right, and click "Forget" twice to free a slot for free (materials are not refunded). The soul's unique skill, rainbow-frame Unique / Special skills, and the last remaining skill cannot be forgotten.

**Skill changes**
- Added the **Saved energy lasts** race effect (at the same speed, the same saved energy lasts N times the distance; full saved energy gives about 24 extra blocks). The old saving-up rate effect is now consistently called **Saving rate**, and "Speed" on the skill effect panel is now **Target speed**.
- **Conqueror of Stars**: AP cost 1600 → **750**; in Medium/Long races, now immediately restores **10%** saved energy, and for 15 s grants release +0.35 blocks/s and saved energy lasts **×1.3** (no longer boosts saving rate); restoring 15% stamina below 50% stamina is unchanged.
- **Galaxy Destroyer**: AP cost 1400 → **700**; effects unchanged.
- **Blueshift**: Added **saved energy lasts ×1.2** during its 120 s duration.
- **Impulse**: Added **saved energy lasts ×1.1** for the full race when conditions are met.
- Added the Drawback skill **Being the Favourite Is Amazing!** (3 Drawback skills total, assigned only by the Race Circuit random condition of the same name: the favourite when betting closes has full speed −0.2 blocks/s).

**Duels**
- Easier to start: run side by side with an opponent in the top half of the field on the final straight (within 2 blocks along the course and across it) for **1.5 seconds**. The two no longer have to be about as fast. Before, it took 2 seconds within 1 block and less than 0.2 blocks/s apart, which almost never happened. It ends when nobody is within 2.5 blocks either way.
- Worth more: +4% → **+14%** top speed at MAX Guts; acceleration stays at +30%.

**Computer rivals**
- Every computer rival now carries 1 unique skill (half carry their strategy's unique skill—Skedaddle / Yoink / Zoomies / Kaboom—and the other half carry a universal unique skill—Nyoom / Meh / YEET / Bonk), and rivals only carry skills whose stat, strategy, distance, surface, and AP cap requirements they meet.

**Inheritance**
- Retiring no longer turns the Slot 1 skill into a green factor: only souls with an addon-provided built-in unique skill produce a green factor (green factors already on older Spirits are kept). Spirits always contain 1 blue factor and 1 red factor.
- Basic Pace now rolls as a white factor (Level I–III) like other inheritable skills.

**Fixes**
- Fixed Race Tickets being refunded when requesting a race meeting if the racecourse happened to already be ready.
- Fixed trailing runners moving up in rank early after another runner crossed the finish line, which affected rank-based skills and saving up.
- Fixed breaking the upper half of an Umamusume Statue or a Race Selection Lectern not dropping the item; the Race Selection Lectern is now mined with an axe.
- Fixed Rapid and Divine Speed descriptions mistakenly stating Resistance instead of Saturation.
- Skill Book tooltips now display decimals for stamina percentages.
- Fixed Blueshift showing `%s` in English and Korean tooltips.

**Paddock, tooltip, and config**
- The paddock is laid out anew: fixed flower beds and cherry petals, bench ends, quartz caps, and lamps at the way in. Racecourses that are already built (the old oval course too) are rebuilt once by themselves before their next race.
- The Umamusume Soul tooltip (hold `Shift`) shows the four strategy aptitudes.
- 177 numbers that decide strength, growth, and race results moved to a new file, `umapyoi-custom-setting.toml`. They are only read with `umapyoi_custom_setting` on (off by default); otherwise the mod's own numbers are used. Servers that changed these numbers have to turn it on and enter them again.

**Multiplayer**
- Network protocol updated from 1.1 to 1.2; the server and all players must use 0.2.3 (cannot connect with 0.2.2). Existing worlds open as they are.

### Wiki Updates

- [Race Circuit](Race-Circuit): Added the complete reference page for the Race Circuit Machine, covering crafting, registration and flow, schedule settings, scoring, all 18 Extra Rules, random conditions, history, and advancements.
- [Skills and Evolution](Skills-and-Evolution): Updated rainbow-frame and Drawback descriptions, added skill forgetting, added the Unique Skills and Computer Rivals' Unique Skills sections, added Nyoom and Being the Favourite Is Amazing! to the tables, updated Conqueror of Stars, Galaxy Destroyer, Blueshift, and Impulse data, and standardized saved energy wording.
- [Live Race Guide](Race-Guide): Renamed the saving-up rate effect to Saving rate, renamed "Speed" to "Target speed" and added the "Saved energy lasts" row to the skill effect panel table, and added notes on saved energy lasts and unique skills being once per race. Updated how duels start and what they give, and where to see strategy aptitudes.
- [Retirement, Graduation, and Factor Inheritance](Retirement-and-Inheritance): Updated green factor and white factor (including Basic Pace) generation and inheritance rules, and noted that retired souls cannot customize unique skills or forget skills.
- [New Inheritance Guide](New-Inheritance-Guide): Updated both green factor explanations.
- [Racing System Overview](Racing-Overview): Added a Race Circuit summary under "Special Race Formats and Endgame Challenges" with a link to the Race Circuit page.
- [Race Meetings, Race Phone, and Betting](Race-Meeting-and-Betting): Noted that betting in Race Circuit races also refunds all stakes in full.
- [Getting Started and Basic Controls](Getting-Started): Updated the multiplayer version requirement to 0.2.3 and added unique skill customization at the Skill Learning Table to Step 4 of the beginner walkthrough. Added a note on `umapyoi_custom_setting`.
- [World Exploration, Decorations, and Misc](World-and-Misc): Adjusted the opening line of Hidden Advancement Hints.
- [Home](/en/) and footer: Updated the version to 0.2.3 beta and added Race Circuit to the navigation.
- All pages: The stat "Wisdom" is now called Wit, as in the game.

## 2026-12-22 PST (0.2.2 beta)

### Mod Updates

- Took over parts of the original Umapyoi 1.13.2: corrected models for Agnes Digital, Chrono Genesis, Dumnheint, Forever Young, Haru Urara, Loves Only You, Matikane Fukukitaru, Mr.CB, and Phalaenopsis, and new head models for Loves Only You and Hishi Akebono under shared outfits.
- The 6 special decorative costumes (White T-Shirt, Starting Future Costume, Kasamatsu Tracen Training Uniform, Kindergarten Uniform, Super Suki♡Shuki Rush! Black/Pink) can now be crafted.
- Faded Umamusume Souls drawn from Umamusume pedestals now record their rarity.
- The Three Goddesses Statue is now crafted from 3× Carat + 4× Stone, without the Block of Quartz.
- The Trainers' Manual recipe takes only a plain book.
- Getting a Race Ticket now unlocks the recipe for the Race Selection Lectern.
- Fixed: with animation mods installed, computer runners' movements now show properly.
- Fixed: without Patchouli installed, loading a world no longer logs an error about the manual.

### Wiki Updates

- [Course Preview](Course-Preview): New tool showing the start, route, corners, and slopes of any distance at the 14 Japanese venues; a race can also be picked by name.
- [World Exploration, Decorations, and Misc](World-and-Misc): Added the recipes for the 6 special decorative costumes, and a warning that older Faded Umamusume Souls count as R rank.
- [Getting Started and Basic Controls](Getting-Started), [Gacha, Pedestals, and the Three Goddesses Statue](Summoning-and-Goddesses): Updated the materials for the Three Goddesses Statue.

## 2026-12-21 PST (0.2.2 beta)

### Mod Updates

**Course slopes and visuals**
- Added uphill and downhill slopes to 11 of the 14 Japanese racecourses, leaving Oi, Funabashi, Kawasaki, the default venue Nullum, and overseas races flat. Going uphill lowers full speed, cruising speed, and acceleration (less with higher Power) and increases sprinting stamina drain (less with higher Guts). Going downhill raises full speed and cruising speed and reduces sprinting stamina drain (more with higher Wisdom). Cruising uphill drains no stamina, slopes under 0.18% count as flat, and the initial burst out of the gate is unaffected.
- Highlander, Mountaintop, and I Haven't Lost Yet! unconditionally grant the same uphill reduction throughout a race: uphill speed loss is halved and extra uphill stamina drain is reduced by 25% (does not stack).
- Added a **slope meter** during races, placed above the stamina bar on the left (moved to the right of the skill panel on shorter screens; hidden on flat courses). It shows the slope underfoot, uphill and downhill markers, and the terrain from 35 m behind to about 130 m ahead.
- Added the **Race Rail** block (shaped vertical recipe: White Dye + any wooden fence + Green Dye, yields 1), replacing the birch fences on racecourses. Redesigned the backstretch viewing deck (57 seats) and redrew the big screen course map. After updating, all racecourses automatically rebuild once before their next race (older oval courses require an operator to run `/umapyoi racetrack rebuild`).

**New race, Drawbacks, and new skill**
- Added the EX race **Pattolig Cup** (Nakayama, Dirt 2900 m, late December of Classic / Senior years, 9-runner limit, Stamina and Wisdom stat modifiers, GI +4 AI strength, not a Major Match). Exchange for its Race Ticket at a Race Selection Lectern using a Twinkle Series Debut Race Ticket + Diamond.
- Added the **Drawback** skill type and purple rarity, assigned only to all runners in specific races. Drawbacks cannot be activated, learned, inherited, bought, or found in chests, and are not written to the Umamusume Soul. All runners in the Pattolig Cup carry two Drawbacks: **Malacclimatization** (full speed -1.0 blocks/s) and **Decompensation** (stamina drain ×1.5, at least 1% of max stamina per 100 m, including cruising).
- Added the Normal passive skill **Impulse** (0 AP, Wisdom SS+ required, non-inheritable, available from Trainers and chests; Trainer-sold Skill Books increase to 28). In survival, it combines the effects of Highlander, Turf Runner, Dirt Runner, Snow Runner, and Mining Skills. In Turf races, when the Umamusume Soul's innate strategy is Late or End, it grants full speed +0.05 blocks/s throughout the race and an extra +0.2 blocks/s when saving up releases, with +10% stamina drain before the final leg.

**Race meetings, URA, and computer rivals**
- Race meeting entries now bind to the Umamusume Soul currently equipped. You can still train or learn skills before entries close, but not wearing the entered soul at close counts as withdrawn. If a runner's skills or aptitudes change, odds are recalculated at close.
- The URA Finale is now held only at five racecourses: Tokyo, Nakayama, Kyoto, Hanshin, and Hakodate. Each venue's eligible surfaces and distances follow its actual official starts.
- Computer rivals' pacing, odds simulations, and strength adjustments now account for full-race passive skills, slopes, and stamina drain multipliers. Medium and long races prioritize picking rivals suited to the distance.

**Skill Book and Support Card tooltips**
- Skill Books now distinguish skill type by cover color (orange for Buff, blue for Recovery, red for Debuff, green for Passive) and rarity by bookmark color (white for Normal, gold for Upper, pink for Evolved, rainbow for Unique / Special). Tooltips use a card layout, showing learning requirements and survival effects by default and race effects while holding `Shift`.
- Support Card tooltips now use a card layout and show rarity, type, durability, stat bonuses, skills, other effects, and Supporters directly without holding `Shift`; when there are more than 3 Supporters, hold `Ctrl` to show the full list. Fixed a crash when viewing the tooltip of a Support Card containing entries from an uninstalled addon.
- Because of new item data and race data, the server and all players must use 0.2.2 in multiplayer.

### Wiki Updates

- [Live Race Guide](Race-Guide): Removed the flat-track note, added the Slopes section (with the per-1% slope effect table, rules, slope meter, and pacing tips), added the slope roles of Power, Guts, and Wisdom to the five-stat table, and updated the URA Finale venues.
- [Skills and Evolution](Skills-and-Evolution): Increased rarities to 5 tiers (adding Drawback), added Skill Book cover, bookmark, and tooltip details, updated the race uphill effects of Highlander, Mountaintop, and I Haven't Lost Yet!, added Impulse to the passive table (9 passives total), added the Drawback skills table, and updated Trainer-sold Skill Books to 28.
- [Racing System Overview](Racing-Overview): Updated the official race count to 322, updated the URA Finale venues, added the Pattolig Cup (EX) section, and updated the EX row in the Race Selection Lectern table.
- [Race Meetings, Race Phone, and Betting](Race-Meeting-and-Betting): Updated the URA Finale venues, added the rule that entries bind to the equipped Umamusume Soul and not wearing it at close counts as withdrawn, and noted that odds recalculate if skills or aptitudes change.
- [Getting Started and Basic Controls](Getting-Started): Updated the multiplayer version requirement to 0.2.2, updated the hover tooltip tip (Support Card direct display and `Ctrl`, Skill Book `Shift`), and added the left slope meter to the HUD list.
- [Becoming an Umamusume: Soul, Stats, and Status](Umamusume-Basics): Added the uphill and downhill roles of Power, Guts, and Wisdom to the Live Race Effect column of the five-stat table.
- [World Exploration, Decorations, and Misc](World-and-Misc): Added Race Rail and its recipe under "Gate, Gate Door, and Race Rail", and updated the Trainer Skill Book pool to 28.
- [Race and Racecourse Data](Race-List): Updated the total to 322 races, added the Pattolig Cup and per-venue slope notes, and corrected the venues of 4 races (Tokyo Sports Hai Junior Stakes, Enif Stakes, Andromeda Stakes, Platanus Sho) and per-venue race counts.
- [Home](/en/) and footer: Updated the version to 0.2.2 beta and updated race and skill counts.

## 2026-12-17 PST (0.2.1 beta)

### Mod Updates

**Inheritance rework**
- Reworked factors and inheritance across the board to curb stat inflation and make progression clearer (the numbers of the new inheritance system may still change based on feedback).
- Each soul's retirement result is now fixed to its own number assigned when created at the Three Goddesses Statue (older souls receive one the first time they are placed on a Retire Register Lectern); taking her in and out or enchanting no longer changes the Spirit, though changing her stats or skills before registering can still change it.
- Retirement factor rules: Blue is weighted by the five stats (Level I–III at B or better, else I–II); Red is 80% an aptitude (config `aptitude_factor_chance`, drawn from aptitudes at A or better, or her highest if she has no A) and 20% Physique, Talent, Memory, or Action Pt at 5% each (Level I–III at total rating UG- or better, else I–II); Green is her unique skill at Level I; White (stat experiences, Effective Learning, Action Planning, and learned inheritable skills) rolls 0–III (no longer up to V). Levels directly from retirement cap at III; IV and V require merging.
- Added three-generation inheritance: Spirits record their two parents (name, blue, and red factors). Parents: Blue raises cap by level and starting value by +1 (I, II), +2 (III, IV), or +3 (V); Red extra stats work as before; White stat experiences raise cap only (50% chance of +1 per level, averaging +2.5 at Level V); Effective Learning, Action Planning, skills, and Green work as before. Grandparents (up to 4, may repeat): Blue raises cap by +1 (I, II), +2 (III, IV), or +3 (V) and starting value by +1 from Level III; Red extra stats apply at half level rounded down (+1 at II and III); aptitudes apply at half level; grandparent white, green, and skills do nothing.
- Added aptitude inheritance: levels of the same aptitude add up (parents full, grandparents half); totals of 1 / 4 / 7 / 10 raise the aptitude by +1 / +2 / +3 / +4 grades from the soul's inborn aptitude each generation, up to S (inborn C needs 4 to reach A, D needs 7, E needs 10; F caps at B, G caps at C; going from A to S takes 3 more grades, so inborn A needs 7 and B needs 10). Aptitude factors can be merged up to Level V at the research table; Physique-type factors stop at III.
- Newly activated souls start with **2 Physique** (2 trainings, up from 1; Physique factors still raise it up to 5; existing souls keep theirs).
- Redesigned the Umamusume Spirit tooltip card: shows name, coloured plates with levels for blue/red/green factors, both parents' blue and red factors below, white factor count with `Shift` (hold `Shift` to view white factors), and remaining decomposition uses in the corner once unlocked. Older Spirits remain usable (may hold multiple coloured factors and higher levels, have no parents recorded, and existing factors can still be upgraded).
- Fixed the description of the white factor Effective Learning, which previously said "more skill slots" instead of more training book uses.

**Factor tables, Factor Study Book, and Three Goddesses Statue**
- Breeding with two Spirits at the Three Goddesses Statue now costs **Grace** stored in the statue: base 8, plus 2 per level of blue and aptitude factors, plus 8 per level of Physique, Talent, Memory, and Action Pt factors across both parent Spirits (green, white, and grandparents cost nothing; a usual pair costs 20–30; the statue waits until Grace suffices; activating without Spirits stays free). The statue page shows the cost against stored Grace (green when sufficient, red when not).
- Added a **New Soul Preview** when hovering the statue's empty result slot with two Spirits placed, showing guaranteed bonuses (caps, Physique and other extra stats, and aptitude changes) and which parent or grandparent provides them (omitting chance-based white factors and skills).
- Added the **Factor Study Book**: shaped recipe of Carat + Water Bottle + Carat on the top row and a Book in the center (returns an empty Glass Bottle).
- Reworked the **Factor Decomposition Table** with a new screen: inspect factors before paying; spend 1 Factor Study Book to unlock; extract up to 2 coloured factors (tracked on the Spirit; green factors can now be extracted); white factors do not use the count but destroy another white factor at random (the last one is free); every extracted factor has an 80% chance to lose 1 level (Level I stays I); progress stays on the Spirit so you can pause, resume, or still breed; added Scrap (2 Carats, or 1 if unlocked, with an orange second confirmation), top result bar, and crystal/page sounds.
- Reworked the **Factor Research Table** with a new screen: single row with a Carat slot and rainbow bar (1 Carat converts immediately into 2 merge uses, max 10; breaking the table drops Carats but loses stored uses), Spirit (or shard), shard, and result; 1 use per merge, equal levels +1 and different levels keep the higher one; a Spirit holds at most 1 blue, 1 red, 1 green, and unlimited white factors; coloured shards merge only with identical factors while white shards can be bundled; top bar shows changes or why no result is produced, and no-op merges are refused without consuming shards or uses; merging keeps the Spirit's recorded parents.

**Races and the racecourse**
- Replaced the grandstand with a new three-gallery open stand (ground-floor crosswalk and two upper galleries) with stairwells and a canopy (small custom ovals get a smaller version), keeping the same size, tunnels, and entrance so the paddock, deck passage, and spectator arrival are unchanged.
- Runners now slow down to a walk after crossing the finish line and stay on the course until the fireworks end (instead of stopping immediately); in races that start from a chute, runners no longer reappear at the start after the line.
- Slow Metabolism and Hyper Mood soul bonuses now take effect within a second.
- Fixed the race skill effect panel rendering when ImmediatelyFast is installed.
- Corrected 14 races (surface, distance, or grade; old → new): Marguerite Stakes (dirt → turf); Shoryu Stakes, Tango Stakes, Hosu Stakes, Seiryu Stakes, Marine Stakes, Radio Nippon Sho (turf → dirt); Aoi Stakes (GII → GIII); Unicorn Stakes (OP turf → GIII dirt); Kanto Oaks (1600 → 2100 m); Tokai Stakes (turf 2200 → dirt 1800 m); Kanetsu Stakes (1700 → 1800 m); NST Sho (1800 → 1200 m) and BSN Sho (1200 → 1800 m, which had swapped distances). Every race at the 14 Japanese venues now has an official start there.

**Other**
- Added a new outfit, **Tracen Winter Uniform (Pink)**: 6× Pink Wool + 2× Purple Wool + 1× Carat (shaped like the winter uniform).
- Existing worlds open as they are; the network protocol remains 1.1, but the server and all players must use 0.2.1 due to new items and data.
- Documentation note for 0.2.0: the in-game manual still states the URA Finale is held at Nullum, whereas it picks a suitable venue at random (already accurate on the wiki).

### Wiki Updates

- [Inheritance Simulator](Inheritance-Simulator): added a Tools section with the inheritance simulator.
- [New Inheritance Guide](New-Inheritance-Guide): Translated the 0.2.1 inheritance transition and breeding strategy guide into English and added it to the sidebar.
- [Retirement, Graduation, and Factor Inheritance](Retirement-and-Inheritance): Rewrote the factor table (with aptitudes and grandparents), retirement roll and fixed-result rules, Three Goddesses Statue inheritance and Grace cost, Factor Study Book, Factor Decomposition Table, and Factor Research Table for 0.2.1, and linked to the New Inheritance Guide.
- [Gacha, Pedestals, and the Three Goddesses Statue](Summoning-and-Goddesses): Added dual-parent inheritance Grace cost and display, result-slot new soul preview, grandparent lineage, and 2 starting Physique for newly activated souls.
- [Three Goddesses' Blessings](Blessings): Noted that Grace is also spent on dual-parent factor inheritance at the Three Goddesses Statue.
- [Becoming an Umamusume: Soul, Stats, and Status](Umamusume-Basics): Updated default Physique for newly activated souls to 2 (existing souls keep their previous value).
- [Two Training Routes](Training-and-Career): Updated default starting Physique in auto-training to 2 (existing souls keep their previous value).
- [Getting Started and Basic Controls](Getting-Started): Updated the multiplayer version requirement to 0.2.1.
- [Race Meetings, Race Phone, and Betting](Race-Meeting-and-Betting): Added the new three-gallery open grandstand description and noted that runners slow to a walk after the finish line until the fireworks end.
- [Race and Racecourse Data](Race-List): Corrected all 14 races' surface, distance, or tier, updated the tier and surface totals, and noted that every race at the 14 Japanese venues now has an official start there.
- [World Exploration, Decorations, and Misc](World-and-Misc): Added Tracen Winter Uniform (Pink) and its crafting recipe under craftable costumes.
- [Home](/en/) and footer: Added the 0.2.1 beta version note, updated the Retirement and Inheritance summary, added links to the New Inheritance Guide and Changelog, and updated the footer version to 0.2.1 beta.

## 2026-12-14 PST (0.2.0 beta)

### Mod Updates

- Added all 14 Japanese racecourses (10 JRA, 4 NAR), each with its own course; 310 of the 322 races run at their own venue, while the 10 overseas races run at the default venue Nullum for now and the URA Finale runs at a racecourse picked at random among those that suit your Umamusume's best surface and distance.
- Added inner and outer courses (Kyoto, Nakayama, Hanshin, Niigata, Oi, Funabashi), mid-race course switches (Arima Kinen, Takarazuka Kinen, and 3200 m races at Nakayama and Hanshin; players still behind the junction at the switch are disqualified and sent to the stand), and Niigata's straight 1000 m.
- Races automatically build and switch to their own venue; older worlds regenerate the race world once on first open. Network protocol updated to 1.1 (server and all players need 0.2.0).
- Custom races now support picking any venue, measuring non-official distances back from the finish, temporarily laying missing surfaces (including synthetic) and restoring them afterward, and choosing Auto / Inner / Outer on venues with two courses; Race Tickets show an inner / outer / random icon.
- Added a top-left skill effect panel during races, a race detail page on your own runner card in the Race Phone, race-specific final straight lengths on the phone, and course-aligned direction arrows on the phone's course map.
- Sensitive ears: wind charges (players' and breezes') no longer lower mood; explosion mood-drop range reduced from 12 blocks to 8 blocks.
- Umamusume falls: no longer counted 1 block higher; falls that already hurt deal 1 extra damage (still reduced by armor and Feather Falling). Config `uma_extra_fall_distance` renamed to `uma_extra_fall_damage`.
- Added 1 new hidden advancement (5 total).
- This branch's code is now licensed under the GPL-3.0.

### Wiki Updates

- [Getting Started and Basic Controls](Getting-Started): Noted the 0.2.0 multiplayer version requirement and added the top-left skill effect panel to the HUD overview.
- [Becoming an Umamusume: Soul, Stats, and Status](Umamusume-Basics): Updated Sensitive Ears (8-block explosion range, wind charges excluded) and Fragile Legs fall damage rules and config name, and removed the outdated note.
- [Racing System Overview](Racing-Overview): Added the inner / outer / random Race Ticket icon, noted where the URA Finale is held, and updated Custom Races with venue selection, inner/outer panel, non-official starts, and temporary surface laying (including synthetic).
- [Live Race Guide](Race-Guide): Added racecourses, inner/outer courses, mid-race switches, and Niigata straight 1000 m; added the Skill Effect Panel section (icon table, stacking rules, combined speed bonus explanation, and image placeholder).
- [Race Meetings, Race Phone, and Betting](Race-Meeting-and-Betting): Added automatic venue switching, venue facilities, old-world race dimension regeneration, and mid-race switch disqualification; updated the Race Phone section with the race detail page, final straight length, and course map arrows.
- [Race and Racecourse Data](Race-List): Replaced the racecourse overview with the 14 Japanese racecourses and Nullum table, added inner/outer, mid-race switch, and Niigata straight 1000 m details, and updated the overseas races and URA Finale venue notes.
- [World Exploration, Decorations, and Misc](World-and-Misc): Updated the hidden advancement count to 5 and updated the 4 hints to use the advancements' real names (no hint added for the 5th).
- [Home](/en/) and footer: Updated navigation descriptions and set the footer version to 0.2.0 beta.
- [Live Race Guide](Race-Guide): added the skill effect panel's icon legend image.
- Correction: the URA Finale is not held at Nullum; it runs at a racecourse picked at random among those that suit your Umamusume's best surface and distance (Racing System Overview, Live Race Guide, Race Meetings, Race and Racecourse Data).

## 2026-12-08 PST (0.1.4 beta)

### Mod Updates

- New overseas races: 9 racecourses and 10 races in Australia, the USA and France (Jericho Cup, Melbourne Cup, Cox Plate, Belmont Stakes, Kentucky Derby, Downhill Turf, Prix Jacques Le Marois, Prix du Cadran, Prix de Diane, Prix de l'Arc de Triomphe). For now they use the same course and rules as the Japanese races; only the racecourse, its direction, the surface and the length are their own.
- The Melbourne Cup has 18 runners: ordinary races can now set their own number of runners.
- 6 of the overseas races have stat modifiers, including the first races that modify 1 stat (Belmont Stakes, Kentucky Derby: Power) and 3 stats (Prix de l'Arc de Triomphe: Speed, Power, Wisdom).
- Race Ticket tooltips are now race cards: tier, year and time, flag, surface, distance (its colour is the distance class), direction, racecourse, distance class and race tags; Custom Race Tickets also show their settings. Race Ticket icons in inventories show the flag in their top-left corner.
- The Trainer's Manual is now available in English.
- English race names fixed (spelling and capitals, e.g. NHK Mile Cup, Silk Road Stakes, Antares Stakes).
- The Chinese texts and manual now call the mode 自主育成 throughout (career in English).
- Umamusume walking in the paddock move smoothly.
- The manual now covers 0.1.3: the Mountaintop evolution route, no evolved skill books in chests, cameras lent at race meetings, and a new Pony Camera entry.

### Wiki Updates

- The wiki is now available in English (all 15 pages); switch languages at the top right of the page.
- [Race and Racecourse Data](Race-List): new sections for the overseas racecourses (9) and overseas races (10); 6 overseas races added to the stat modifier table; new races added to the GI and GIII lists; totals are now 321 official races and 23 racecourses.
- [Racing System Overview](Racing-Overview): race count is now 321; the race card is explained.
- Home: 323 races and 23 racecourses; the footer now says 0.1.4 beta.

## 2026-12-07 PST (0.1.3 beta)

### Mod Updates

- New items: Pony Camera and Pony Telephoto Camera, with framing, zoom, and photo-taking.
- Pony Cameras can be brought into the race world: whichever camera type you have on you upon entry, a loaned copy of the same type is provided.
- Teleporting into the race world with `/tp` or `/teleport` is now disabled.
- New skills: Mountaintop (Highlander's upper passive, which can evolve into I Haven't Lost Yet!), Straightaway Adept, and Beeline Burst (used on straights).
- Highlander no longer evolves directly into I Haven't Lost Yet!; it now upgrades into Mountaintop first.
- Unified skill stat thresholds to "greater than or equal to": Requiem and Trinitas require A or higher, and Determination and I Haven't Lost Yet! require S or higher (previously all were "higher than").
- Chests no longer generate Skill Books for evolved skills (temporary change; a new use will be designed for them later).
- Fix: The blue Wit Factor and white factor (Wit Experiences) now also raise starting Wisdom (a leftover upstream bug).

### Wiki Updates

- [Skills and Evolution](Skills-and-Evolution): Added 3 new skills, updated evolution paths and threshold wording, and changed Trainer-sold Skill Books to 27.
- [Retirement, Graduation, and Factor Inheritance](Retirement-and-Inheritance): Updated the two Wisdom rows in the factor table to match the other four stats, and removed the "not synced yet" note.
- [Race Meetings, Race Phone, and Betting](Race-Meeting-and-Betting): Added Pony Cameras to loaned items and noted that commands cannot be used to teleport into the racecourse.
- [World Exploration, Decorations, and Misc](World-and-Misc): Added Pony Cameras, updated Trainer Skill Books to 27, and noted that chest Skill Books exclude evolved skills and Zodiac Cup skills.
- Updated the skill count on Home to 35 and the supported version in the footer to 0.1.3 beta.

## 2026-12-06 PST

- First public release of the Wiki (15 pages).
- Sidebar: Added "Other → Wiki Changelog" linking to this page.
- [Retirement, Graduation, and Factor Inheritance](Retirement-and-Inheritance): Changed the note above the factor table to state that the "not synced yet" behavior on the two Wisdom rows is a leftover upstream bug to be fixed in 0.1.3b.
- Home: ":D" was previously auto-converted into a smiley emoji and is now displayed literally as text.
