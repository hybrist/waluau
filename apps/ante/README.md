# Ante Magic fixture

A player-versus-Arch-Mage trick-taking game built on the Waluau 2D game engine.
It preserves Poker Tricks' deck, exchange, wager, hand-ranking, and computer
search while replacing the casino-table presentation with a magical robbery
inside an arcane vault. A won breach pays its round and pot, plus a bonus that
climbs with the rarity of its five-card poker hand.

The four suits are now Red Cups, Blue Bells, Black Swords, and Green Leaves,
the four schools of magic. Cards
are relics, the shared board is the vault's wards, points are sparks, exchanges
are feints, and each trick is a breach. Poker categories are presented as magical
formations such as a bound pair, arcane sequence, and perfect convergence.
The Arch Mage can commit any valid feint without a mana balance. Winning a
breach clears a standard vault; losing one costs a heart and starts another
breach in the same vault, unless it was the run's last heart. Boss vaults use
the longer final-hand rule described below.
Each breach has exactly three feint opportunities. The first follows a
three-card community deal, then a fourth card and a fifth card are dealt before
the second and third opportunities. Both sides propose once per opportunity;
the stronger proposal executes, and every non-pass proposal must use strictly
more cards than either side's previous maximum. The ceiling is the current
community size, so a three-card flop swap can still be followed by swaps of four
and five. In a boss battle, proposal history resets for the next breach.

After the river feint, each side commits two private cards and the strongest
five-card poker hand among those two and the five community cards wins. As in
Texas Hold'em, the winning five may use both, one, or neither committed card.

A vault is one heist inside a longer roguelike run of nine. The pool is the
run's, not the vault's: clearing one carries its remaining mana into the next,
and every cast spends from it for good. Between two vaults the run stops at the
shop, where that same mana buys spell scrolls and healing potions.

A run also starts with three hearts. Every hand the Arch Mage wins removes one,
including a hand inside a vault the player ultimately clears. Hearts travel
through the fence and into later vaults, and clearing one does not repair them.
The shop is the only place they move upward, one potion at a time. Every loss
therefore shrinks the run's remaining margin for error, and losing the last
heart ends the run as soon as that hand resolves; a potion cannot buy it back.
The next heist is then the first vault of a fresh run. R restarts the run from
vault one at any point, which is also why a settled vault is never left standing
on the board.

Clearing the ninth vault wins the run — and does not stop it. The city and its
sequence of vaults continue for as long as the run still has hearts.

The robbers set out with the one spell the menu picked and can hold four ready at
once, on keys 1 through 4. A visit to the shop stocks exactly two offers, drawn
without replacement from one pool: a scroll for each of the twelve spells, plus a
healing potion. A scroll for a known spell carries its next level; a scroll for
a new kind starts at level one and takes the next free key. There is no separate
learn-or-upgrade product and no trade prompt: once all four keys are taken, a scroll
for another kind is unavailable rather than forgetting a spell the run already
carries. The potion restores one heart and is unavailable at full health, which
is the same rule wearing different clothes — an offer the run cannot take is
shown greyed rather than rerolled into one it can. Every scroll costs four mana
and the potion six, dearer because a scroll is cast for the rest of the run
while a potion is spent the moment it is drunk. Buying an offer marks that line
sold and nothing takes its place; reaching the next shop is what restocks them.
Losing the last heart, or losing a boss's final hand, ends the run and everything
it bought with it, so a fresh run sets out with its starting spell at level one
again.

Level is what a scroll buys, and Firebolt is the spell that spends it on reach:
a level-N bolt burns N wards at once. The aimed ward goes first and its nearest
neighbours follow, spreading outward — right, left, right — so the aim names the
centre of what burns. A bolt thrown at the end of the row keeps spreading along
the side that still has board rather than wasting the level, and a level past the
row's width takes the row whole. Every ward it reaches ignites off the same clock
and crumbles together, and the deck refills all of them in one throw. Freeze Ray,
Raise Card, and Clone take the one ward they were aimed at, whatever their level.

The starting vendor still offers Firebolt, Freeze Ray, Raise Card, and Clone.
Eight additional spells can be learned in shops during a run, each costing five
gold per cast:

- **Drain Life** immediately lowers every card in your hand by one rank
  (minimum 2) and restores exactly one heart. It requires missing health and
  never revives an ended run. Its effect stays the same at every level.
- **Second Wind** immediately raises the lowest-ranked card in your hand by its
  spell level (maximum Ace). Ties use the first card in hand order; an all-Ace
  hand cannot cast it.
- **Wither** lowers a selected table card by its spell level (minimum 2). A
  target already at 2 costs nothing.
- **Mind Read** immediately reveals every card currently in the opponent's
  hand. Those cards stay face-up while held; later draws remain hidden. Casting
  again while the entire hand is already revealed costs nothing.
