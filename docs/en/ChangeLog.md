# Wiki Changelog / Content Changelog


To avoid confusion, future updates will also be archived here.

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
