# Getting Started and Basic Controls

---

## Environment and Dependencies (FOR 1.21.1)

| Name | Version Requirement | Notes |
| :--- | :--- | :--- |
| **Minecraft** | `1.21.1` | Required (requires Java 21) |
| **NeoForge** | `21.1.0` or higher | Required (`21.1.60+` recommended) |
| **Mysterious Mountain Lib** | `1.3.16-1.21.1` or higher | Required |
| **Curios API** | `9.0.5+1.21` or higher | Required (`9.2.0+1.21.1` recommended) |
| **Patchouli** | `1.21-87-NEOFORGE` | Recommended; enables the in-game *Tracen Trainers' Manual* |
| **JEI** | `19.x` | Optional; view crafting recipes, Pedestal Summon, and Transfer Register outputs |
| **Create** | Version for 1.21.1 | Optional; enables mixing recipes for the 8 specialty foods and drinks |

- Do not install the original Umapyoi at the same time.
- On a server, the server and every player must all use 0.2.4 (network protocol 1.3; cannot connect with 0.2.3; existing worlds open as they are).
- With Patchouli installed, you automatically receive a *Tracen Trainers' Manual* when entering a world for the first time. You can also craft one with **any book + Carat**.
- If you install third-party Umamusume or Support Card addons on the server and want them included in the random gacha pool, add their mod IDs to `pool_namespaces` in the server config file `umapyoi-common.toml`.
- Numbers that decide how strong anyone is, how they grow, and how races turn out are **the mod's own by default** and not read from the config, so that updated numbers reach everyone at once. If you really need your own, turn on `umapyoi_custom_setting` at the top of `umapyoi-common.toml` and edit `umapyoi-custom-setting.toml`. With it on, later updates to the numbers may not reach you, so please leave it off otherwise. Race times, field size, weather chances, draw rates, career length, and survival strength can still be changed directly in `umapyoi-common.toml`.

---

## Beginner Walkthrough

1. **Craft a Pedestal for Gacha**: Craft a Carat with a **carrot + diamond or emerald**, then craft a Silver Umamusume Pedestal with stone, iron ingots, and a Carat, and put in Carats or Umamusume Tickets to draw Faded Umamusume Souls. Right-click an empty pedestal with a vanilla **book** to convert it into a Support Album Pedestal for drawing Support Cards (the book is not consumed). See [Gacha, Pedestals, and the Three Goddesses Statue](Summoning-and-Goddesses) for details.
2. **Activate at the Three Goddesses Statue**: Craft a Three Goddesses Statue (2 blocks tall) with Carats and stone, then place a Faded Umamusume Soul inside and wait 10 seconds to activate it into an Umamusume Soul.
3. **Choose a Training Route**: A newly activated soul **cannot be equipped yet**; you must first put it into a Training Terminal (auto-training) or a Self-Training Terminal (career) to decide its route. See [Two Training Routes](Training-and-Career) for details.
4. **Equip the Soul, Learn Skills, and Race**: Once a route is chosen, you can equip the Umamusume Soul. Use a Skill Learning Table to learn skills with Skill Books or customize a unique skill, craft a Debut Race Ticket with a **Blank Ticket + emerald**, and build a Race Registration Terminal to enter races. See [Racing System Overview](Racing-Overview) for details.
5. **Retire for Graduation (Full Awakening)**: After training ends, register retirement at a Retire Register Lectern. The Umamusume Soul is not consumed, its stat bonuses in the survival world unlock from **25% to 100%**, and you receive an Umamusume Spirit to pass down to the next generation. See [Retirement, Graduation, and Factor Inheritance](Retirement-and-Inheritance) for details.

---

## Common Keybinds

| Default Key | Function |
| :---: | :--- |
| `[` | Use the currently selected active skill |
| `↑` / `↓` | Switch to the previous / next learned skill |
| `J` | Expand / collapse the career events list during a career |
| `I` | Open the enter / watch window for the current race meeting |
| `F10` | Drag to reposition the skill box and mood box on screen (press `R` to reset to default) |

> [!TIP]
> To view item details, hover over an **Umamusume Soul** or **Umamusume Spirit** and hold `Shift` to expand stats, aptitudes (surface, distance, and strategy), traits, and factors; hover over a **Skill Book** to see learning requirements and survival effects by default, and hold `Shift` for race effects; hover over a **Support Card** to see all stat bonuses, skills, and effects directly, and hold `Ctrl` for the full list when there are more than 3 Supporters.

---

## Equipment Slots and HUD

### Two Curios Slots
When you open the Curios panel in your inventory, you will see:
- **Umamusume Soul**: The main functional slot determines your actual stats, skills, and career. The **cosmetic slot** on the right can hold another Umamusume Soul, which **only replaces your character model** without affecting stats or skills.
- **Umamusume Apparel**: Hidden by default; **equipping an Umamusume Soul automatically unlocks 1 slot** for wearing school uniforms, gym uniforms, swimsuits, or specific outfits.

> [!NOTE]
> While wearing an Umamusume Soul, vanilla armor models are hidden by default (armor defense still applies), while Elytra render normally by default. If you want to show vanilla armor, enable `vanilla_armor_render` in the client config `umapyoi-client.toml`.

### Screen HUD Overview
- **Bottom-right vertical bar (Action Points / AP)**: Energy spent to use active skills. Outside races, it hides automatically when full; when an active skill is selected, a tick mark appears (white means enough to use, red means not enough).
- **Skill box and mood box**: Displays the currently selected skill and the 5 mood levels. During a race, skills that cannot be used are grayed out, and the box shows a flame effect while a skill is active.
- **Top-left calendar (career only)**: Displays the current period and remaining turns (62 → 1). Shows a red `!` when there are unread career events, and a yellow pause icon when you enter the racecourse dimension (career turn countdown pauses).
- **Top-left skill effect panel (live races only)**: Shows one row per active skill with its effect icons and remaining time bar, with the combined change to the speed bonus on top. See [Live Race Guide](Race-Guide) for details.
- **Bottom-left vertical bar (live races only)**: The green/orange/red bar is your race stamina bar, and the white line is the low line marker; the thin gold bar immediately to its left is the strategy saving-up bar; your current ground speed is displayed in real time below.
- **Left slope meter (live races on sloped courses only)**: Positioned above the stamina bar, showing the slope percentage underfoot, `▲` uphill / `▼` downhill / gray bar flat, and the terrain from 35 m behind to about 130 m ahead. Hidden on flat courses.

---

## Common Issues

| Issue | Cause and Solution |
| :--- | :--- |
| Cannot equip a newly activated Umamusume Soul | A newly activated soul is in the "Undecided" route state; put it into a Training Terminal or Self-Training Terminal to choose a route first, then you can equip it. |
| Cannot find the "Umamusume Apparel" slot | This slot only appears **after you equip an Umamusume Soul**. |
| Cannot unequip an Umamusume Soul at the racecourse | Swapping or unequipping an Umamusume Soul is disabled inside the racecourse dimension; return to the Overworld to change it. |
| Constantly slowed while holding a Naginata or Metal Baseball Bat | Both weapons require wearing an Umamusume Soul to wield properly; without one equipped, you continuously receive Slowness and Mining Fatigue. |
| Stat bonuses feel low early in a career | During training (as well as after completing the career but before registering retirement), only **25%** of stat bonuses apply in the survival world; retire at a Retire Register Lectern to unlock 100%. |