- **Tornado** randomly takes up to its level in cards from each hand and the
  center, shuffles them into one pool, and deals the same number back to each
  area. Frozen center cards stay put. Short rows contribute only their available
  cards. Shuffled hand cards become concealed and lose their watched marks;
  untouched cards keep their information. The deck and wagers are unchanged.

- **Oblivion** destroys every exposed card in both hands: watched cards and
  cards revealed by Mind Read. They join the spent pile, and each destroyed slot
  refills from the deck with a concealed card, including in boss battles.
  Concealed hand cards and the center stay unchanged. No exposed cards, or too
  few cards in the deck to refill every slot, means no cast and no gold spent.
  Its reach is always all exposed cards, regardless of level.
- **Color Change** gives a selected table card a random new color, always
  different from its current color. Its rank is unchanged.
- **Rank Change** gives a selected table card a random new rank from 2 through
  Ace, always different from its current rank. Its color is unchanged.

Suits and exposed-card knowledge survive rank-changing spells.

Every third vault of a run is a boss battle: both sides start with seven relics
rather than five, widening the opening feint and committed-pair choice. Spent
pairs are not replaced. The hands shrink by two after every breach until fewer
than two relics remain and no further hand can be played. The player has to
survive that whole duel without losing its final hand; an earlier win only earns
its gold, while every Arch Mage win still costs a heart. A win or tie on the
final hand clears the boss. A loss ends the run even if hearts remain.
Everything else — feints, wagers, and scoring — matches a standard vault. The
menu's BOSS RUSH starts a run made of nothing else: five vaults rather than nine.
Both hand rows tighten their pitch (and the fan its tilt and arc) so a
seven-relic row still clears the deck and the three right-edge piles.

Which boss a boss vault is fought against is drawn rather than fixed, and it is
drawn before the vault rather than at its door: a run always knows which boss is
coming, which is what will let a fence say what the robbers should be preparing
for. The boss standing in a boss vault is the one the run walked in carrying,
and the roll for the next one is made once that vault is behind it. A run keeps
the bosses it has not fought in a pot and takes each roll out of it; only an
empty pot throws the roster back in, holding back the boss just fought, so
working through the roster and starting it over cannot stand the same boss up
twice running. The roster holds one boss today, the seven-relic Arch Mage above,
so every roll returns it and nothing the player sees has changed; the pot is
what a second boss, and the endless city's unbounded run of boss vaults, will be
rolled out of.

The browser entry imports only the engine facade and contains no DOM or canvas
host calls. The menu, game, help, history, and final outcome all use the live
canvas size. A uniform unit scale keeps cards, text, circles, and line widths
proportional, while the logical viewport expands along whichever canvas axis
has more room. Semantic regions—headings, hand rows, wards, controls, piles,
and footers—place themselves from those live dimensions, so additional width
or height becomes game space rather than a fixed board or letterbox. Trick
results remain on the board, where
color identifies the winning formation and any decisive kickers.
After the reveal flips, the winner's two committed cards fly out of their row
and flank the five community cards. The best five are marked within that
seven-card pool; a single golden halo then ignites around the whole set while the losing
pair ignites at its centre, chars through along a ragged ember front, and
crumbles into drifting ash. When play advances, those ashes gather at the
neutral pile and the two burned faces reform there instead of returning to
their old hand slots. Firebolt uses the same reappearance for the ward it
destroys. That halo remains gold
when the player wins; when the Arch Mage holds the wards, contracting crimson
seals, sinking ash, and encroaching shadow smother the formation instead. The
game's own vertex/pixel shaders keep both result fields moving off the live
frame clock even while the settled reveal itself holds still. A missing or
invalid defeat shader is treated as a visible fixture error rather than falling
back to an unshaded result. Black-school cards use a separate local-space
shader: a rotating violet accretion nexus collapsing into a black event horizon.

Relics use a 92-by-128 cut-paper silhouette, close to the traditional playing-
card ratio, with rounded corners and no printed perimeter stroke. Their dark
parchment carries rubbed washes and fine fibers rather than a perfectly even
UI fill. Number cards arrange one small school glyph per rank in celestial
constellations — a seven visibly carries seven glyphs — while J, Q, and K keep
their familiar ranks across twelve dedicated folk-print court plates. Every
school has a book-reading apprentice, an orb-bearing seer, and a staff-wielding
mage: Red channels power and emotion, Blue trains meditative reciprocity, Black
reads medicine and vital energy, and Green practices druidic transformation.
The Ace is a single major omen. This keeps the deck mechanically legible
without borrowing the mirrored portraits or suit layout of a poker deck.

Cards never simply appear or vanish: every relic and ward is dealt off a
visible face-down pile beside the board — the opening hands, each round's
flop, turn, river, and the two replacements both sides draw after a standard breach — and when a
breach's continue press ends the round, the resolved formation is scooped up:
its cards slide together into one pile, which then carries to a face-up
spent pile at the board's right edge, mirroring the draw pile on the left.
While the pile carries off, the surviving cards in each hand slide down
into the slots the spent pair vacated, so the hands are settled before the
replacements are dealt beside them. A
won feint plays out in three beats: the winner's relics rise out of the hand,
the displaced wards are set aside at the board's edge, and both groups then
travel to their final slots, flipping face up or face down to match where
they land.

