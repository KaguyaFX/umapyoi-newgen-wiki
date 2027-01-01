# Race Circuit

Run 5 live races in a row with the same Umamusume Soul, against computer rivals only. The scores of all 5 races are added up.

- **Crafting (shaped, yields 1 Race Circuit Machine)**: Top row `Iron Ingot + Race Ticket + Iron Ingot`, middle center `Lectern`, bottom row `Iron Ingot + Gold Nugget + Iron Ingot`.
- **Usage**: Place and right-click to open the screen. Mine with an axe.

---

## Registration and Flow

1. **Enter**: Equip the Umamusume Soul you want to run, choose your schedule settings and Extra Rules in the screen, and click "Enter". This consumes 1 Race Ticket of any kind. The lowest-tier Race Ticket in your inventory is taken first, with Custom and unidentified Race Tickets taken last; Creative mode consumes no ticket.
2. **Enter Race 1**: Click "Enter Race 1" in the Race Circuit Machine to go straight to the paddock; the race starts 2 minutes later. Singleplayer players or operators can use the Skip to the stalls clock to skip the wait. If the racecourse is in use, wait until that race meeting ends.
3. **Continue to the next race**: Return to the Race Circuit Machine after each race and click "Enter Race N" to start the next one. The screen can be closed at any time and reopened later, with no time limit between races.

- **Eligibility**: Any equippable Umamusume Soul can enter. It does not need to have run a Debut race, retired souls can enter as well, and it is not restricted by the career calendar.
- **Training between races and swapping souls**: Between races you can continue training, learn skills, or retire the soul, but you must use the same Umamusume Soul; other souls cannot enter the next race.
- **Lost soul**: If the entered Umamusume Soul is lost, the only option is to click "Abandon".
- **Disconnects and interruptions**: A race interrupted by disconnecting or closing the game can be entered again.
- **Other players and betting**: Only the entrant can run, and no server-wide announcement is broadcast. Other players can spectate and bet; settlement displays winning results, but all stakes are refunded in full, the same as in Custom Races (see [Race Meetings, Race Phone, and Betting](Race-Meeting-and-Betting)).
- **Unofficial races**: Circuit races do not count as official races. They give no rewards, do not count toward race records, and do not count toward prerequisite win conditions for any race.

---

## Schedule Settings

| Setting | Options | Multiplier |
| :--- | :--- | :--- |
| **Surface** | Turf / Dirt / Both | Single ×1.00; both ×1.10 |
| **Distance** | Any 1–4 categories (Sprint / Mile / Medium / Long), or Custom range (1000–4000 m) | 1 category ×1.00; 2 ×1.10; 3 ×1.25; 4 ×1.45; Custom range ×1.00 |
| **Rivals** | 1–59 (default S+) | `level² ÷ 160` (C+ Lv. 10 ×0.63, S+ Lv. 16 ×1.60, SS+ Lv. 18 ×2.03, UG Lv. 20 ×2.50, UC+ Lv. 30 ×5.63, LG- Lv. 39 ×9.51, MAX Lv. 59 ×21.76) |
| **Schedule** | Shown (all 5 races visible before starting) / Hidden (each race revealed only when entered) | Shown ×1.00; Hidden ×1.10 |
| **Extra Rules** | 18 rules in any combination (see below) | Multipliers of all selected rules multiplied together |

`Total multiplier = Surface × Distance × Rivals × Schedule × all selected Extra Rules`

