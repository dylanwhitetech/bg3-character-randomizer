# Spell choices

The sheet shows new player selections at each **class** level. For example, Wizard 5 / Bard 1 rolls four first-level Bard spells and two Bard cantrips at character level 6. Higher shared spell slots do not unlock higher Bard choices. See [BG3.wiki on spellcasting](https://bg3.wiki/wiki/Spells) and [multiclassing](https://bg3.wiki/wiki/Classes#Multiclassing).

## Reading the sheet

- **Cantrip** and **Cantrips** cover class cantrips and extra choices for the [Circle of the Land](https://bg3.wiki/wiki/Circle_of_the_Land) and [Arcane Archer](https://bg3.wiki/wiki/Arcane_Archer). **Domain** covers a [Nature Domain](https://bg3.wiki/wiki/Nature_Domain) or [Death Domain](https://bg3.wiki/wiki/Death_Domain) cantrip.
- **Learn** adds a known spell or a Wizard spellbook entry. Eldritch Knight and Arcane Trickster draw from their restricted schools. **Any school** spends their separate flexible Wizard pick at class levels 3 and 8.
- **Secret** gives two [Magical Secrets](https://bg3.wiki/wiki/Magical_Secrets) at Bard 10 and also at Lore Bard 6. The generator deliberately uses the highest unlocked tier for these picks.
- **Arcanum** is the [Warlock](https://bg3.wiki/wiki/Warlock#Level_11) level 11 choice of a sixth-level spell, separate from the regular spell learned at that level.

Wizard scroll scribing is optional. Clerics, Druids and Paladins do not need to roll leveled spells for preparation. The generator skips automatic spells in the list of decisions. Draconic ancestry, for example, determines a [free spell](https://bg3.wiki/wiki/Draconic_Bloodline), so there is no separate choice to make.

## Spell sources

The Nature Domain page refers to the druid list in general. We use only the four cantrips explicitly named in the [Cleric level 1 table](https://bg3.wiki/wiki/Cleric#Level_1), and check that table separately.

The left links provide cumulative counts and slot unlocks. The right links supply the selectable names grouped by spell tier. Parenthetical wiki disambiguators such as “(spell)” are removed from the sheet.

| Progression | Spells checked |
| --- | --- |
| [Bard](https://bg3.wiki/wiki/Bard) | [Bard spells](https://bg3.wiki/wiki/List_of_Bard_spells) |
| [Cleric](https://bg3.wiki/wiki/Cleric) | [Cleric cantrips](https://bg3.wiki/wiki/List_of_Cleric_spells) |
| [Druid](https://bg3.wiki/wiki/Druid) | [Druid cantrips](https://bg3.wiki/wiki/List_of_Druid_spells) |
| [Ranger](https://bg3.wiki/wiki/Ranger) | [Ranger spells](https://bg3.wiki/wiki/List_of_Ranger_spells) |
| [Sorcerer](https://bg3.wiki/wiki/Sorcerer) | [Sorcerer spells](https://bg3.wiki/wiki/List_of_Sorcerer_spells) |
| [Warlock](https://bg3.wiki/wiki/Warlock) | [Warlock spells](https://bg3.wiki/wiki/List_of_Warlock_spells) and the four patron expansions on the class page |
| [Wizard](https://bg3.wiki/wiki/Wizard) | [Wizard spells](https://bg3.wiki/wiki/List_of_Wizard_spells) |
| [Arcane Trickster](https://bg3.wiki/wiki/Arcane_Trickster) | [Enchantment and Illusion](https://bg3.wiki/wiki/List_of_Arcane_Trickster_spells), plus Wizard choices |
| [Eldritch Knight](https://bg3.wiki/wiki/Eldritch_Knight) | [Abjuration and Evocation](https://bg3.wiki/wiki/List_of_Eldritch_Knight_spells), plus Wizard choices |

The [spell catalog](../src/spell-data.js) supplies these lists to the [spell picker](../src/spells.js). See [how verification works](architecture.md#how-verification-works) for the audit and validation process.

## Deliberate limits

Starting picks favor recognizable abilities, including Eldritch Blast for Warlocks and Hunter's Mark for Rangers. The sheet usually takes the newest available spell tier. Warlocks can fall back to lower tiers once their fifth-level pool runs out. The [two bugged Hexblade options](https://bg3.wiki/wiki/The_Hexblade#Bugs) at fourth spell level are excluded.

The roller avoids repeats within a class and tries to keep spells distinct across classes. It reserves small pools for future classes and accounts for many free grants, including [Light](https://bg3.wiki/wiki/Light_Domain), [Stars](https://bg3.wiki/wiki/Circle_of_the_Stars), [Spores](https://bg3.wiki/wiki/Circle_of_the_Spores), [Storm](https://bg3.wiki/wiki/Storm_Sorcery), [Shadow Magic](https://bg3.wiki/wiki/Shadow_Magic), [Illusion](https://bg3.wiki/wiki/Illusion_School), [Necromancy](https://bg3.wiki/wiki/Necromancy_School), [Gloom Stalker](https://bg3.wiki/wiki/Gloom_Stalker) and [Swarmkeeper](https://bg3.wiki/wiki/Swarmkeeper). Automatic grants, prepared spells, item effects and future class choices can still overlap.