A feint is the only way a relic's identity crosses the table: both sides are
looking at the wards, so whichever hand takes one has gained a card the other
side has already read. Those slots are tracked and wear a small eye until the
relic is spent — on the player's fan the eye warns that the Arch Mage knows
that relic, and on the Arch Mage's sealed row it marks a relic the player is
owed a look at, so the seal there is only veiled: its field goes translucent
and the rank and school show through while the engraving stays crisp. Cards
drawn off the pile are secret again, and a ward on the board is public anyway,
so neither is ever marked.

Freeze Ray locks its targeted ward out of feints for both the player and the
Arch Mage. In a boss battle, a ward frozen after the feint stays in its board
slot when the breach resolves while the other wards rotate, then thaws for the next round.
The freeze also thaws as soon as a feint resolves, so each cast affects only
the current transition.

The player's relics are held as an overlapping, tilted fan. Relics keep the
order they were dealt in until C or V regroups them by school or by rank —
the eye marks, cursor, and any pending binds follow their relics to the new
slots; the fan slides open around whichever one the cursor
holds, giving it room rather than lifting it in front of its neighbours. Parting
moves a relic along the fan's arc, so it tilts and dips as it goes instead of
skidding sideways out of the curve, and relics turn into and out of that tilt as
they are dealt or spent. The Arch Mage's sealed row and the board's wards stay
flat.

## Controls

The app boots to a menu screen with NEW RUN, BOSS RUSH, and HOW TO PLAY
options. Arrow keys (or hovering) move the selection, Enter/Space or a click on
an option activates it, and ? jumps straight to help. Activating NEW RUN or
BOSS RUSH picks a starting spell and then begins the run — that gesture also
unlocks browser audio — and M returns to the menu from the vault, abandoning
the run. The menu and the heist board are separate screen modules
(`menu.walu` and `game_screen.walu`); `main.walu` only decides which one
receives engine callbacks. One heist screen spans a whole run, dealing each
vault in place from the run state it owns.

Both screens stand on one city map. `main.walu` owns it (`city_map.walu` for
the model, `city_map_render.walu` for the drawing) and draws it under whichever
screen is live, because the run crosses it rather than visiting it: the title
drifts over a city, the starting spell is bought at the first street vendor on
the route, every fence between two vaults is the next vendor along it, and a
vault is the house the camera goes into. The route alternates the two — vendor,
house, vendor, house — with the road already walked drawn solid in gold behind
the robbers and the road still to come dashed ahead of them, so the map is the
run's progress bar as well as its backdrop. Both the route and the renderer
use the same generated city. Vendors stand at building access points, duels
mark the actual footprint's front door, and shortest street paths connect them
through the generated junctions and bridges. A route visits each reachable
house before reusing houses on an endless run.

The vault keeps its own backdrop, and the map goes into it rather than cutting
to it. A screen change is two movements taking the screen in turn, never at
once: the robbers walk the block to the door, and then the camera closes on the
house through five octaves of zoom until the room behind it is the whole frame.
The route furniture drops away first, then the surrounding city, so what is left
growing into the frame is the one house being entered — and its dark interior is
where the vault's backdrop fades in. Coming out runs the same movement
backwards: the room opens up into a block, a street, and a city, and only once
the map is standing still does the fence's offer list arrive on it. Choosing NEW
RUN pans from the drifting title view to the first vendor the same way.

Keyboard (in the vault):

- Arrow keys or WASD move focus; up/down switches between relics and wards.
- Space binds or unbinds the focused relic or ward.
- Enter commits a feint or breach.
- P passes during the feint phase.
- C sorts the relic fan by school (color); V sorts it by rank.
- 1 and 2 enter targeting for the spell on that key; arrows choose a ward, Enter
  casts, and Esc cancels. The other spell's key swings the aim over to it, and
  the aimed spell's own key calls the cast off. Drain Life, Second Wind,
  Mind Read, Tornado, and Oblivion cast immediately without targeting.
- H opens the breach ledger, ? opens help, and R restarts the run.
- On the vault's verdict, Enter, Space, or a click takes whatever the run has
  next: the fence before the following vault, the walk on into the endless city
  after the ninth, or the first vault of a fresh run after either kind of loss.
- At the fence, arrows move between the offers, Enter or a click buys the one
  under the cursor, and Esc walks past all of them into the vault. R still
  restarts the run and M still returns to the menu.
- Enter, Space, or Esc skips a running deal or feint animation.

Mouse (Love2D-style engine callbacks in logical canvas coordinates):

- Hovering a relic or ward steers the same focus cursor the arrow keys move,
  so the fan parts around the card under the pointer; hovering dead space
  leaves the cursor where it was.
- Left-clicking a relic or ward binds or unbinds it. Hit tests respect the
  fan's tilt and parting, and prefer the topmost overlapping relic.
