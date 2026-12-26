# Race Meetings, Race Phone, and Betting

**Race meetings** are server-wide public races held in a separate racecourse dimension (only one can run on the server at a time). Whether you are running yourself for the win, spectating from the stands, or buying horse tickets for a small wager, it all happens here.

---

## Full Flow of a Race Meeting

1. **Starting a race meeting**: At a **Race Registration Terminal**, switch to the "Race Meeting" tab, insert 1 Race Ticket, and click "Hold race" (open the meeting without entering) or "Hold & run" (Adaptive races must be started with "Hold & run"). Before the race opens, the race world automatically switches to and builds that race's venue (each of the 14 Japanese venues has its own course; overseas races are held at the default venue Nullum for now, and the URA Finale at a suitable venue picked at random among Tokyo, Nakayama, Kyoto, Hanshin, and Hakodate). Building a venue for the first time takes a while; after that, only what changes is laid again.
2. **Entries and paddock parade (default 5 minutes)**: Once the track is ready, a race announcement is broadcast server-wide. Players in any dimension can press the **`I` key** to open the quick window and choose **Run** or **Watch**. Entering records the race on the Umamusume Soul you are currently wearing; you can still train or learn skills before entries close, and your latest state is used at the start. Venues have a grandstand, paddock, viewing deck, and big screen, with lamps, distance poles, and trees; the grandstand has three open galleries (a ground-floor crosswalk and two upper galleries) with stairwells and a canopy (small custom ovals get a smaller version), keeping the same size, tunnels, and spectator entrance as before. During this time, computer runners walk around and rest in the paddock, where you can walk over and check the gate numbers and mood above their heads.
3. **Entries close (2 minutes before start)**: New entries close; entrants who are not at the racecourse, who are not wearing the Umamusume Soul they entered with, or whose eligibility has become invalid count as withdrawn, are disqualified, and are replaced by computer runners.
4. **Betting closes (1 minute before start)**: Betting stops and final odds are locked in.
5. **Call to post and loading into the stalls (30 seconds → 15 seconds before start)**: Runners are moved onto the track to get in position, loaded and locked into their stalls 15 seconds before the start (loaned items are taken back at this time), and then wait for a random gate opening with no countdown.
6. **Race, results, and closing (3 minutes)**: After crossing the finish line, runners slow down to a walk and stay on the course until the fireworks end; after 10 seconds, official placements, prizes, and horse tickets are settled; once the closing countdown ends, everyone is automatically returned to their original world (closing ends early if nobody remains at the racecourse). In races that switch courses mid-race (Arima Kinen, Takarazuka Kinen, and 3200 m races at Nakayama and Hanshin), any player still behind the junction when the switch happens is **disqualified**, sent to the stand, and given the spectator kit.

> [!TIP]
> Singleplayer players or server operators (OPs) receive an extra **Skip to the stalls clock** in hotbar slot 8 upon entering—if you don't want to wait the full 5 minutes, right-click it before runners are called to the track to jump straight to loading into the stalls (this also closes betting immediately).

---

## Additional Notes

- When you enter the racecourse, the system automatically stores your **entire inventory, armor, XP, health, hunger, potion effects, and other Curios**, keeping only your equipped **Umamusume Soul** (along with a cosmetic copy of your apparel). Everything is returned intact when you leave the racecourse; even if you disconnect midway or the server crashes, it is automatically restored when you log back in.
- Race prizes, Twelve Zodiac Cups Skill Books, and Race Tickets refunded from a voided or canceled race before the start are all **automatically delivered** to your inventory after you **return to the Overworld and get your inventory back**.
- **Loaned items** (given automatically upon entry; cannot be dropped):
  - **Race Phone** While held, shows a mini track map and live top 5 in the bottom-right corner; right-click to open the full phone interface.
  - **Spyglass** For watching races from a distance in the stands.
  - **Exit Door** Right-click anytime to return to the Overworld. If you are an entrant after entries have closed, you must **sneak + right-click** to confirm withdrawing; **once loaded into the starting gate, it locks and you cannot leave voluntarily**.
  - **Pony Camera / Pony Telephoto Camera** Whichever camera type you have on you when entering, one loaned copy of the same type is provided (only one of each type, regardless of how many you brought), so you can take photos on site.