- **Race draw**: The 5 races are drawn from regular Pre-OP to GI races matching the chosen settings; Twelve Zodiac Cups, the URA Finale, EX races, and Custom Races are excluded. Races at ParisLongchamp (Prix de l'Arc de Triomphe, Prix du Cadran) and Santa Anita (Downhill Turf) can also be drawn; their built-in Drawback skills still apply, and rival levels follow the circuit's settings. If any GI race is in the candidate pool, Race 5 is always a GI. A circuit cannot start if fewer than 5 eligible races exist (there are 13 Turf races at 2500 m or longer, and no Dirt races at 2500 m or longer).
- **Per-race rival strength**: Let the step be `N` (`N = 1` for chosen levels 1–13, `N = 2` for 14–23, `N = 3` for 24–38, and `N = 5` for 39 or higher). Races 1–4 use rival levels of `−N`, `+0`, `+0`, and `+N` relative to the chosen level (in random order), and Race 5 is always `+N` (capped at MAX). Race 5 always has the strongest rivals in the circuit.
- **Random condition rolls**: Each race has an 80% chance to gain 1 random condition, and on top of that a 30% chance to gain a 2nd one.

---

## Scoring

| Place | 1st | 2nd | 3rd | 4th | 5th | 6th | 7th | 8th | 9th | 10th or lower | Did not finish |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **Base Points** | 300 | 200 | 150 | 120 | 100 | 80 | 60 | 40 | 20 | 10 | 0 |

`Race score = Base points × race random condition multiplier × total multiplier` (rounded to the nearest integer). The sum of all 5 races is your final score for the circuit.

**Example**: Rivals SS+ (×2.03), Turf, Medium and Long (×1.10), and the Extra Rule "High Spirits" (×1.10) give a total multiplier of `1.1 × 2.03 × 1.10 ≈ ×2.45`. With no extra random condition multiplier, a 1st-place finish scores about 735 points, and five wins score about 3675 points.

---

## Extra Rules

Selected by the player at entry; apply to all 5 races:

| Rule | Multiplier | Effect |
| :--- | :-: | :--- |
| High Spirits | ×1.10 | Every rival is in a Good or Great mood |
| I Never Said I'd Come!? | ×0.95 | Every rival is in a Normal mood |
| Collapse | ×0.80 | Every rival is in a Bad or Awful mood |
| Sudden Death: Top 1 | ×2.00 | Your circuit ends if you finish below 1st or fail to finish |
| Sudden Death: Top 2 | ×1.60 | Your circuit ends if you finish below 2nd or fail to finish |
| Sudden Death: Top 3 | ×1.35 | Your circuit ends if you finish below 3rd or fail to finish |
| Buff Lock | ×1.40 | No runner can use buff skills |
| Passive Lock | ×1.20 | No runner can use passive skills |
| Recovery Lock | ×1.10 | No runner can use recovery skills |
| Debuff Lock | ×1.05 | No runner can use debuff skills |
| Unique Lock | ×1.05 | No runner can use unique skills (rainbow frame) |
| Fog of War | ×1.10 | You have Darkness during the race |
| True to the End | ×1.00 | Every race is run with the soul as it was when you entered; later changes do not count |
| I Don't Want to Race! | ×1.00 (×1.15 with True to the End) | Your Umamusume's mood drops one step after each race |
| Nameless | ×1.50 | Only R-rank Umamusume can enter |
| Synthetic Enthusiast | ×1.00 (×0.95 with Nameless) | Every race takes place on a synthetic surface; racecourses and distances stay the same; choosing both surfaces no longer grants a multiplier bonus |
| Genius Syndrome | ×1.15 | Every rival's surface and distance aptitudes rise one grade, S at the highest |
| Enemy of My Enemy | ×1.30 | Every race has a stronger copy of you: skills, aptitudes, and mood are copied, and every stat is set to at least that race's rival level, then raised by 5% |

Only one of the three mood rules (High Spirits, I Never Said I'd Come!?, Collapse) can be selected at a time, and only one of the three Sudden Death rules can be selected at a time. When True to the End is active, a copy of the soul taken at entry runs the races while your own soul is stored and returned afterward; training or learning skills between races has no effect on this circuit.

Unique Lock disables all rainbow-frame skills, including Japan's #1 Umamusume and the 5 Zodiac Cup skills.

---

## Random Conditions

Drawn at random per race; conditions already decided by selected Extra Rules will not be drawn:

| Condition | Multiplier | Effect |
| :--- | :-: | :--- |
| High Spirits | ×1.10 | Same as the Extra Rule |
| I Never Said I'd Come!? | ×0.95 | Same as the Extra Rule |
| Collapse | ×0.80 | Same as the Extra Rule |
| Fog of War | ×1.10 | Same as the Extra Rule |
| Well Prepared | ×1.15 | Every rival carries one extra rare skill (not carried if the rival's stats do not meet the requirement) |
| Missing Gate Numbers | ×1.10 | Runners draw from all starting stalls, so there may be gaps |
| Full Field | ×1.05 | 18 runners in total |
| Small Field | ×0.95 | 8 runners in total |
| Rain, Thunderstorm | ×1.00 | It rains / thunderstorms during the race |
| Is This My Race? | ×1.00 | Everyone's surface and distance aptitudes drop one grade for this race, G at the lowest (does not appear if Genius Syndrome is selected) |
| Still Not Open!? | ×1.00 | The wait before the gates open becomes 2 to 10 seconds (normally 2 to 5 seconds) |
| Malacclimatization for All | ×1.00 | Every runner carries Malacclimatization |
| Decompensation for All | ×1.00 | Every runner carries Decompensation |
| Being the Favourite Is Amazing! | ×1.00 | The favourite when betting closes has full speed −0.2 blocks/s |

---

## History

Each player's last **10 circuits** are kept (including runs ended by Sudden Death, excluding abandoned runs), along with an all-time high score recorded permanently. Every recorded run can be opened to inspect the details of all its races.

---

## Advancements

| Advancement | Requirement |
| :--- | :--- |
| **Onward to Destiny** | Obtain a Race Circuit Machine |
| **A1 yet?** | Finish a whole circuit (must finish all 5 races) |
| **That Wasn't in the Script!** | Finish a whole circuit with the Hidden schedule mode |
| **Shattered Self** | With Enemy of My Enemy on and rivals at SS+ or higher, win all 5 races |
| **Meat Grinder** | With all 5 skill locks on and rivals at SS+ or higher, win all 5 races |
| **X-Rounder** | With both surfaces and all 4 distance categories selected, Synthetic Enthusiast off, and rivals at SS+ or higher, win all 5 races |