- On-screen capsules commit a breach or feint or pass the feint; the commit
  capsule only lights up while the pending binds would be accepted.
- A click advances or skips reveals and animations, closes the ledger and
  help, and enters the next vault from the verdict screen.

| File | Purpose |
| --- | --- |
| `project.js` | Stable source-project adapter for playground and conformance hosts. |
| `main.walu` | Thin engine adapter that owns the session and routes callbacks to the live screen. |
| `menu.walu` | The pre-game menu screen: presentation plus begin-gesture interpretation. |
| `city_map.walu` | Owns the generated city and route, plus the camera pans and dissolves between screens. |
| `city_route.walu` | DOM-free street routing, building/front-door stops, and distance-based travel along polylines. |
| `city_map_render.walu` | City and route captures refracted through the same scrying lens, preserving route ink. |
| `city_route_render.walu` | Golden street progress and player marker, dashed upcoming streets, and outlines of the actual duel buildings; fades map annotations during entry. |
| `game_screen.walu` | The heist screen: rules/flow/choreography wiring and its input adapters. |
| `run.walu` | DOM-free run state: the vault sequence, its boss cadence, victory milestone and endless tail, the spell loadout, and the mana and hearts carried between vaults — including healing from potions and Drain Life. |
| `shop.walu` | DOM-free intermission between vaults: behavior-bearing item stock, quoted prices, spent offers, cursor input, and hot-replacement snapshots. |
| `items/` | The common item behavior/snapshot seam, its restore catalog, and the concrete offers: spell scrolls that teach or raise a spell without replacing the loadout, and a healing potion that gives back one heart. |
| `game.walu` | DOM-free rules, AI, commands, outcomes, and presentation snapshots. |
| `flow.walu` | DOM-free input gating, focus, modal, selection, and reveal phase transitions. |
| `choreography.walu` | Domain-level deal, feint, breach, fan, pile, reveal timing, and animation choreography. |
| `ui/layout.walu` | Retained, DOM-free intrinsic layout storage: stable boxes, in-place measurement/arrangement, rows, columns, padding, alignment, flex, and retained bounds. |
| `ui/node.walu` | The opaque retained-node interface shared by visible things: controlled presentation, measure, arrange, paint, and paint-order hit traversal. |
| `ui/interaction.walu` | Pointer enter/leave/down/up/click routing plus focus scopes, directional navigation, activation, and modal focus. |
| `ui/story.walu` | The retained-story boundary: load the presentation surface and place one stable node at the centre of a flex stage. |
| `entities/` | One file per thing on the board — see the entity table below. |
| `ink.walu` | The drawing vocabulary entities share: type, panels, school colours, and the one fade a screen is taken down by. |
| `plate.walu` | The material the vault is built from: lit faces, etched borders, domes, wells, halos, and the ramps they are made of. |
| `easing.walu` | The four curves the board moves on. |
| `card_burn.walu` | How a card comes apart: the captured sheet, the advancing front, and the ash that peels off it. Each ward slot keeps its own emitters, so wards burning together never shed the same flake twice. |
| `render.walu` | The board, composed: which entities are on it this frame, which band each gets, and the cards in flight between them. |
| `spell_cast.walu` | Target-aware spell trajectory and shared impact geometry. |
| `spell_launch*.walu` | Stable launch seam plus one independently editable carrier/impact module per spell. |
| `burn_particles.walu` | Shared card-burn shader binding and deterministic ash/ember primitives. |
| `shader_program.walu` | Registered Vite-managed fragment programs behind declaration, binding, prewarming, and diagnostic handling. |
| `src/shaders/` | Independently reloadable effect fragment stages required by Waluau modules. |
| `presentation_resources.walu` | Asynchronous asset loading, GPU promotion, audio, effects, and disposal. |
| `test/game_fixture.walu` | Narrow mutable test adapter for deterministic rule arrangements. |
| `sim.test.walu` | Deterministic Vitest assertions for rules, flow, snapshots, and full-game completion. |
| `run.test.walu` | Deterministic Vitest assertions for the boss cadence and endless tail, persistent hearts, mana carryover, the carried loadout, and run outcomes. |
| `economy.test.walu` | Aggregate Vitest measurements of what a vault pays and how persistent hearts end a run, played from a shuffled deck by a reference policy. |
| `shop.test.walu` | Deterministic Vitest assertions for item stock, spending, spell levels, full-loadout and full-health refusal, healing purchases, lifecycle, and snapshots. |
| `city_map.test.walu` | Seeded city ownership and camera pans/dissolves between screens. |
| `city_route.test.walu` | Street and bridge connectivity, real front-door endpoints, roof clearance, and travel along bends. |
| `ui/node.test.walu` | Headless assertions for retained identity, layout, arrangement, hit order, and controlled presentation. |
| `ui/presentation.test.walu` | Headless assertions for composition and the type-sized retained presenters. |
| `card.stories.walu` | Storybook stories for the relic: every state the board can put a card in, without dealing a heist that produces it. |
| `hand.stories.walu` | Storybook controls for the live hand-fan entity across card counts, selections, and focus positions. |
| `shop.stories.walu` | Playable full-screen shop sandbox with authored run state, known spells, and stock. |
| `entities/shop.stories.walu` | Storybook states and an interactive session for the retained shop entity. |
| `ui/layout.stories.walu` | Storybook stories for the retained layout solver itself, on synthetic leaves. |
| `.storybook/main.js` | Storybook configuration: the story glob and the compiler options stories are built with. |
| `tests/game-driver.js` | Shared browser-test seam for booting a heist and observing rendered frames. |
| `tests/spell-effects.spec.js` | Spell-presentation behavior isolated from menu and gameplay browser coverage. |
| `tests/music.spec.js` | Browser coverage that the theme streams, starts on the menu, and loops on into the duel. |
| `waluau.assets.json` | Package manifest for the card back, vault font, flip sound, and streamed theme. |

