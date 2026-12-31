# Character progression

The generator targets unmodded Patch 8 custom characters through level 12. See [Races](https://bg3.wiki/wiki/Races) for the 11 playable races and 31 final ancestry labels including races without subraces. The [Classes](https://bg3.wiki/wiki/Classes) catalog gives 12 classes and 58 subclass entries. The generator rolls 57 of those entries because [Oathbreaker](https://bg3.wiki/wiki/Oathbreaker) requires breaking an oath during play. Barbarian and Sorcerer both have a Wild Magic subclass, so filtering requires the class name too.

## How to follow the sheet

Each class has its own level counter. A Fighter 2 / Rogue 3 has a Rogue subclass, no Fighter subclass, and no feat. Multiclassing requires a difficulty that permits it. The [feats table](https://bg3.wiki/wiki/Feats) grants feats at class levels 4, 8 and 12, plus Fighter 6 and Rogue 10. The generator avoids duplicate feats and fighting styles on the same character.

The following class links point to the progression tables used for subclass timing and automatic milestones. Additional links document selectable features. The spell engine handles [learned spells and cantrips](spells.md).

| Class | Subclass level | Other rolled choices |
| --- | ---: | --- |
| [Barbarian](https://bg3.wiki/wiki/Barbarian) | 3 | [Wildheart](https://bg3.wiki/wiki/Wildheart) chooses a heart at 3 and animal aspects at 6 and 10. |
| [Bard](https://bg3.wiki/wiki/Bard) | 3 | [Instrument](https://bg3.wiki/wiki/Musical_Instruments) at 1 and [College of Swords](https://bg3.wiki/wiki/College_of_Swords) fighting style at 3. |
| [Cleric](https://bg3.wiki/wiki/Cleric) | 1 | Deity at 1. Lolth-Sworn Drow follow Lolth. Other clerics draw from a subset of their domain's associated deities. |
| [Druid](https://bg3.wiki/wiki/Druid) | 2 | [Circle of the Land](https://bg3.wiki/wiki/Circle_of_the_Land) chooses terrain independently at 3, 5, 7 and 9. Repeated terrain is allowed. |
| [Fighter](https://bg3.wiki/wiki/Fighter) | 3 | Fighting style at 1 and another at [Champion](https://bg3.wiki/wiki/Champion) 10. At 3, 7 and 10, [Battle Masters](https://bg3.wiki/wiki/Battle_Master) get 3/2/2 manoeuvres and [Arcane Archers](https://bg3.wiki/wiki/Arcane_Archer) get 3/1/1 shots. |
| [Monk](https://bg3.wiki/wiki/Monk) | 3 | [Four Elements](https://bg3.wiki/wiki/Way_of_the_Four_Elements) draws three disciplines at 3, then one at 6, 9 and 11. |
| [Paladin](https://bg3.wiki/wiki/Paladin) | 1 | Fighting style at 2. |
| [Ranger](https://bg3.wiki/wiki/Ranger) | 3 | Favoured Enemy and Natural Explorer at 1, 6 and 10. Fighting style at 2. [Hunter](https://bg3.wiki/wiki/Hunter) chooses prey at 3 and tactics at 7. [Swarmkeeper](https://bg3.wiki/wiki/Swarmkeeper) chooses a swarm at 3. |
| [Rogue](https://bg3.wiki/wiki/Rogue) | 3 | Additional feat at 10. |
| [Sorcerer](https://bg3.wiki/wiki/Sorcerer) | 1 | [Draconic ancestry](https://bg3.wiki/wiki/Draconic_Bloodline) at 1 when applicable. Two Metamagic picks at 2 and one each at 3 and 10. |
| [Warlock](https://bg3.wiki/wiki/Warlock) | 1 | Two invocations at 2, a pact at 3 and another invocation at 5, 7, 9 and 12. Eldritch Blast supports blast invocations. |
| [Wizard](https://bg3.wiki/wiki/Wizard) | 2 | Learn spells from the class list. Additional scroll transcription remains optional. |

## Limits and verification

- The 11-feat pool avoids additional ability, skill, spell and equipment proficiency choices. Ability Improvement and feats with attribute prerequisites are outside this pool. Class and style influence the recommendations. For instance, Archery enables Sharpshooter in that class's pool.
- Some selections deliberately prefer newly unlocked tiers. Four Elements uses the level 6 options for both 6 and 9. The ability to replace previous spells, hearts or swarms stays with the player.
- Rangers avoid repeating innate fire, cold or poison resistance as a Natural Explorer choice. See [Races](https://bg3.wiki/wiki/Races) and [Dwarven Resilience](https://bg3.wiki/wiki/Dwarf). Forest Gnome Warlocks already have Speak with Animals, so their invocation pool skips Beast Speech.
- Choose skill proficiencies, expertise, prepared spells and cosmetics in game. The sheet gives selected automatic milestones when space allows. These do not enumerate everything gained at each level. Receiving [Extra Attack](https://bg3.wiki/wiki/Extra_Attack) from two martial classes does not grant two additional attacks.
- [Rule inputs](../src/ruleSources.js) group names by their source pages. [Catalog and selection logic](../src/rules.js) and [automatic milestones](../src/features.js) are local data, so rolling needs no connection. Run `node --test tests/rules.test.js` for class-level boundaries, pick counts, duplicate protection and race restrictions. The [sheet checker](../scripts/rule-check.js) compares the generated choices with a separately encoded schedule and shared option pools. The live audit checks the wiki separately. Neither verifies equipment synergy, campaign decisions or in-game execution.

Cleric domain associations come from [Death](https://bg3.wiki/wiki/Death_Domain), [Knowledge](https://bg3.wiki/wiki/Knowledge_Domain), [Life](https://bg3.wiki/wiki/Life_Domain), [Light](https://bg3.wiki/wiki/Light_Domain), [Nature](https://bg3.wiki/wiki/Nature_Domain), [Tempest](https://bg3.wiki/wiki/Tempest_Domain), [Trickery](https://bg3.wiki/wiki/Trickery_Domain) and [War](https://bg3.wiki/wiki/War_Domain). These associations are flavor preferences. The cleric class page documents the racial restrictions.