- The racecourse can only be entered through a race meeting; you cannot teleport in with commands such as `/tp` or `/teleport`.
- The first time an older world opens with 0.2.0, its race world regenerates once by itself for the new terrain; stashed belongings, betting accounts, and mail are untouched, and nothing needs to be deleted.

---

## Phone

Right-click the Race Phone at the racecourse to access 3 tabs at the bottom:

1. **Entries / Results**: View every runner's gate number (8-color bracket numbers), player/computer tag, mood, 3-column forecast marks, and popularity rank (click the column headers to toggle sorting by gate number or popularity). **Click any runner's row** to inspect their five stats, aptitudes, full skill list, and current odds. Automatically switches to the final results table after the race.
   - **Race detail page**: On your own runner card, click the button at the right end of the name bar to see how this race affects you: the race conditions (distance and category, surface, direction, weather, ground and what the ground does to acceleration and stamina use, and the stats this race corrects), your mood and its multiplier, your aptitudes for this surface, distance, and strategy, the passive skills that work in this race and what they give, and the resulting speed bonus, acceleration, stamina, and the share of the bonus kept when stamina runs out.
2. **Course**: Before the race, view course direction, distance, surface, weather, this race's own final straight length (1000 m on Niigata's straight), and where the final leg begins; direction arrows on the course map follow the course at any angle, with three on every straight and bend kept off the start and finish lines. During the race, watch live runner dots across the entire course and a close-up strip of the front pack.
3. **Tickets**: View current odds, place bets, and track the horse tickets you have bought.

---

## Racecourse Account and Horse Ticket Betting (HT)

The betting currency is called **Horse Tickets (HT)**, stored in your separate racecourse account and unaffected by racecourse inventory storage.

### How to Deposit and Cash Out
At a **Race Registration Terminal**, switch to Tab 3, "Ticket Counter":
- **Pay in for HT**: Put in any of the items below to convert them directly (blocks are worth 9×):
  - Iron Ingot `10` HT · Gold Ingot `20` HT · Diamond `80` HT · Carat `80` HT · Netherite Ingot `320` HT

Every **`100` HT** can be exchanged for 1 Carat (hold `Shift` to adjust by 10 at a time).

### Betting Rules: Win and Place
While at the racecourse, click any runner in the Race Phone's "Tickets" tab to place a bet (default **10 HT minimum stake**; additional bets on the same runner merge together):

| Bet Type | How to Win | Field Size Requirement |
| :--- | :--- | :--- |
| **Win (WIN)** | Your chosen runner finishes **1st** | At least 2 runners |
| **Place (PLACE)** | Your chosen runner finishes in the top 3 (top 2 in 5–7 runner races) | At least 5 runners (no Place bets under 5 runners) |

### Odds, Pools, and Refund Rules
- **Odds**: The system simulates the current lineup running the race many times in the background to estimate win probabilities, and seeds a virtual spectator pool scaled to the race tier (500 HT for Debut up to 5000 HT for GI/EX). If any runner's skills or aptitudes have changed by the time entries close, odds are recalculated.
- **Heavy betting lowers odds**: Because this uses a pari-mutuel pool system, the more you put on the same runner, the lower you push her odds yourself (floored at `1.0`×).
- **When bets are refunded in full**:
  - The runner in that gate changes during the entry period (a player replaces a computer runner, or a player withdraws and a computer takes over);
  - The runner withdraws or fails to show up before the gates open;
  - The race meeting is canceled, voided, nobody finishes, or the server restarts unexpectedly.
- **When bets are not refunded**: **Once the gates have officially opened**, if a runner gives up or disconnects midway, **bets are not refunded**; if a spectator leaves the racecourse early after betting, the race still finishes and settles payouts to their account normally.
- Betting in EX Custom Races calculates odds and displays winning stamps normally, but **everyone's stake is refunded upon settlement**, with no real profit or loss and no advancements granted; the same applies to [Race Circuit](Race-Circuit) races.