## Materials

Ante is lit from one direction. Everything drawn by the game — a chip, a modal
page, an ability socket, a rooftop on the city map — is a surface under that
light rather than an outline of one, and the vocabulary for saying so lives in
[`src/plate.walu`](src/plate.walu).

A **plate** is the shape the chrome is cut from: a face carrying a vertical
gradient, a hairline highlight along its top inside edge and a shadow along its
bottom, and a border drawn as four rails so the lit side is brighter than the
shaded one. A page-sized plate also carries corner brackets. `ink.panel` is a
plate, so every panel in the game is one without asking.

Curved surfaces are stacks of circles whose centres drift against the light,
which is what makes them directional: **dome** for a cap that catches the light
at its top left, **well** for a socket cut into a plate whose lit crescent
collects along its lower wall. **halo** and **aura** put a colour into the space
around a shape, which is how the game says ready, reached, or selected.

Controls are the same idea one level up. `entities/button.walu` holds a **Look**
— the finish a control is cut in, owned by its caller rather than built per
frame — a **Mood**, which is what the screen thinks of the control, and a
**Touch**, which is the separate question of what the pointer is doing to it.
The capsule, the standing chips, the menu's rows and the shop's rows are all
presets over it, so a control that gains a state gains it everywhere. Under the
pointer a face lifts; under a press it sinks, drawn by moving the bevel rather
than by darkening, because on plates this dark there is little light to take
away.

Two ramps underneath all of it: `shaded_rectangle` names a brightness at each of
the four corners, and `veil_rectangle` names an opacity instead. The difference
matters — a shade ramp darkens what it draws, where a veil lets what is already
underneath show through, so a vignette or a shadow that thins out has to be the
second one.

## Retained UI

Everything visible on the board owns a stable opaque `ui.Node`. Constructors run
when a screen or bounded presenter is created; explicit `present` methods update
the values those nodes show. Each frame remeasures, rearranges, and paints the
existing tree. Painting is intentionally still immediate and complete, but a
settled frame does not rebuild node trees, layout trees, rectangles, or solver
scratch.

The small interface lives in [`src/ui/node.walu`](src/ui/node.walu). Nodes
compose into retained rows, columns, layers, padding, and minimum-size wrappers;
[`src/ui/layout.walu`](src/ui/layout.walu) stores their intrinsic measurements,
arranged bounds, baselines, overflow result, and flex scratch in place. All
layout-affecting mutation goes through presentation methods, leaving one clear
place to add dirty propagation and cached layout decisions later without
changing callers. There is no reactive dependency graph, and pre-rendered
subtree caching is not part of this design.

Measuring needs only optional graphics metrics, so the whole tree remains
DOM-free and can be tested headlessly. With a live context a label asks the
loaded font for its width; without one it uses the built-in bitmap-font advance.
Drawing receives the WebGL2 presentation surface and the bounds retained by
layout.

[`src/ui/interaction.walu`](src/ui/interaction.walu) routes pointer movement,
enter/leave, down/up, and release-synthesized clicks through reverse paint-order
hit traversal. The same retained bounds feed focus scopes, arrow navigation,
and Enter/Space activation. Focus is generic UI state; card selection, spell
targets, purchase rules, and other game choices remain domain state. Modal focus
scopes prevent the covered board from responding.

| Entity | What it is |
| --- | --- |
| `entities/card.walu` | The relic: rank, school, and the four readings the table can have of it. The atom every other board entity is built from. |
| `entities/card_row.walu` | Cards laid flat on a pitch: the sealed row, the wards, and the five-card formation a settled breach leaves standing. |
| `entities/hand_fan.walu` | The player's hand as a tilted, overlapping arc, and the hit test that undoes its rotation. |
| `entities/ward_panel.walu` | The dark field the wards stand on, sized from the row it backs. |
| `entities/powered_card.walu` | A ward under a spell: Firebolt's burn, Freeze Ray's shell, Raise Card's grave, Growth's division. |
| `entities/deck.walu` | The sealed draw pile and its count. |
| `entities/pile.walu` | One of the three right-edge piles, face up on its last card. |
| `entities/hud.walu` | The duel title as a cartouche cut into the header band. |
| `entities/footer.walu` | The centred way back to the menu and the lower-right ability diamond. |
| `entities/vitals.walu` | The run's hearts as pips and its pool as a struck coin, in the board's lower-left corner. |
| `entities/ability_diamond.walu` | Four ready-ability sockets in South, West, North, East face-button order. |
| `entities/button.walu` | The control every clickable rectangle is cut from: one finish, three moods, and what the pointer is doing to it. |
| `entities/capsule.walu` | A clickable control, as wide as its own label. |
| `entities/action_bar.walu` | The band that asks for a decision, and the hit test for the controls it asked with. |
| `entities/label.walu` | A line of type that measures itself against the font that is loaded. |
| `entities/modal.walu` | A titled page laid over the vault, scaled to fit whatever canvas it is on. |
| `entities/help_card.walu` | The help page: the job, the four schools, the two phases, hearts, and every control. |
| `entities/ledger.walu` | The breach ledger, one row per played hand. |
| `entities/verdict.walu` | The verdict of a fought vault, read as a moment in the run. |
| `entities/school_tile.walu` | One school of magic as a swatch, running the card's own field. |
| `entities/backdrop.walu` | The vault behind everything. |

Each rendering module requires the `src/shaders/*.frag` files it uses. Shared
burn binding lives with `burn_particles.walu`; no shader handle travels through
the retained UI surface and renderers have no shader refresh or disposal
lifecycle. `shader_program.walu` registers declarations for prewarming and
diagnostics, while the browser engine owns their lifetime. Vite turns each
require into a stateful JavaScript module associated with the engine canvas.
Production bundles the same source contract; in development, a fragment edit
replaces only its host-owned WebGLProgram without rebuilding the Wasm game.
Tests pin every fragment to its rendering owner.
Invalid live edits keep the previous program allocated while reporting the
current shader diagnostic (fatal overlay for the defeat shroud, console warning
for optional effects), and a later valid edit clears that diagnostic.
Shader files are intentionally not runtime assets in `waluau.assets.json`.

The sealed-card artwork is the committed high-DPI
[`assets/card-back.png`](assets/card-back.png), authored in the card's 92×128
design space at 8× density (736×1024) with authentic linen card stock texture
and gold foil embossing so scaled cards remain crisp on high-DPI canvases. Until
its asynchronous image load and GPU copy complete—or if either
reports a structured failure—the
renderer shows only a neutral sealed silhouette; it does not maintain a second
procedural copy of the artwork. Text uses the packaged Cinzel Bold font
(a static wght=700 instance of the Cinzel variable font, whose engraved
Trajan-style capitals match the tarot card artwork) after its FontFace
resource has been copied to a GPU glyph atlas, with the built-in bitmap font
as the not-ready/failure fallback. The manifest-generated bundle owns decoded
image, font, and sound sources together. Image and font leases close after GPU
promotion, the sound lease remains live for playback, and bundle disposal is
idempotent across all three; the presentation state explicitly releases the
promoted GPU resources.

Card turns use the packaged [`assets/card-flip.wav`](assets/card-flip.wav),
decoded through the engine's sound-effect service. Playback is triggered
shortly before each animated card crosses edge-on, compensating for browser and
device output latency. Because the effect is part of the intended
presentation, an undeclared, missing, undecodable, or
unplayable sound stops the fixture on a diagnostic canvas showing the asset
path, stable error code, and host message.
The opening deal waits at its first frame until a key gesture unlocks browser
audio, so no pre-gesture effect can be queued and released late.

Under the game runs [`assets/ante-theme.m4a`](assets/ante-theme.m4a), a 2:09
loop in D minor written for the heist. It is streamed rather than decoded, so
two minutes of audio never sit in memory as PCM, and it is declared in the
manifest without a name so that it stays out of the typed bundle and is loaded
directly as a stream. Playback needs both an unlock gesture and the arriving
stream, and whichever lands second starts the loop. Unlike the flip cue, a
theme that fails to load is a warning rather than a fixture stop: the game
plays silently instead of refusing to run.

The theme starts on the menu, not at the duel. Browser policy gives no sound
before a gesture, so the first key or click anywhere in the game wakes it —
`wake_music`, which unlike the duel's `unlock_audio` stays silent if the host
refuses, leaving the begin gesture to decide the fixture's fate. Beginning a
run does not restart it. The track itself is mixed so that the loop point is
not a seam: it opens and closes within about two decibels of the same level,
which is why it begins with the band already playing rather than with the
sparser bars the composition opens on.

Cinzel is distributed under the SIL Open Font License 1.1; the bundled
license is [`assets/OFL-Cinzel.txt`](assets/OFL-Cinzel.txt).

## Storybook

```bash
pnpm --filter ante storybook
```

The **duel / Sandbox** story opens a playable, seeded duel using the real game
screen. Its controls choose the spell, level (1–5), starting gold (0–100),
standard or boss duel, seed, starting phase, and target table card. **duel /
Firebolt**, **Freeze Ray**, **Raise Card**, and **Clone** fix the spell while
keeping the other setup controls. Changing any setup control rebuilds the
scenario; ordinary frames preserve your play.

The **shop / Sandbox** story opens the production shop screen over its seeded
city. It controls gold, hearts, duel, seed, up to four known spells and their
levels, and both stock slots. Each slot can be any spell scroll or the healing
potion; scroll levels are derived by the live shop rule from the configured
loadout. Buying and leaving use the same keyboard, pointer, and accessible-text
paths as the game, while **R** restores the authored visit.

Click the canvas to use the game's keys: **1** arms the spell, arrows choose a
table card, **Enter** casts, and **Escape** cancels. Mouse card and spell controls
work too. **R** replays the current setup with the same deal and gold. The canvas
Restart/Menu controls and the text panel's **Replay scenario** and **Return to
scenario start** buttons do the same. Clearing a duel continues through the real vendor and next duel; R returns
to the configured starting scenario at any point. The browser's **Text controls**
panel exposes the same player-visible state and actions as the live game.

**Board** starts after the opening deal, **Targeting** arms the spell, and
**Casting** launches it immediately. Targets are numbered from 1; a target past
the end of the table uses its last card. Casting still follows the game's rules:
less than five gold leaves the spell unarmed. Effects animate normally. Raise
Card and Clone currently show their production visual effects without changing
the cards. These scenarios deal a valid seeded deck; exact-card arrangements and
arbitrary mid-round states are outside this sandbox's setup controls.

The **city_generator / Medieval layout** story is an isolated procedural layout
experiment. Its seed, river toggle, bridge budget (0–2), relief, settlement size,
and housing density controls regenerate the city. Junction and building-access
overlays expose the routing data; select start/end node IDs to draw a shortest
road route. Nodes 1 and 2 are the two market squares. A separately reserved
churchyard has its own road access node. With a river and no bridges, the markets
deliberately have no connecting route. The live gameplay map uses the same
generator with its own seed and fixed settings.

`src/city_generator.walu` generates a meandering river and compatible low valley,
then joins settlement points using distance, slope, road clearance, and explicit
crossing constraints. It adds local connections when they shorten a substantial
detour. Bridges are chosen before street growth. Frontage buildings use skewed
quadrilaterals and concave extensions, with conservative clearance bounds and an
access point on a particular road edge. Market squares and the churchyard reserve
space before houses are placed; their centres, clearance radii, kinds, names, and
access nodes are exposed in `landmarks`. All road indices are 1-based; each edge
contains its endpoints, width, length, and bridge/passage flags. Consecutive edges form the
bends of a route.

Settlement size ranges from 30 to 900 target road nodes. Above 90, the world
area grows in proportion to that target while street and house dimensions stay
constant. The 900 maximum therefore covers five times the area of 180. The story
fits the world into its viewport and keeps landmark labels readable. Clearance
constraints can stop growth before the requested node count. `City.width` and
`City.height` describe the generated world bounds.

The old town concentrates attached housing around the market centres and major
streets. Groups share exact party-wall boundaries, with narrow openings leading
to reserved rear courtyards. Passage entrances split the frontage street at an
explicit junction; each three-unit-wide passage is a routable edge to a courtyard
node. These nodes fit within the settlement's overall node budget. Ordinary
houses stay clear of the entire compound, including its passage and courtyard,
while the outskirts retain detached, irregular footprints.

`Building.group` identifies attached compounds (zero means detached), and
`City.courtyards` exposes each courtyard's polygon, compound ID, and access node.
Houses in a compound are occupied together, preserving continuous rows as density
changes. Tests permit shared polygon boundaries but reject overlapping interiors.

Housing density is a 0–100 occupancy percentage over a deterministic set of safe
frontage sites. Zero removes all ordinary houses; 100 occupies every accepted
site. Lower-density layouts are subsets of higher-density layouts for the same
seed and other generation options. Streets and public places stay fixed.

This experiment uses two market anchors, broad knolls, a constant-width river,
and frontage compounds rather than subdividing entire blocks into parcel polygons.
Relief is shown in tenths (10 means 1.0); it changes road connection costs and excludes steep building sites. Generation is DOM-free, allowing its
determinism, geometry, and routing to be tested in the browser without a canvas.

The deployed game carries its storybook with it, at `/storybook`:
`pnpm --filter ante build-storybook` builds it into `dist/storybook`, and the
Vercel build runs it after the game's own `vite build` so one deployment serves
both.

Stories are the one kind of Waluau source nothing else reaches: `project.js`
globs them out of the production module set, neither Ante suite imports them,
and `pnpm build` is `vite build`, which never sees them. The Vercel check on
every pull request runs the full `buildCommand` above, so a broken story cannot
reach main — but it is a deploy log, and it only speaks after a push.

`./check` therefore compiles each story on its own through
[`tools/check-stories.mjs`](../../tools/check-stories.mjs), which catches a
story left behind by a change to a shared type, before a push and with the
compiler's own file and line. The real `build-storybook` is deliberately not
repeated in CI; Vercel already runs it.

Every Ante story supplies a retained `ui.Node` to
[`src/ui/story.walu`](src/ui/story.walu). The story module loads the
same presentation surface as the game and makes the Storybook canvas a centred
flex stage. It constructs the subject and stage once; controls call presentation
methods before each draw, and the node's intrinsic measurement and flex factors
decide how it uses the available canvas.

The relic's states — face up, sealed, selected, focused, watched, mid-turn, one
per color, and in the fan — therefore render the real card, card-row, and
hand-fan entities from [`src/card.stories.walu`](src/card.stories.walu) and
[`src/hand.stories.walu`](src/hand.stories.walu), with the same packaged card
back, font, and color shaders as the board. Looking at one is looking at the
game's presentation, not a mock of it. `@waluau/storybook` is the framework;
see its README for the host-side story declaration contract.

## Building

```bash
cargo run -p waluau-cli -- fixtures/poker-tricks/main.walu \
  -o dist/ante-magic.wasm --emit-js \
  --manifest fixtures/poker-tricks/waluau.assets.json
```

The distributable build copies all declared assets under `dist/assets/` with
content fingerprints. Generated sibling JavaScript maps the logical Waluau
paths (`assets/card-back.png`, `assets/Cinzel-Bold.ttf`,
`assets/card-flip.wav`, and `assets/ante-theme.m4a`) to those emitted URLs and
carries their typed asset kinds into the browser host.

## Text controls and accessible play

The **Text controls** button opens a browser panel for playing with native
buttons, grouped card selections and readable game information. The button
itself is clipped until focus reaches it, so it never covers the canvas for a
player who does not use it: Tab from the canvas reveals it. Tab then moves
through the panel's controls; Enter or Space activates one. Selected cards are
pressed buttons. Help, the ledger and the verdict have dialog semantics and
restore focus when dismissed. Canvas drawing and its pointer controls remain
available when the panel is closed.

The panel covers the main menu, starting spell vendor, duel, spells, reveal,
verdict, ledger, restart and shops between duels. It reads the same game state
and calls the same domain actions as canvas controls. Unavailable controls are
disabled, and activating a stale control rechecks the current phase. Continue
becomes available when the result is ready to dismiss; Finish reveal can
complete its animation immediately.

Only player-visible cards are described. Opponent cards stay concealed until
their played pair is revealed; the ledger never exposes the remainder of their
hand. Moving cards are described as moving until the board settles. Health,
gold, phase instructions and hand results use a status region whose text changes
at meaningful transitions.

The full-game browser test uses roles, names, pressed state and enabled controls.
Focused graphics and touch tests still cover canvas rendering and pointer input.
DOM-free presentation tests check concealed information and stale actions. This
is an initial accessible play path; manual screen-reader testing remains necessary
before claiming comprehensive accessibility support.

## Browser test ownership

Ante has three independent browser commands:

| Command | Sources | Contract |
| --- | --- | --- |
| `pnpm --filter ante test:gameplay` | `tests/` | Player-facing state, costs, outcomes, readiness, and real keyboard/pointer/touch routing. |
| `pnpm --filter ante test:renderer` | `renderer/` | Ante's imported shader ownership, compilation, HMR resource lifetime, and error/recovery rendering. |
| `pnpm --filter ante test:visual` | `visual/` | Deterministic Storybook screenshots of screens, entities, effects, and layouts. See [visual coverage](visual/README.md). |

`test:e2e` remains the compatibility command for gameplay followed by renderer
integration. Visual comparisons run separately in their pinned browser image.
CI runs each suite independently; `ante-browser` is the gameplay job and
`ante-renderer` owns shader integration. Set `PLAYWRIGHT_SKIP_BUILD=1` when a
matching production build already exists (or a Storybook build for visuals).

Gameplay observes production accessible controls and the passive `Game feedback`
region. Use `waitForBoardReady` for native controls or `waitForCanvasBoard` for
canvas input without opening Text controls. Neither infers readiness from
identical frames. Canvas CSS/backing-buffer dimensions and audio/network probes
remain gameplay host contracts; they do not inspect appearance.

`check:gameplay` scans all JavaScript specs and helpers under `tests/` for raw
pixel reads, screenshot assertions, obsolete visual readiness helpers and fixed
timing waits. Test timeout budgets remain allowed. `test:gameplay` runs that check and its mutation tests before
Playwright. It is a focused regression guard, not a JavaScript security analyzer.
Rendering probes and screenshots belong in their explicit sibling suites.
Low-level WebGL2/compiler guarantees remain in browser conformance; the renderer
suite here retains the app-specific shader import and HMR integration checks.
