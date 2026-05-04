// ⚔️ MOVIMIENTOS DE ELITE REDUX
// Generado automáticamente desde el repositorio oficial ER-nextdex
// Total: 1032 movimientos
// Fecha: 2026-04-28T18:09:00.739Z

export interface Move {
  id: number;
  name: string;
  type: string;
  category: "Physical" | "Special" | "Status";
  power: number;
  accuracy: number;
  pp: number;
  priority: number;
  effectChance: number;
  description: string;
  target: string;
  flags: string[];
}

export const MOVES_DATA: Move[] = [
  {
    "id": 0,
    "name": "-",
    "type": "Normal",
    "category": "Physical",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "No description available.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 1,
    "name": "Pound",
    "type": "Normal",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Pounds the foe with forelegs or tail.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 2,
    "name": "Karate Chop",
    "type": "Fighting",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A chopping attack with a high critical-hit ratio.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 3,
    "name": "Double Slap",
    "type": "Normal",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Slaps the foe at least twice. May cause confusion.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 4,
    "name": "Comet Punch",
    "type": "Normal",
    "category": "Physical",
    "power": 15,
    "accuracy": 100,
    "pp": 10,
    "priority": 1,
    "effectChance": 0,
    "description": "Repeatedly punches the foe 2 to 5 times. +1 priority.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 5,
    "name": "Mega Punch",
    "type": "Normal",
    "category": "Physical",
    "power": 95,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "A strong punch thrown with incredible power.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 6,
    "name": "Pay Day",
    "type": "Normal",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Throws coins at the foe. Money is recovered after.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 7,
    "name": "Fire Punch",
    "type": "Fire",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "A fiery punch that may burn the foe.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 8,
    "name": "Ice Punch",
    "type": "Ice",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "An icy punch that may leave the foe with frostbite.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 9,
    "name": "Thunder Punch",
    "type": "Electric",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "An electrified punch that may paralyze the foe.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 10,
    "name": "Scratch",
    "type": "Normal",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Scratches the foe with sharp claws.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 11,
    "name": "Vise Grip",
    "type": "Bug",
    "category": "Physical",
    "power": 120,
    "accuracy": 85,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Grips the foe with large and powerful pincers.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 12,
    "name": "Guillotine",
    "type": "Bug",
    "category": "Physical",
    "power": 120,
    "accuracy": 80,
    "pp": 5,
    "priority": 0,
    "effectChance": 20,
    "description": "A powerful pincer attack High critical ratio.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 13,
    "name": "Razor Wind",
    "type": "Flying",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Wind slices through Rock for super effective damage.",
    "target": "BOTH",
    "flags": [
      "High Crit Rate",
      "Air/Wing Based"
    ]
  },
  {
    "id": 14,
    "name": "Swords Dance",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "A fighting dance that sharply raises Attack.",
    "target": "USER",
    "flags": [
      "Dance Move"
    ]
  },
  {
    "id": 15,
    "name": "Cut",
    "type": "Steel",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 10,
    "description": "Cuts the foe. Always crits.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Always Crits",
      "Field Based"
    ]
  },
  {
    "id": 16,
    "name": "Gust",
    "type": "Flying",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 0,
    "description": "A sudden gust of wind. Has +1 priority.",
    "target": "SELECTED",
    "flags": [
      "Air/Wing Based"
    ]
  },
  {
    "id": 17,
    "name": "Wing Attack",
    "type": "Flying",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Strikes the foe with wings spread wide.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Air/Wing Based"
    ]
  },
  {
    "id": 18,
    "name": "Whirlwind",
    "type": "Flying",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "priority": -6,
    "effectChance": 0,
    "description": "Blows away the foe with wind and ends the battle.",
    "target": "SELECTED",
    "flags": [
      "Air/Wing Based"
    ]
  },
  {
    "id": 19,
    "name": "Fly",
    "type": "Flying",
    "category": "Physical",
    "power": 110,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Flies up on the first turn, then strikes the next turn.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Field Based"
    ]
  },
  {
    "id": 20,
    "name": "Bind",
    "type": "Normal",
    "category": "Special",
    "power": 50,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Binds and squeezes the foe for 2 to 5 turns.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 21,
    "name": "Slam",
    "type": "Normal",
    "category": "Physical",
    "power": 95,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Slams the foe with a long tail, vine, etc.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 22,
    "name": "Vine Whip",
    "type": "Grass",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Strikes with slender vines. Has 30% flinch chance.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 23,
    "name": "Stomp",
    "type": "Normal",
    "category": "Physical",
    "power": 65,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 30,
    "description": "Stomps the foe and terrain flat. May cause flinching.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Kick Based"
    ]
  },
  {
    "id": 24,
    "name": "Double Kick",
    "type": "Fighting",
    "category": "Physical",
    "power": 45,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "A double-kicking attack that strikes the foe twice.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Kick Based"
    ]
  },
  {
    "id": 25,
    "name": "Mega Kick",
    "type": "Normal",
    "category": "Physical",
    "power": 95,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "An extremely powerful kick with intense force.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Kick Based"
    ]
  },
  {
    "id": 26,
    "name": "Jump Kick",
    "type": "Fighting",
    "category": "Physical",
    "power": 100,
    "accuracy": 95,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A strong jumping kick. May miss and hurt the kicker.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil",
      "Kick Based"
    ]
  },
  {
    "id": 27,
    "name": "Rolling Kick",
    "type": "Fighting",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 0,
    "description": "A fast kick delivered from a rapid spin.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Kick Based"
    ]
  },
  {
    "id": 28,
    "name": "Sand Attack",
    "type": "Ground",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Reduces the foe's accuracy by hurling sand in its face.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 29,
    "name": "Headbutt",
    "type": "Normal",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "A ramming attack that may cause flinching.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Field Based"
    ]
  },
  {
    "id": 30,
    "name": "Horn Attack",
    "type": "Normal",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "Jabs the foe with sharp horns. High crit chance.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate",
      "Horn Based"
    ]
  },
  {
    "id": 31,
    "name": "Fury Attack",
    "type": "Normal",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Jabs the foe 2 to 5 times with sharp horns, etc.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate",
      "Horn Based"
    ]
  },
  {
    "id": 32,
    "name": "Horn Drill",
    "type": "Normal",
    "category": "Physical",
    "power": 95,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 20,
    "description": "Ignores abilities and stat changes. High crit.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate",
      "Horn Based",
      "Drill Based"
    ]
  },
  {
    "id": 33,
    "name": "Tackle",
    "type": "Normal",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Charges the foe with a full-body tackle.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 34,
    "name": "Body Slam",
    "type": "Normal",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "A full-body slam that may cause paralysis.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 35,
    "name": "Wrap",
    "type": "Normal",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Wraps and squeezes the foe 2 to 5 times with vines, etc.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 36,
    "name": "Take Down",
    "type": "Fighting",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 20,
    "description": "Slams into the foe, knocking them back and lowering speed.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 37,
    "name": "Thrash",
    "type": "Normal",
    "category": "Physical",
    "power": 130,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "A rampage of 2 to 3 turns that confuses the user.",
    "target": "RANDOM",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 38,
    "name": "Double-Edge",
    "type": "Normal",
    "category": "Physical",
    "power": 130,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A life-risking tackle that also hurts the user.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil"
    ]
  },
  {
    "id": 39,
    "name": "Tail Whip",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Wags the tail to lower the foe's Defense.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 40,
    "name": "Poison Sting",
    "type": "Poison",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 10,
    "description": "Has 10% poison chance and +1 priority.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 41,
    "name": "Twineedle",
    "type": "Bug",
    "category": "Physical",
    "power": 45,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 50,
    "description": "Stingers on the forelegs jab the foe twice.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 42,
    "name": "Pin Missile",
    "type": "Bug",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Sharp pins are fired to strike 2 to 5 times.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 43,
    "name": "Leer",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Frightens the foe with a leer to lower Defense.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 44,
    "name": "Bite",
    "type": "Dark",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 30,
    "description": "Bites with vicious fangs. May cause flinching.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 45,
    "name": "Growl",
    "type": "Normal",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Growls cutely to reduce the foe's Attack.",
    "target": "BOTH",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 46,
    "name": "Roar",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": -6,
    "effectChance": 0,
    "description": "Makes the foe flee to end the battle.",
    "target": "SELECTED",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 47,
    "name": "Sing",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 60,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "A soothing song lulls the foe into a deep slumber.",
    "target": "SELECTED",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 48,
    "name": "Supersonic",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 85,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Emits bizarre sound waves that may confuse foes.",
    "target": "BOTH",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 49,
    "name": "Sonic Boom",
    "type": "Normal",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Launches shock waves that are super effective vs rock.",
    "target": "SELECTED",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 50,
    "name": "Disable",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Psychically disables one of the foe's moves.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 51,
    "name": "Acid",
    "type": "Poison",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 30,
    "description": "Super effective vs Steel. May lower Defense.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 52,
    "name": "Ember",
    "type": "Fire",
    "category": "Special",
    "power": 20,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "A weak fire attack that burns the target.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 53,
    "name": "Flamethrower",
    "type": "Fire",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "A powerful fire attack that may inflict a burn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 54,
    "name": "Mist",
    "type": "Ice",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Creates a mist that stops reduction of abilities.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 55,
    "name": "Water Gun",
    "type": "Water",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 10,
    "description": "Squirts water to attack the foe.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 56,
    "name": "Hydro Pump",
    "type": "Water",
    "category": "Special",
    "power": 110,
    "accuracy": 85,
    "pp": 5,
    "priority": 0,
    "effectChance": 30,
    "description": "Blasts water at high power to strike the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 57,
    "name": "Surf",
    "type": "Water",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "Creates a huge wave, then crashes it down on the foe.",
    "target": "FOES_AND_ALLY",
    "flags": [
      "Field Based"
    ]
  },
  {
    "id": 58,
    "name": "Ice Beam",
    "type": "Ice",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Blasts the foe with an icy beam. May cause frostbite.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 59,
    "name": "Blizzard",
    "type": "Ice",
    "category": "Special",
    "power": 110,
    "accuracy": 85,
    "pp": 5,
    "priority": 0,
    "effectChance": 30,
    "description": "Hits the foe with an icy storm. May cause frostbite.",
    "target": "BOTH",
    "flags": [
      "Weather Based",
      "Air/Wing Based"
    ]
  },
  {
    "id": 60,
    "name": "Psybeam",
    "type": "Psychic",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Fires a peculiar ray that lowers Special Attack.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 61,
    "name": "Bubble Beam",
    "type": "Water",
    "category": "Special",
    "power": 25,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Forcefully sprays bubbles that hit repeatedly.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 62,
    "name": "Aurora Beam",
    "type": "Ice",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "A rainbow-colored beam which lowers the foe's Attack 100%.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 63,
    "name": "Hyper Beam",
    "type": "Normal",
    "category": "Special",
    "power": 150,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Powerful, but leaves the user immobile the next turn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 64,
    "name": "Peck",
    "type": "Flying",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Attacks the foe with a jabbing beak, etc.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Horn Based"
    ]
  },
  {
    "id": 65,
    "name": "Drill Peck",
    "type": "Flying",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 10,
    "description": "A corkscrewing attack with a high critical-hit ratio.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate",
      "Horn Based",
      "Drill Based"
    ]
  },
  {
    "id": 66,
    "name": "Submission",
    "type": "Fighting",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A reckless body slam that also hurts the user.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil"
    ]
  },
  {
    "id": 67,
    "name": "Low Kick",
    "type": "Fighting",
    "category": "Physical",
    "power": 1,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "A kick that inflicts more damage on heavier foes.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Kick Based"
    ]
  },
  {
    "id": 68,
    "name": "Counter",
    "type": "Fighting",
    "category": "Physical",
    "power": 1,
    "accuracy": 100,
    "pp": 20,
    "priority": -5,
    "effectChance": 0,
    "description": "Retaliates any physical hit with double the power.",
    "target": "DEPENDS",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 69,
    "name": "Seismic Toss",
    "type": "Fighting",
    "category": "Physical",
    "power": 1,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Carries the foe into the sky then deals damage based on level.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Throw Based"
    ]
  },
  {
    "id": 70,
    "name": "Strength",
    "type": "Rock",
    "category": "Physical",
    "power": 110,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "A powerful slam attack. Lowers the user's defenses.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Field Based"
    ]
  },
  {
    "id": 71,
    "name": "Absorb",
    "type": "Grass",
    "category": "Special",
    "power": 50,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Covers the foe with plants that remove stat changes",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 72,
    "name": "Mega Drain",
    "type": "Grass",
    "category": "Special",
    "power": 50,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "An attack that absorbs 75% of the damage inflicted.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 73,
    "name": "Leech Seed",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Plants a seed on the foe to steal HP on every turn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 74,
    "name": "Growth",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Forces the body to grow. Ups Attack and SpAtk",
    "target": "USER",
    "flags": []
  },
  {
    "id": 75,
    "name": "Razor Leaf",
    "type": "Grass",
    "category": "Physical",
    "power": 55,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 10,
    "description": "Cuts both foes with sharp leaves. Always crits.",
    "target": "BOTH",
    "flags": [
      "Always Crits"
    ]
  },
  {
    "id": 76,
    "name": "Solar Beam",
    "type": "Grass",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Absorbs light in one turn, then attacks next turn.",
    "target": "SELECTED",
    "flags": [
      "Weather Based"
    ]
  },
  {
    "id": 77,
    "name": "Poison Powder",
    "type": "Poison",
    "category": "Status",
    "power": 0,
    "accuracy": 75,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Scatters a toxic powder that may poison the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 78,
    "name": "Stun Spore",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Scatters a powder that may paralyze the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 79,
    "name": "Sleep Powder",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 75,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Scatters a powder that may cause the foe to sleep.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 80,
    "name": "Petal Dance",
    "type": "Grass",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "A rampage of 2 to 3 turns that confuses the user.",
    "target": "RANDOM",
    "flags": [
      "Makes Contact",
      "Dance Move"
    ]
  },
  {
    "id": 81,
    "name": "String Shot",
    "type": "Bug",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Binds the foes with string to harshly reduce Speed.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 82,
    "name": "Dragon Rage",
    "type": "Dragon",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Launches shock waves that can damage Fairy mons.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 83,
    "name": "Fire Spin",
    "type": "Fire",
    "category": "Special",
    "power": 50,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Traps the foe in a ring of fire for 2 to 5 turns.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 84,
    "name": "Thunder Shock",
    "type": "Electric",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "An electrical attack that may flinch the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 85,
    "name": "Thunderbolt",
    "type": "Electric",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "A strong electrical attack that may paralyze the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 86,
    "name": "Thunder Wave",
    "type": "Electric",
    "category": "Status",
    "power": 0,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A weak jolt of electricity that paralyzes the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 87,
    "name": "Thunder",
    "type": "Electric",
    "category": "Special",
    "power": 110,
    "accuracy": 85,
    "pp": 5,
    "priority": 0,
    "effectChance": 30,
    "description": "A lightning attack that may cause paralysis.",
    "target": "SELECTED",
    "flags": [
      "Weather Based"
    ]
  },
  {
    "id": 88,
    "name": "Rock Throw",
    "type": "Rock",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Throws small rocks to strike the foe.",
    "target": "SELECTED",
    "flags": [
      "Throw Based"
    ]
  },
  {
    "id": 89,
    "name": "Earthquake",
    "type": "Ground",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A powerful quake, but has no effect on flying foes.",
    "target": "FOES_AND_ALLY",
    "flags": []
  },
  {
    "id": 90,
    "name": "Fissure",
    "type": "Ground",
    "category": "Physical",
    "power": 120,
    "accuracy": 85,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Very powerful attack. Hits both foes.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 91,
    "name": "Dig",
    "type": "Ground",
    "category": "Physical",
    "power": 110,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Digs underground the first turn and strikes next turn.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Field Based"
    ]
  },
  {
    "id": 92,
    "name": "Toxic",
    "type": "Poison",
    "category": "Status",
    "power": 0,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Poisons the foe with an intensifying toxin.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 93,
    "name": "Confusion",
    "type": "Psychic",
    "category": "Special",
    "power": 50,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "A psychic attack that causes confusion.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 94,
    "name": "Psychic",
    "type": "Psychic",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "A powerful psychic attack that may lower Sp. Def.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 95,
    "name": "Hypnosis",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 60,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "A hypnotizing move that may induce sleep.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 96,
    "name": "Meditate",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Meditates peacefully to raise Attack and SpDef.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 97,
    "name": "Agility",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Relaxes the body to sharply boost Speed.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 98,
    "name": "Quick Attack",
    "type": "Normal",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 20,
    "priority": 2,
    "effectChance": 0,
    "description": "An extremely fast attack that always strikes first.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 99,
    "name": "Rage",
    "type": "Fighting",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "A rampage of 2 to 3 turns that confuses the user.",
    "target": "RANDOM",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 100,
    "name": "Teleport",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": -6,
    "effectChance": 0,
    "description": "A psychic move for fleeing from battle instantly.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 101,
    "name": "Night Shade",
    "type": "Ghost",
    "category": "Special",
    "power": 1,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Inflicts damage identical to the user's level.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 102,
    "name": "Mimic",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Copies a move used by the foe during one battle.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 103,
    "name": "Screech",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 85,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Emits a screech to sharply reduce the foe's Defense.",
    "target": "SELECTED",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 104,
    "name": "Double Team",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Creates illusory copies to raise evasiveness.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 105,
    "name": "Recover",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Recovers up to half the user's maximum HP.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 106,
    "name": "Harden",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Stiffens the body's muscles to raise Defense.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 107,
    "name": "Minimize",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 1,
    "priority": 0,
    "effectChance": 0,
    "description": "Minimizes the user's size to raise evasiveness.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 108,
    "name": "Smokescreen",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Obscures the user's party in smoke for 5 turns.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 109,
    "name": "Confuse Ray",
    "type": "Ghost",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "A sinister ray that confuses the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 110,
    "name": "Withdraw",
    "type": "Water",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 1,
    "effectChance": 0,
    "description": "Withdraws the body into its hard shell to raise Defense.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 111,
    "name": "Defense Curl",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Curls up to conceal weak spots and raise Defense.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 112,
    "name": "Barrier",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Forms the Psychic Terrain into a powerful barrier.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 113,
    "name": "Light Screen",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Creates a wall of light that lowers Sp. Atk damage.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 114,
    "name": "Haze",
    "type": "Ice",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Creates a black haze that eliminates all stat changes.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 115,
    "name": "Reflect",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Creates a wall of light that weakens physical attacks.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 116,
    "name": "Focus Energy",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Focuses power to raise the critical-hit ratio.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 117,
    "name": "Bide",
    "type": "Normal",
    "category": "Physical",
    "power": 1,
    "accuracy": 100,
    "pp": 10,
    "priority": 1,
    "effectChance": 0,
    "description": "Endures attack for 2 turns to retaliate double.",
    "target": "USER",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 118,
    "name": "Metronome",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "An unknown power uses any Pokémon move at random.",
    "target": "DEPENDS",
    "flags": []
  },
  {
    "id": 119,
    "name": "Mirror Move",
    "type": "Flying",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Counters the foe's attack with the same move.",
    "target": "DEPENDS",
    "flags": []
  },
  {
    "id": 120,
    "name": "Self-Destruct",
    "type": "Normal",
    "category": "Physical",
    "power": 200,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Inflicts severe damage but makes the user faint.",
    "target": "FOES_AND_ALLY",
    "flags": []
  },
  {
    "id": 121,
    "name": "Egg Bomb",
    "type": "Fire",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 30,
    "description": "An egg is forcibly hurled at the foe.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move",
      "Throw Based"
    ]
  },
  {
    "id": 122,
    "name": "Lick",
    "type": "Ghost",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 30,
    "description": "Licks with a long tongue to injure. May also flinch.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 123,
    "name": "Smog",
    "type": "Poison",
    "category": "Special",
    "power": 50,
    "accuracy": 70,
    "pp": 20,
    "priority": 0,
    "effectChance": 50,
    "description": "An exhaust-gas attack that may also poison.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 124,
    "name": "Sludge",
    "type": "Poison",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 30,
    "description": "Super effective vs Water. May poison foes.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 125,
    "name": "Bone Club",
    "type": "Ground",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Clubs the foe with a bone. May cause flinching.",
    "target": "SELECTED",
    "flags": [
      "Bone Based"
    ]
  },
  {
    "id": 126,
    "name": "Fire Blast",
    "type": "Fire",
    "category": "Special",
    "power": 110,
    "accuracy": 85,
    "pp": 5,
    "priority": 0,
    "effectChance": 30,
    "description": "Incinerates everything it strikes. May cause a burn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 127,
    "name": "Waterfall",
    "type": "Water",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "Charges the foe with speed to climb waterfalls.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Field Based"
    ]
  },
  {
    "id": 128,
    "name": "Clamp",
    "type": "Water",
    "category": "Physical",
    "power": 50,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Traps and squeezes the foe for 2 to 5 turns.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 129,
    "name": "Swift",
    "type": "Normal",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 5,
    "priority": 2,
    "effectChance": 0,
    "description": "Sprays star-shaped rays that never miss.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 130,
    "name": "Skull Bash",
    "type": "Normal",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Tucks in the head, then attacks on the next turn.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 131,
    "name": "Spike Cannon",
    "type": "Water",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Launches sharp spikes that strike 2 to 5 times.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 132,
    "name": "Constrict",
    "type": "Normal",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Constricts to inflict pain. May lower Speed.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 133,
    "name": "Amnesia",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Forgets about something and sharply raises Sp. Def.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 134,
    "name": "Kinesis",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 1,
    "effectChance": 0,
    "description": "Animates the foe's item, surprising them.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 135,
    "name": "Soft-Boiled",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Recovers up to half the user's maximum HP.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 136,
    "name": "High Jump Kick",
    "type": "Fighting",
    "category": "Physical",
    "power": 130,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A jumping knee kick. If it misses, the user is hurt.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil",
      "Kick Based"
    ]
  },
  {
    "id": 137,
    "name": "Glare",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Intimidates and frightens the foe into paralysis.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 138,
    "name": "Dream Eater",
    "type": "Psychic",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Takes one half the damage inflicted on a sleeping foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 139,
    "name": "Poison Gas",
    "type": "Poison",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "Super effective vs Flying. gas that may poison.",
    "target": "BOTH",
    "flags": [
      "Air/Wing Based"
    ]
  },
  {
    "id": 140,
    "name": "Barrage",
    "type": "Steel",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Hurls round objects at the foe 2 to 5 times.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move",
      "Throw Based"
    ]
  },
  {
    "id": 141,
    "name": "Leech Life",
    "type": "Bug",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "An attack that steals half the damage inflicted.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 142,
    "name": "Lovely Kiss",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 85,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Demands a kiss with a scary face that induces sleep.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 143,
    "name": "Sky Attack",
    "type": "Flying",
    "category": "Physical",
    "power": 140,
    "accuracy": 90,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Searches out weak spots, then strikes the next turn.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 144,
    "name": "Transform",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Alters the user's cells to become a copy of the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 145,
    "name": "Bubble",
    "type": "Water",
    "category": "Special",
    "power": 55,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "An attack using bubbles. Always lowers foe's Speed.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 146,
    "name": "Dizzy Punch",
    "type": "Normal",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "A rhythmic punch that may confuse the foe.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 147,
    "name": "Spore",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Scatters a cloud of spores that always induce sleep.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 148,
    "name": "Flash",
    "type": "Electric",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 50,
    "description": "Looses a blast of light. 50% chance to drop Atk.",
    "target": "SELECTED",
    "flags": [
      "Field Based"
    ]
  },
  {
    "id": 149,
    "name": "Psywave",
    "type": "Psychic",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 10,
    "description": "Quick wave of psychic energy. Has +1 priority.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 150,
    "name": "Splash",
    "type": "Water",
    "category": "Physical",
    "power": 1,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Does more damage if the user outweighs the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 151,
    "name": "Acid Armor",
    "type": "Poison",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Liquifies the user's body to sharply raise Defense.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 152,
    "name": "Crabhammer",
    "type": "Water",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Hammers with a pincer. Has a high critical-hit ratio.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate",
      "Hammer Based"
    ]
  },
  {
    "id": 153,
    "name": "Explosion",
    "type": "Normal",
    "category": "Physical",
    "power": 250,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Inflicts severe damage but makes the user faint.",
    "target": "FOES_AND_ALLY",
    "flags": []
  },
  {
    "id": 154,
    "name": "Fury Swipes",
    "type": "Normal",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Rakes the foe with sharp claws, etc., 2 to 5 times.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 155,
    "name": "Bonemerang",
    "type": "Ground",
    "category": "Physical",
    "power": 45,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Throws a bone. Hits airborne targets and strikes twice.",
    "target": "SELECTED",
    "flags": [
      "Bone Based",
      "Throw Based"
    ]
  },
  {
    "id": 156,
    "name": "Rest",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "The user sleeps for 2 turns, restoring HP and status.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 157,
    "name": "Rock Slide",
    "type": "Rock",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Large boulders are hurled. May cause flinching.",
    "target": "BOTH",
    "flags": [
      "Throw Based"
    ]
  },
  {
    "id": 158,
    "name": "Hyper Fang",
    "type": "Normal",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Attacks with sharp fangs. May cause flinching.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 159,
    "name": "Sharpen",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Sharpens its edges to boost Attack and Crit.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 160,
    "name": "Conversion",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Boosts SpAtk and Speed and changes type.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 161,
    "name": "Tri Attack",
    "type": "Normal",
    "category": "Status",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Fires three types of beams at the same time.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 162,
    "name": "Super Fang",
    "type": "Normal",
    "category": "Physical",
    "power": 1,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Attacks with sharp fangs and cuts half the foe's HP.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 163,
    "name": "Slash",
    "type": "Normal",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Slashes with claws, etc. Always crits.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Always Crits"
    ]
  },
  {
    "id": 164,
    "name": "Substitute",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Creates a decoy using 1/4 of the user's maximum HP.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 165,
    "name": "Struggle",
    "type": "Normal",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 1,
    "priority": 0,
    "effectChance": 0,
    "description": "Used only if all PP are gone. Also hurts the user a little.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 166,
    "name": "Sketch",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 1,
    "priority": 0,
    "effectChance": 0,
    "description": "Copies the foe's last move permanently.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 167,
    "name": "Triple Kick",
    "type": "Fighting",
    "category": "Physical",
    "power": 20,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Kicks the foe 3 times in a row with rising intensity.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Kick Based"
    ]
  },
  {
    "id": 168,
    "name": "Thief",
    "type": "Dark",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "While attacking, it may steal the foe's held item.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 169,
    "name": "Spider Web",
    "type": "Bug",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Ensnares the foe to stop it from fleeing or switching.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 170,
    "name": "Mind Reader",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 4,
    "effectChance": 0,
    "description": "Reads the opponent's mind to dodge their attack.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 171,
    "name": "Nightmare",
    "type": "Ghost",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Haunts the foe with a terrifying nightmare doing heavy damage.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 172,
    "name": "Flame Wheel",
    "type": "Fire",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Rolls into a wheel to strike with rising intensity.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 173,
    "name": "Snore",
    "type": "Normal",
    "category": "Special",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "A loud attack that can be used only while asleep.",
    "target": "SELECTED",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 174,
    "name": "Curse",
    "type": "Ghost",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A move that functions differently for GHOSTS.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 175,
    "name": "Flail",
    "type": "Normal",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Inflicts critical damage when the user's HP is low.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 176,
    "name": "Conversion 2",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Boosts SpAtk and Speed and changes type.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 177,
    "name": "Aeroblast",
    "type": "Flying",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Launches a vacuumed blast. High crit ratio.",
    "target": "SELECTED",
    "flags": [
      "High Crit Rate",
      "Air/Wing Based"
    ]
  },
  {
    "id": 178,
    "name": "Cotton Spore",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Spores cling to the foe, sharply reducing Speed.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 179,
    "name": "Reversal",
    "type": "Fighting",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Inflicts critical damage when the user's HP is low.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 180,
    "name": "Spite",
    "type": "Ghost",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Spitefully cuts the PP of the foe's last move.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 181,
    "name": "Powder Snow",
    "type": "Ice",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 30,
    "description": "Blasts the foe with a snowy gust. May cause freezing.",
    "target": "BOTH",
    "flags": [
      "Air/Wing Based"
    ]
  },
  {
    "id": 182,
    "name": "Protect",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 4,
    "effectChance": 0,
    "description": "Evades attack, but may fail if used in succession.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 183,
    "name": "Mach Punch",
    "type": "Fighting",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 0,
    "description": "A punch is thrown at wicked speed to strike first.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 184,
    "name": "Scary Face",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Frightens with a scary face to sharply reduce Speed.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 185,
    "name": "Feint Attack",
    "type": "Dark",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Draws the foe close, then strikes without fail.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 186,
    "name": "Sweet Kiss",
    "type": "Fairy",
    "category": "Status",
    "power": 0,
    "accuracy": 75,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Demands a kiss, causing confusion and infatuation.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 187,
    "name": "Belly Drum",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Maximizes Attack while sacrificing HP.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 188,
    "name": "Sludge Bomb",
    "type": "Poison",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Sludge is hurled to inflict damage. May also poison.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 189,
    "name": "Mud-Slap",
    "type": "Ground",
    "category": "Special",
    "power": 25,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Hurls mud in the foe's face dealing repeated damage.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 190,
    "name": "Octazooka",
    "type": "Water",
    "category": "Special",
    "power": 120,
    "accuracy": 50,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Fires a lump of ink to damage and cut accuracy.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 191,
    "name": "Spikes",
    "type": "Ground",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Sets spikes that hurt a foe switching in.",
    "target": "OPPONENTS_FIELD",
    "flags": []
  },
  {
    "id": 192,
    "name": "Zap Cannon",
    "type": "Electric",
    "category": "Special",
    "power": 120,
    "accuracy": 50,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Powerful and sure to cause paralysis, but inaccurate.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 193,
    "name": "Foresight",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Negates the foe's efforts to heighten evasiveness.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 194,
    "name": "Destiny Bond",
    "type": "Ghost",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "If the user faints, the foe is also made to faint.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 195,
    "name": "Perish Song",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Any Pokémon hearing this song faints in 3 turns.",
    "target": "ALL_BATTLERS",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 196,
    "name": "Icy Wind",
    "type": "Ice",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "A chilling attack that lowers the foe's Speed.",
    "target": "BOTH",
    "flags": [
      "Air/Wing Based"
    ]
  },
  {
    "id": 197,
    "name": "Detect",
    "type": "Fighting",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 4,
    "effectChance": 0,
    "description": "Evades attack, but may fail if used in succession.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 198,
    "name": "Bone Rush",
    "type": "Ground",
    "category": "Physical",
    "power": 15,
    "accuracy": 100,
    "pp": 10,
    "priority": 1,
    "effectChance": 0,
    "description": "Strikes with a bone 2 to 5 times. Always goes first.",
    "target": "SELECTED",
    "flags": [
      "Bone Based"
    ]
  },
  {
    "id": 199,
    "name": "Lock-On",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Locks on to the foe to ensure the next move hits.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 200,
    "name": "Outrage",
    "type": "Dragon",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "A rampage of 2 to 3 turns that confuses the user.",
    "target": "RANDOM",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 201,
    "name": "Sandstorm",
    "type": "Rock",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Causes a sandstorm that rages for several turns.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 202,
    "name": "Giga Drain",
    "type": "Grass",
    "category": "Special",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "An attack that steals half the damage inflicted.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 203,
    "name": "Endure",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 4,
    "effectChance": 0,
    "description": "Endures any attack for 1 turn, leaving at least 1HP.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 204,
    "name": "Charm",
    "type": "Fairy",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Charms the foe and sharply reduces its Attack.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 205,
    "name": "Rollout",
    "type": "Rock",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Rolls into a ball to strike with rising intensity.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 206,
    "name": "False Swipe",
    "type": "Normal",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 50,
    "description": "An attack that leaves the foe with at least 1 HP.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 207,
    "name": "Swagger",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 85,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Enrages the foe, but also sharply raises Attack.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 208,
    "name": "Milk Drink",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Recovers up to half the user's maximum HP.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 209,
    "name": "Spark",
    "type": "Electric",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 2,
    "effectChance": 10,
    "description": "An electrified tackle with +2 priority. May paralyze.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 210,
    "name": "Fury Cutter",
    "type": "Bug",
    "category": "Physical",
    "power": 20,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Slices the foe 3 times in a row with rising intensity.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 211,
    "name": "Steel Wing",
    "type": "Steel",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "Strikes the foe with hard wings spread wide.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Air/Wing Based"
    ]
  },
  {
    "id": 212,
    "name": "Mean Look",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Fixes the foe with a mean look that prevents escape.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 213,
    "name": "Attract",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 90,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Halves the Atk & SpAtk of the opposite gender.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 214,
    "name": "Sleep Talk",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Uses an available move randomly while asleep.",
    "target": "DEPENDS",
    "flags": []
  },
  {
    "id": 215,
    "name": "Heal Bell",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Chimes soothingly to heal all status abnormalities.",
    "target": "USER",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 216,
    "name": "Return",
    "type": "Normal",
    "category": "Physical",
    "power": 102,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "A reliable and strong Normal-type attack.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 217,
    "name": "Present",
    "type": "Mystery",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "A sly attack that damages foes and heals allies.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 218,
    "name": "Frustration",
    "type": "Dark",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Deals double damage if the last move failed.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 219,
    "name": "Safeguard",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "A mystical force prevents all status problems.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 220,
    "name": "Pain Split",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Adds the user and foe's HP, then shares them equally.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 221,
    "name": "Sacred Fire",
    "type": "Fire",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "A mystical fire attack that may inflict a burn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 222,
    "name": "Magnitude",
    "type": "Ground",
    "category": "Physical",
    "power": 1,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "A ground-shaking attack of random intensity.",
    "target": "FOES_AND_ALLY",
    "flags": []
  },
  {
    "id": 223,
    "name": "Dynamic Punch",
    "type": "Fighting",
    "category": "Physical",
    "power": 120,
    "accuracy": 50,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Powerful and sure to cause confusion, but inaccurate.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 224,
    "name": "Megahorn",
    "type": "Bug",
    "category": "Physical",
    "power": 120,
    "accuracy": 85,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "A brutal ramming attack using out-thrust horns.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Horn Based"
    ]
  },
  {
    "id": 225,
    "name": "Dragon Breath",
    "type": "Dragon",
    "category": "Special",
    "power": 20,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Strikes the foe with an incredible blast of breath.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 226,
    "name": "Baton Pass",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Switches out the user while keeping effects in play.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 227,
    "name": "Encore",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Makes the foe repeat its last move over 2 to 6 turns.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 228,
    "name": "Pursuit",
    "type": "Dark",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Inflicts bad damage if used on a foe switching out.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 229,
    "name": "Rapid Spin",
    "type": "Normal",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Clears some hazards. Ups speed by +1.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 230,
    "name": "Sweet Scent",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Allures the foe to harshly reduce evasiveness.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 231,
    "name": "Iron Tail",
    "type": "Steel",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Attacks with a rock-hard tail. May lower Defense.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 232,
    "name": "Metal Claw",
    "type": "Steel",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 20,
    "description": "A claw attack that may raise the user's Attack.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 233,
    "name": "Vital Throw",
    "type": "Fighting",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": -1,
    "effectChance": 0,
    "description": "Makes the user's move last, but it never misses.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 234,
    "name": "Morning Sun",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Restores HP. The amount varies with the weather.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 235,
    "name": "Synthesis",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Restores HP. The amount varies with the weather.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 236,
    "name": "Moonlight",
    "type": "Fairy",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Restores HP. The amount varies with the weather.",
    "target": "USER",
    "flags": [
      "Lunar Move"
    ]
  },
  {
    "id": 237,
    "name": "Hidden Power",
    "type": "Normal",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "The effectiveness varies with the user.",
    "target": "SELECTED",
    "flags": [
      "Field Based"
    ]
  },
  {
    "id": 238,
    "name": "Cross Chop",
    "type": "Fighting",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "A double-chopping attack. High critical-hit ratio.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 239,
    "name": "Twister",
    "type": "Dragon",
    "category": "Special",
    "power": 50,
    "accuracy": 90,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Whips up a vicious twister to engulf the foe.",
    "target": "BOTH",
    "flags": [
      "Air/Wing Based"
    ]
  },
  {
    "id": 240,
    "name": "Rain Dance",
    "type": "Water",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Boosts the power of Water-type moves for 5 turns.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 241,
    "name": "Sunny Day",
    "type": "Fire",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Boosts the power of Fire-type moves for 5 turns.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 242,
    "name": "Crunch",
    "type": "Dark",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "Crunches with sharp fangs. May lower Defense.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 243,
    "name": "Mirror Coat",
    "type": "Psychic",
    "category": "Special",
    "power": 1,
    "accuracy": 100,
    "pp": 20,
    "priority": -5,
    "effectChance": 0,
    "description": "Counters the foe's special attack at double the power.",
    "target": "DEPENDS",
    "flags": []
  },
  {
    "id": 244,
    "name": "Psych Up",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Copies the foe's effect(s) and gives to the user.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 245,
    "name": "Extreme Speed",
    "type": "Normal",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 5,
    "priority": 2,
    "effectChance": 0,
    "description": "An extremely fast and powerful attack.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 246,
    "name": "Ancient Power",
    "type": "Rock",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 10,
    "description": "An attack that may raise all stats.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 247,
    "name": "Shadow Ball",
    "type": "Ghost",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "Hurls a black blob that may lower the foe's Sp. Def.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 248,
    "name": "Future Sight",
    "type": "Psychic",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Heightens inner power to strike 2 turns later.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 249,
    "name": "Rock Smash",
    "type": "Fighting",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "A rock-crushing attack that lowers the foe's Defense.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 250,
    "name": "Whirlpool",
    "type": "Water",
    "category": "Special",
    "power": 50,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 30,
    "description": "Traps and hurts the foe in a whirlpool for 2 to 5 turns.",
    "target": "SELECTED",
    "flags": [
      "Field Based"
    ]
  },
  {
    "id": 251,
    "name": "Beat Up",
    "type": "Dark",
    "category": "Physical",
    "power": 1,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Summons party Pokémon to join in the attack.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 252,
    "name": "Fake Out",
    "type": "Normal",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 10,
    "priority": 3,
    "effectChance": 100,
    "description": "A 1st-turn, 1st-strike move that causes flinching.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 253,
    "name": "Uproar",
    "type": "Normal",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "A tantrum of 2 to 3 turns that confuses the user.",
    "target": "RANDOM",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 254,
    "name": "Stockpile",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Charges up power for up to 3 turns.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 255,
    "name": "Spit Up",
    "type": "Normal",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 2,
    "priority": 0,
    "effectChance": 0,
    "description": "Spits up stored stockpiles for heavy damage.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 256,
    "name": "Swallow",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 2,
    "priority": 0,
    "effectChance": 0,
    "description": "Swallows down Stockpiles to restore HP.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 257,
    "name": "Heat Wave",
    "type": "Fire",
    "category": "Special",
    "power": 95,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Exhales a hot breath on the foe. May inflict a burn.",
    "target": "BOTH",
    "flags": [
      "Air/Wing Based"
    ]
  },
  {
    "id": 258,
    "name": "Hail",
    "type": "Ice",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Summons a hailstorm that strikes every turn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 259,
    "name": "Torment",
    "type": "Dark",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Torments the foe and stops successive use of a move.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 260,
    "name": "Flatter",
    "type": "Dark",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Enrages the foe, but raises its SpAtk",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 261,
    "name": "Will-O-Wisp",
    "type": "Fire",
    "category": "Status",
    "power": 0,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Inflicts a burn on the foe with intense fire.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 262,
    "name": "Memento",
    "type": "Dark",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "The user faints and lowers the foe's abilities.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 263,
    "name": "Facade",
    "type": "Normal",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Doubles damage if burned, paralyzed, or poisoned.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 264,
    "name": "Focus Punch",
    "type": "Fighting",
    "category": "Physical",
    "power": 150,
    "accuracy": 100,
    "pp": 20,
    "priority": -3,
    "effectChance": 0,
    "description": "A powerful loyalty attack. Damage is reduced if hit.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 265,
    "name": "Smelling Salts",
    "type": "Fighting",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Deals damage and cures the user of their status.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 266,
    "name": "Follow Me",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 2,
    "effectChance": 0,
    "description": "Draws attention to make foes attack only the user.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 267,
    "name": "Nature Power",
    "type": "Normal",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Type and power changes depending on the terrain.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 268,
    "name": "Charge",
    "type": "Electric",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Charges power to boost the electric move used next.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 269,
    "name": "Taunt",
    "type": "Dark",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Taunts the foe into only using attack moves.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 270,
    "name": "Helping Hand",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 5,
    "effectChance": 0,
    "description": "Boosts the power of the recipient's moves.",
    "target": "ALLY",
    "flags": []
  },
  {
    "id": 271,
    "name": "Trick",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Tricks the foe into trading held items.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 272,
    "name": "Role Play",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Mimics the target and copies its special ability.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 273,
    "name": "Wish",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A wish that restores HP. It takes time to work.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 274,
    "name": "Assist",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Attacks randomly with one of the partner's moves.",
    "target": "DEPENDS",
    "flags": []
  },
  {
    "id": 275,
    "name": "Ingrain",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Lays roots that restore HP. The user can't switch out.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 276,
    "name": "Superpower",
    "type": "Fighting",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Boosts strength sharply, but lowers abilities.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 277,
    "name": "Magic Coat",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 4,
    "effectChance": 0,
    "description": "Reflects special effects back to the attacker.",
    "target": "DEPENDS",
    "flags": []
  },
  {
    "id": 278,
    "name": "Recycle",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Recycles a used item for one more use.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 279,
    "name": "Revenge",
    "type": "Fighting",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "An attack that gains power if injured by the foe.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 280,
    "name": "Brick Break",
    "type": "Fighting",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Destroys barriers such as Reflect and causes damage.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 281,
    "name": "Yawn",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Lulls the foe into yawning, then sleeping next turn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 282,
    "name": "Knock Off",
    "type": "Dark",
    "category": "Physical",
    "power": 65,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Knocks down the foe's held item to prevent its use.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 283,
    "name": "Endeavor",
    "type": "Normal",
    "category": "Physical",
    "power": 1,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Gains power if the user's HP is lower than the foe's HP.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 284,
    "name": "Eruption",
    "type": "Fire",
    "category": "Special",
    "power": 150,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "The higher the user's HP, the more damage caused.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 285,
    "name": "Skill Swap",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "The user swaps special abilities with the target.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 286,
    "name": "Imprison",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Prevents foes from using moves known by the user.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 287,
    "name": "Refresh",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Rests for a moment to cure status and heal.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 288,
    "name": "Grudge",
    "type": "Ghost",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "If the user faints, deletes all PP of foe's last move.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 289,
    "name": "Snatch",
    "type": "Dark",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 4,
    "effectChance": 0,
    "description": "Steals the effects of the move the target uses next.",
    "target": "DEPENDS",
    "flags": []
  },
  {
    "id": 290,
    "name": "Secret Power",
    "type": "Normal",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Physical Hidden Power. Varies with the user.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Field Based"
    ]
  },
  {
    "id": 291,
    "name": "Dive",
    "type": "Water",
    "category": "Physical",
    "power": 110,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "Dives underwater the first turn and strikes next turn.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Field Based"
    ]
  },
  {
    "id": 292,
    "name": "Arm Thrust",
    "type": "Fighting",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Straight-arm punches that strike the foe 2 to 5 times.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 293,
    "name": "Camouflage",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 4,
    "effectChance": 0,
    "description": "Shields the user from an attack and becomes that type.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 294,
    "name": "Tail Glow",
    "type": "Bug",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Flashes a light that raises Sp. Atk by +3.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 295,
    "name": "Luster Purge",
    "type": "Psychic",
    "category": "Special",
    "power": 110,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 50,
    "description": "Attacks with a burst of light. May lower Sp. Def.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 296,
    "name": "Mist Ball",
    "type": "Psychic",
    "category": "Special",
    "power": 110,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 50,
    "description": "Attacks with a flurry of down. May lower SpAtk",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 297,
    "name": "Feather Dance",
    "type": "Flying",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Envelops the foe with down to sharply reduce Attack.",
    "target": "SELECTED",
    "flags": [
      "Dance Move"
    ]
  },
  {
    "id": 298,
    "name": "Teeter Dance",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Confuses all Pokémon on the scene.",
    "target": "FOES_AND_ALLY",
    "flags": [
      "Dance Move"
    ]
  },
  {
    "id": 299,
    "name": "Blaze Kick",
    "type": "Fire",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "A kick with a high critical-hit ratio. May cause a burn.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate",
      "Kick Based"
    ]
  },
  {
    "id": 300,
    "name": "Mud Sport",
    "type": "Ground",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Covers the user in mud to raise electrical resistance.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 301,
    "name": "Ice Ball",
    "type": "Ice",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Rolls into a ball to strike with rising intensity.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Bullet Move"
    ]
  },
  {
    "id": 302,
    "name": "Needle Arm",
    "type": "Grass",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Attacks with thorny arms. May cause flinching.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 303,
    "name": "Slack Off",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Slacks off and restores half the maximum HP.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 304,
    "name": "Hyper Voice",
    "type": "Normal",
    "category": "Special",
    "power": 95,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A loud attack that uses sound waves to injure.",
    "target": "BOTH",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 305,
    "name": "Poison Fang",
    "type": "Poison",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 50,
    "description": "A sharp-fanged attack. May badly poison the foe.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 306,
    "name": "Crush Claw",
    "type": "Normal",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 50,
    "description": "Tears at the foe with sharp claws. May lower Defense.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 307,
    "name": "Blast Burn",
    "type": "Fire",
    "category": "Status",
    "power": 130,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Powerful, but can't be used next turn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 308,
    "name": "Hydro Cannon",
    "type": "Water",
    "category": "Status",
    "power": 130,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Powerful, but can't be used the next turn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 309,
    "name": "Meteor Mash",
    "type": "Steel",
    "category": "Physical",
    "power": 90,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Fires a meteor-like punch. May raise Attack.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 310,
    "name": "Astonish",
    "type": "Ghost",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 10,
    "priority": 3,
    "effectChance": 100,
    "description": "An attack that shocks the foe into flinching.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 311,
    "name": "Weather Ball",
    "type": "Normal",
    "category": "Special",
    "power": 50,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "The move's type and power change with the weather.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move",
      "Weather Based",
      "Air/Wing Based"
    ]
  },
  {
    "id": 312,
    "name": "Aromatherapy",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Heals all status problems with a soothing scent.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 313,
    "name": "Fake Tears",
    "type": "Dark",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Feigns crying to sharply lower the foe's Sp. Def.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 314,
    "name": "Air Cutter",
    "type": "Flying",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Hacks with razorlike wind. High critical-hit ratio.",
    "target": "BOTH",
    "flags": [
      "High Crit Rate",
      "Air/Wing Based"
    ]
  },
  {
    "id": 315,
    "name": "Overheat",
    "type": "Fire",
    "category": "Special",
    "power": 130,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Allows a full-power attack, but sharply lowers SpAtk",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 316,
    "name": "Odor Sleuth",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Negates the foe's efforts to heighten evasiveness.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 317,
    "name": "Rock Tomb",
    "type": "Rock",
    "category": "Physical",
    "power": 55,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Stops the foe from moving with rocks and cuts Speed.",
    "target": "SELECTED",
    "flags": [
      "Throw Based"
    ]
  },
  {
    "id": 318,
    "name": "Silver Wind",
    "type": "Bug",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 10,
    "description": "A powdery attack that may raise abilities.",
    "target": "SELECTED",
    "flags": [
      "Air/Wing Based"
    ]
  },
  {
    "id": 319,
    "name": "Metal Sound",
    "type": "Steel",
    "category": "Status",
    "power": 0,
    "accuracy": 85,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Emits a horrible screech that sharply lowers Sp. Def.",
    "target": "SELECTED",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 320,
    "name": "Grass Whistle",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 60,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Lulls the foe into sleep with a pleasant melody.",
    "target": "SELECTED",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 321,
    "name": "Tickle",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Makes the foe laugh to lower Attack and Defense.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 322,
    "name": "Cosmic Power",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Raises Defense and Sp. Def with a mystic power.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 323,
    "name": "Water Spout",
    "type": "Water",
    "category": "Special",
    "power": 150,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 10,
    "description": "Inflicts more damage if the user's HP is high.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 324,
    "name": "Signal Beam",
    "type": "Bug",
    "category": "Special",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "A strange beam attack that may confuse the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 325,
    "name": "Shadow Punch",
    "type": "Ghost",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "An unavoidable punch that is thrown from shadows.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 326,
    "name": "Extrasensory",
    "type": "Psychic",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "Attacks with a peculiar power. May cause flinching.",
    "target": "SELECTED",
    "flags": [
      "High Crit Rate"
    ]
  },
  {
    "id": 327,
    "name": "Sky Uppercut",
    "type": "Fighting",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "An uppercut thrown as if leaping into the sky.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 328,
    "name": "Sand Tomb",
    "type": "Ground",
    "category": "Physical",
    "power": 50,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Traps and hurts the foe in quicksand for 2 to 5 turns.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 329,
    "name": "Sheer Cold",
    "type": "Ice",
    "category": "Special",
    "power": 100,
    "accuracy": 80,
    "pp": 5,
    "priority": 0,
    "effectChance": 20,
    "description": "Super effective on Water. 20% frostbite chance.",
    "target": "SELECTED",
    "flags": [
      "Weather Based"
    ]
  },
  {
    "id": 330,
    "name": "Muddy Water",
    "type": "Ground",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 30,
    "description": "Attacks with muddy water. May lower accuracy.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 331,
    "name": "Bullet Seed",
    "type": "Grass",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Shoots 2 to 5 seeds in a row to strike the foe.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 332,
    "name": "Aerial Ace",
    "type": "Flying",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "An extremely speedy and unavoidable attack.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Always Crits"
    ]
  },
  {
    "id": 333,
    "name": "Icicle Spear",
    "type": "Ice",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Attacks the foe by firing 2 to 5 icicles in a row.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 334,
    "name": "Iron Defense",
    "type": "Steel",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Hardens the body's surface to sharply raise Defense.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 335,
    "name": "Block",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Blocks the foe's way to prevent escape.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 336,
    "name": "Howl",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Howls to raise the spirit and boosts Attack.",
    "target": "USER",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 337,
    "name": "Dragon Claw",
    "type": "Dragon",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "Slashes the foe with sharp claws.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 338,
    "name": "Frenzy Plant",
    "type": "Grass",
    "category": "Status",
    "power": 130,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Powerful, but can't be used next turn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 339,
    "name": "Bulk Up",
    "type": "Fighting",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Bulks up the body to boost both Attack and Defense.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 340,
    "name": "Bounce",
    "type": "Flying",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 30,
    "description": "Bounces up, then down the next turn. May paralyze.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 341,
    "name": "Mud Shot",
    "type": "Ground",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 10,
    "description": "10% Speed drop chance. Has +1 priority.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 342,
    "name": "Poison Tail",
    "type": "Poison",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "priority": -6,
    "effectChance": 10,
    "description": "Forces the target to Switch. May also poison.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 343,
    "name": "Covet",
    "type": "Normal",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Cutely begs to obtain an item held by the foe.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 344,
    "name": "Volt Tackle",
    "type": "Electric",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "A life-risking tackle that slightly hurts the user.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil"
    ]
  },
  {
    "id": 345,
    "name": "Magical Leaf",
    "type": "Grass",
    "category": "Status",
    "power": 80,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Attacks with a strange leaf that cannot be evaded.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 346,
    "name": "Water Sport",
    "type": "Water",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "The user becomes soaked to raise resistance to fire.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 347,
    "name": "Calm Mind",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Raises Sp. Atk and Sp. Def by focusing the mind.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 348,
    "name": "Leaf Blade",
    "type": "Grass",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "Slashes with a sharp leaf. High critical-hit ratio.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 349,
    "name": "Dragon Dance",
    "type": "Dragon",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "A mystical dance that ups Attack and Speed.",
    "target": "USER",
    "flags": [
      "Dance Move"
    ]
  },
  {
    "id": 350,
    "name": "Rock Blast",
    "type": "Rock",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Hurls boulders at the foe 2 to 5 times in a row.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 351,
    "name": "Shock Wave",
    "type": "Electric",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 2,
    "effectChance": 0,
    "description": "A fast and unavoidable +2 priority attack.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 352,
    "name": "Water Pulse",
    "type": "Water",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 20,
    "description": "Attacks with ultrasonic waves. May confuse the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 353,
    "name": "Doom Desire",
    "type": "Steel",
    "category": "Special",
    "power": 140,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Summons strong sunlight to attack 2 turns later.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 354,
    "name": "Psycho Boost",
    "type": "Psychic",
    "category": "Special",
    "power": 140,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Allows a full-power attack, but sharply lowers SpAtk",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 355,
    "name": "Roost",
    "type": "Flying",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Restores the user's HP by half of its max HP.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 356,
    "name": "Gravity",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Gravity is intensified negating levitation.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 357,
    "name": "Miracle Eye",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Inverts the target's type matchups.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 358,
    "name": "Wake-Up Slap",
    "type": "Fighting",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Powerful against sleeping foes, but also heals them.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 359,
    "name": "Hammer Arm",
    "type": "Fighting",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "A swinging fist attack that also lowers Speed.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 360,
    "name": "Gyro Ball",
    "type": "Steel",
    "category": "Physical",
    "power": 1,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A high-speed spin that does more damage to faster foes.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Bullet Move"
    ]
  },
  {
    "id": 361,
    "name": "Healing Wish",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "The user faints to heal up the recipient.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 362,
    "name": "Brine",
    "type": "Water",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Deals Super Effective damage vs Water.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 363,
    "name": "Natural Gift",
    "type": "Normal",
    "category": "Physical",
    "power": 1,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "The effectiveness varies with the held Berry.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 364,
    "name": "Feint",
    "type": "Normal",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 10,
    "priority": 2,
    "effectChance": 100,
    "description": "An attack that hits foes using moves like Protect.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 365,
    "name": "Pluck",
    "type": "Flying",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Plucks the foe's item away, eating it if it's a Berry.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 366,
    "name": "Tailwind",
    "type": "Flying",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Whips up a turbulent breeze that raises Speed.",
    "target": "USER",
    "flags": [
      "Air/Wing Based"
    ]
  },
  {
    "id": 367,
    "name": "Acupressure",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "The user sharply raises one of its stats.",
    "target": "USER_OR_ALLY",
    "flags": []
  },
  {
    "id": 368,
    "name": "Metal Burst",
    "type": "Steel",
    "category": "Physical",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": -5,
    "effectChance": 0,
    "description": "Retaliates any hit with greater power.",
    "target": "DEPENDS",
    "flags": []
  },
  {
    "id": 369,
    "name": "U-turn",
    "type": "Bug",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Does damage then switches out the user.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 370,
    "name": "Close Combat",
    "type": "Fighting",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "A strong attack but lowers the defensive stats.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 371,
    "name": "Payback",
    "type": "Dark",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "An attack that gains power if the user moves last.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 372,
    "name": "Assurance",
    "type": "Dark",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "An attack that gains power if the foe has been hurt.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 373,
    "name": "Embargo",
    "type": "Dark",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Prevents the foe from using any items.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 374,
    "name": "Fling",
    "type": "Dark",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "The effectiveness varies with the held item.",
    "target": "SELECTED",
    "flags": [
      "Throw Based"
    ]
  },
  {
    "id": 375,
    "name": "Psycho Shift",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Transfers status problems to the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 376,
    "name": "Trump Card",
    "type": "Normal",
    "category": "Special",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Inflicts critical damage when the user's HP is low.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 377,
    "name": "Heal Block",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Prevents the foe from recovering any HP.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 378,
    "name": "Wring Out",
    "type": "Normal",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Crushes quicker foes, nullifying their ability.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 379,
    "name": "Power Trick",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "The user swaps its Attack and Defense stats.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 380,
    "name": "Gastro Acid",
    "type": "Poison",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Suppresses the foe's ability and poisons it.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 381,
    "name": "Lucky Chant",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Prevents the foe from landing critical hits.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 382,
    "name": "Me First",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Executes the foe's attack with greater power.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 383,
    "name": "Copycat",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "The user mimics the last move used by a foe.",
    "target": "DEPENDS",
    "flags": []
  },
  {
    "id": 384,
    "name": "Power Swap",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Swaps Attack and Special Attack with the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 385,
    "name": "Guard Swap",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Swaps Defense and Special Defense with the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 386,
    "name": "Punishment",
    "type": "Dark",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Does more damage if the foe has powered up.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 387,
    "name": "Last Resort",
    "type": "Normal",
    "category": "Physical",
    "power": 140,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Can only be used if every other move has been used.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 388,
    "name": "Worry Seed",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Plants a seed that causes Fear and gives Insomina.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 389,
    "name": "Sucker Punch",
    "type": "Dark",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 5,
    "priority": 1,
    "effectChance": 0,
    "description": "Strikes first if the foe is preparing an attack.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 390,
    "name": "Toxic Spikes",
    "type": "Poison",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Sets spikes that poison a foe switching in.",
    "target": "OPPONENTS_FIELD",
    "flags": []
  },
  {
    "id": 391,
    "name": "Heart Swap",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Swaps any stat changes with the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 392,
    "name": "Aqua Ring",
    "type": "Water",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Forms a veil of water that restores HP.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 393,
    "name": "Magnet Rise",
    "type": "Electric",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "The user levitates with electromagnetism.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 394,
    "name": "Flare Blitz",
    "type": "Fire",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "A charge that may burn the foe. Also hurts the user.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil"
    ]
  },
  {
    "id": 395,
    "name": "Force Palm",
    "type": "Fighting",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Sends a shock wave through the foe, clearing their stats.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 396,
    "name": "Aura Sphere",
    "type": "Fighting",
    "category": "Special",
    "power": 85,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Attacks with an aura blast that cannot be evaded.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 397,
    "name": "Rock Polish",
    "type": "Rock",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Polishes the body to sharply raise Speed.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 398,
    "name": "Poison Jab",
    "type": "Poison",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 30,
    "description": "A stabbing attack that may poison the foe.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Horn Based"
    ]
  },
  {
    "id": 399,
    "name": "Dark Pulse",
    "type": "Dark",
    "category": "Special",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "Attacks with a horrible aura. May cause flinching.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 400,
    "name": "Night Slash",
    "type": "Dark",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "Hits as soon as possible. High critical-hit ratio.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 401,
    "name": "Aqua Tail",
    "type": "Water",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "The user swings its tail like a wave to attack.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 402,
    "name": "Seed Bomb",
    "type": "Grass",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "A barrage of hard seeds is fired at the foe.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move",
      "Throw Based"
    ]
  },
  {
    "id": 403,
    "name": "Air Slash",
    "type": "Flying",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Attacks with a blade of air. May cause flinching.",
    "target": "SELECTED",
    "flags": [
      "Air/Wing Based"
    ]
  },
  {
    "id": 404,
    "name": "X-Scissor",
    "type": "Bug",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "Cuts like scissors. High critical-hit ratio.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 405,
    "name": "Bug Buzz",
    "type": "Bug",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "A damaging sound wave that may lower Sp. Def.",
    "target": "SELECTED",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 406,
    "name": "Dragon Pulse",
    "type": "Dragon",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Generates a shock wave to damage the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 407,
    "name": "Dragon Rush",
    "type": "Dragon",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Tackles the foe with menace. Damages the user.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil"
    ]
  },
  {
    "id": 408,
    "name": "Power Gem",
    "type": "Rock",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Attacks with rays of light that sparkle like diamonds.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 409,
    "name": "Drain Punch",
    "type": "Fighting",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A punch that absorbs over 30% of damage inflicted.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 410,
    "name": "Vacuum Wave",
    "type": "Fighting",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 0,
    "description": "Whirls its fists to send a wave that strikes first.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 411,
    "name": "Focus Blast",
    "type": "Fighting",
    "category": "Special",
    "power": 120,
    "accuracy": 75,
    "pp": 5,
    "priority": 0,
    "effectChance": 65,
    "description": "Attacks at full power. May lower Sp. Def.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 412,
    "name": "Energy Ball",
    "type": "Grass",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "Draws power from nature to attack. May lower Sp. Def.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 413,
    "name": "Brave Bird",
    "type": "Flying",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A low altitude charge that also hurts the user.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil",
      "Air/Wing Based"
    ]
  },
  {
    "id": 414,
    "name": "Earth Power",
    "type": "Ground",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "Makes the ground erupt with power. May lower Sp. Def.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 415,
    "name": "Switcheroo",
    "type": "Dark",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Swaps items with the foe faster than the eye can see.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 416,
    "name": "Giga Impact",
    "type": "Normal",
    "category": "Physical",
    "power": 150,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Powerful, but leaves the user immobile the next turn.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 417,
    "name": "Nasty Plot",
    "type": "Dark",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Thinks bad thoughts to sharply boost SpAtk",
    "target": "USER",
    "flags": []
  },
  {
    "id": 418,
    "name": "Bullet Punch",
    "type": "Steel",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 0,
    "description": "Punches as fast as a bul-let. It always hits first.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 419,
    "name": "Avalanche",
    "type": "Ice",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 10,
    "priority": -4,
    "effectChance": 0,
    "description": "An attack that gains power if injured by the foe.",
    "target": "BOTH",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 420,
    "name": "Ice Shard",
    "type": "Ice",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 0,
    "description": "Hurls a chunk of ice that always strike first.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 421,
    "name": "Shadow Claw",
    "type": "Ghost",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "Strikes with a shadow claw. High critical-hit ratio.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 422,
    "name": "Thunder Fang",
    "type": "Electric",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "May cause flinching or leave the foe paralyzed.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 423,
    "name": "Ice Fang",
    "type": "Ice",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "May cause flinching or leave the foe frostbiten.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 424,
    "name": "Fire Fang",
    "type": "Fire",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "May cause flinching or leave the foe with a burn.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 425,
    "name": "Shadow Sneak",
    "type": "Ghost",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 0,
    "description": "Extends the user's shadow to strike first.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 426,
    "name": "Mud Bomb",
    "type": "Ground",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Can hit Flying foes, then knocks them to the ground.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 427,
    "name": "Psycho Cut",
    "type": "Psychic",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 20,
    "description": "Tears with psychic blades. High critical-hit ratio.",
    "target": "SELECTED",
    "flags": [
      "High Crit Rate",
      "Horn Based"
    ]
  },
  {
    "id": 428,
    "name": "Zen Headbutt",
    "type": "Psychic",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Hits with a strong head-butt. May cause flinching.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Field Based"
    ]
  },
  {
    "id": 429,
    "name": "Mirror Shot",
    "type": "Steel",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Emits a flash of energy to damage and cut SpDef.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 430,
    "name": "Flash Cannon",
    "type": "Steel",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Releases a blast of light that may lower Sp. Def.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 431,
    "name": "Rock Climb",
    "type": "Rock",
    "category": "Physical",
    "power": 110,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 30,
    "description": "A charging attack that may confuse the foe.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Field Based"
    ]
  },
  {
    "id": 432,
    "name": "Defog",
    "type": "Flying",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Removes obstacles and lowers evasion.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 433,
    "name": "Trick Room",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": -7,
    "effectChance": 0,
    "description": "Slower Pokémon get to move first for 5 turns.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 434,
    "name": "Draco Meteor",
    "type": "Dragon",
    "category": "Special",
    "power": 130,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Casts comets onto the foe. Harshly lowers the SpAtk",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 435,
    "name": "Discharge",
    "type": "Electric",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Zaps the field with electri-city. May cause paralysis.",
    "target": "FOES_AND_ALLY",
    "flags": []
  },
  {
    "id": 436,
    "name": "Lava Plume",
    "type": "Fire",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Scarlet flames torch everything around the user.",
    "target": "FOES_AND_ALLY",
    "flags": []
  },
  {
    "id": 437,
    "name": "Leaf Storm",
    "type": "Grass",
    "category": "Special",
    "power": 130,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Whips up a storm of leaves. Harshly lowers SpAtk",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 438,
    "name": "Power Whip",
    "type": "Grass",
    "category": "Physical",
    "power": 120,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Violently lashes the foe with vines or tentacles.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 439,
    "name": "Rock Wrecker",
    "type": "Rock",
    "category": "Status",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Powerful, but leaves the user immobile the next turn.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move",
      "Throw Based"
    ]
  },
  {
    "id": 440,
    "name": "Cross Poison",
    "type": "Poison",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Two slashes that may poison a foe and do critical damage.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 441,
    "name": "Gunk Shot",
    "type": "Poison",
    "category": "Physical",
    "power": 120,
    "accuracy": 80,
    "pp": 5,
    "priority": 0,
    "effectChance": 30,
    "description": "Shoots filthy garbage at the foe. May also poison.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 442,
    "name": "Iron Head",
    "type": "Steel",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Slams the foe with a hard head. May cause flinching.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 443,
    "name": "Magnet Bomb",
    "type": "Steel",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Launches a magnet that is Super Effective vs Steel.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 444,
    "name": "Stone Edge",
    "type": "Rock",
    "category": "Physical",
    "power": 100,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Stabs the foe with stones. High critical-hit ratio.",
    "target": "SELECTED",
    "flags": [
      "High Crit Rate"
    ]
  },
  {
    "id": 445,
    "name": "Captivate",
    "type": "Fairy",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Deals additional damage if the target is infatuated.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 446,
    "name": "Stealth Rock",
    "type": "Rock",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Sets floating stones that hurt a foe switching in.",
    "target": "OPPONENTS_FIELD",
    "flags": []
  },
  {
    "id": 447,
    "name": "Grass Knot",
    "type": "Grass",
    "category": "Special",
    "power": 1,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "A snare attack that does more damage to heavier foes.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 448,
    "name": "Chatter",
    "type": "Flying",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Attacks with a sound wave that causes confusion.",
    "target": "SELECTED",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 449,
    "name": "Judgment",
    "type": "Normal",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "The type varies with the kind of Plate held.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 450,
    "name": "Bug Bite",
    "type": "Bug",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Tears away the foe's item, eating it if it's a Berry.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 451,
    "name": "Charge Beam",
    "type": "Electric",
    "category": "Special",
    "power": 50,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Fires a beam of electricity. Raises Sp. Atk by one stage.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 452,
    "name": "Wood Hammer",
    "type": "Grass",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Slams the body into a foe The user gets hurt too.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil",
      "Hammer Based"
    ]
  },
  {
    "id": 453,
    "name": "Aqua Jet",
    "type": "Water",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 20,
    "priority": 1,
    "effectChance": 0,
    "description": "Strikes first by dashing at the foe at a high speed.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 454,
    "name": "Attack Order",
    "type": "Bug",
    "category": "Status",
    "power": 120,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Underlings pummel the foe. High critical-hit ratio.",
    "target": "SELECTED",
    "flags": [
      "High Crit Rate"
    ]
  },
  {
    "id": 455,
    "name": "Defend Order",
    "type": "Bug",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Raises Defense and Sp. Def with a living shield.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 456,
    "name": "Heal Order",
    "type": "Bug",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "The user's underlings show up to heal half its max HP.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 457,
    "name": "Head Smash",
    "type": "Rock",
    "category": "Physical",
    "power": 150,
    "accuracy": 85,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "A life-risking headbutt that seriously hurts the user.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil"
    ]
  },
  {
    "id": 458,
    "name": "Double Hit",
    "type": "Normal",
    "category": "Physical",
    "power": 45,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Slams the foe with a tail etc. Strikes twice.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 459,
    "name": "Roar of Time",
    "type": "Dragon",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": -6,
    "effectChance": 0,
    "description": "Moves last, but forces the target to switch out.",
    "target": "SELECTED",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 460,
    "name": "Spacial Rend",
    "type": "Dragon",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Tears the foe, and space. High critical-hit ratio.",
    "target": "SELECTED",
    "flags": [
      "High Crit Rate"
    ]
  },
  {
    "id": 461,
    "name": "Lunar Dance",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "The user faints to heal up the recipient.",
    "target": "USER",
    "flags": [
      "Dance Move",
      "Lunar Move"
    ]
  },
  {
    "id": 462,
    "name": "Crush Grip",
    "type": "Normal",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Crushes quicker foes, nullifying their ability.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 463,
    "name": "Magma Storm",
    "type": "Fire",
    "category": "Special",
    "power": 100,
    "accuracy": 90,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Traps the foe in a vortex of fire for 2 to 5 turns.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 464,
    "name": "Dark Void",
    "type": "Dark",
    "category": "Status",
    "power": 0,
    "accuracy": 80,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Drags the foe into total darkness, inducing Sleep.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 465,
    "name": "Seed Flare",
    "type": "Grass",
    "category": "Special",
    "power": 120,
    "accuracy": 85,
    "pp": 5,
    "priority": 0,
    "effectChance": 40,
    "description": "Generates a shock wave that sharply reduces Sp. Def.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 466,
    "name": "Ominous Wind",
    "type": "Ghost",
    "category": "Special",
    "power": 55,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 10,
    "description": "A repulsive attack that may raise all stats.",
    "target": "BOTH",
    "flags": [
      "Weather Based",
      "Air/Wing Based"
    ]
  },
  {
    "id": 467,
    "name": "Shadow Force",
    "type": "Ghost",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Vanishes on the first turn then strikes the next turn.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 468,
    "name": "Hone Claws",
    "type": "Dark",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Sharpens its claws to raise Attack and Accuracy.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 469,
    "name": "Wide Guard",
    "type": "Rock",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 3,
    "effectChance": 0,
    "description": "Evades wide-ranging attacks for one turn.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 470,
    "name": "Guard Split",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Averages changes to Defense and Sp. Def with the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 471,
    "name": "Power Split",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Averages changes to Attack and Sp. Atk with the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 472,
    "name": "Wonder Room",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Attack and SpAtk stats are swapped for 5 turns.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 473,
    "name": "Psyshock",
    "type": "Psychic",
    "category": "Status",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Attacks with a psychic wave that does physical damage.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 474,
    "name": "Venoshock",
    "type": "Poison",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Does double damage if the foe is poisoned.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 475,
    "name": "Autotomize",
    "type": "Steel",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Sheds additional weight to sharply boost Speed.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 476,
    "name": "Rage Powder",
    "type": "Bug",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 2,
    "effectChance": 0,
    "description": "Scatters powder to make foes attack only the user.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 477,
    "name": "Telekinesis",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Makes the foe float. It is easier to hit for 3 turns.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 478,
    "name": "Magic Room",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Disables stones and passive DMG for 5 turns.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 479,
    "name": "Smack Down",
    "type": "Rock",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Throws a rock to knock the foe down to the ground.",
    "target": "SELECTED",
    "flags": [
      "Throw Based"
    ]
  },
  {
    "id": 480,
    "name": "Storm Throw",
    "type": "Fighting",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "This attack always results in a critical hit.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Always Crits"
    ]
  },
  {
    "id": 481,
    "name": "Flame Burst",
    "type": "Fire",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 100,
    "description": "Also hits the foe's ally for 1/4 dmg. Has +1 priority.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 482,
    "name": "Sludge Wave",
    "type": "Poison",
    "category": "Special",
    "power": 95,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Swamps the foe with a wave of sludge. May also poison.",
    "target": "FOES_AND_ALLY",
    "flags": []
  },
  {
    "id": 483,
    "name": "Quiver Dance",
    "type": "Bug",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Dances to raise Sp. Atk Sp. Def and Speed.",
    "target": "USER",
    "flags": [
      "Dance Move"
    ]
  },
  {
    "id": 484,
    "name": "Heavy Slam",
    "type": "Steel",
    "category": "Physical",
    "power": 1,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Does more damage if the user outweighs the foe.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 485,
    "name": "Synchronoise",
    "type": "Psychic",
    "category": "Special",
    "power": 95,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "An odd shock wave that Matches user's second type.",
    "target": "FOES_AND_ALLY",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 486,
    "name": "Electro Ball",
    "type": "Electric",
    "category": "Special",
    "power": 1,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Hurls an orb that does more damage to slower foes.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move",
      "Throw Based"
    ]
  },
  {
    "id": 487,
    "name": "Soak",
    "type": "Water",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Sprays water at the foe making it Water-type.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 488,
    "name": "Flame Charge",
    "type": "Fire",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Attacks in a cloak of flames. Raises Speed.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 489,
    "name": "Coil",
    "type": "Poison",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Coils up to raise Attack Defense and Accuracy.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 490,
    "name": "Low Sweep",
    "type": "Fighting",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Attacks the foe's legs lowering its Speed.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 491,
    "name": "Acid Spray",
    "type": "Poison",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Sprays a hide-melting acid. Sharply reduces Sp. Def.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 492,
    "name": "Foul Play",
    "type": "Dark",
    "category": "Physical",
    "power": 95,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "The higher the foe's Attack the more damage caused.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 493,
    "name": "Simple Beam",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "A beam that changes the foe's ability to Simple.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 494,
    "name": "Entrainment",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Makes the foe mimic the user, gaining its ability.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 495,
    "name": "After You",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Helps out the foe, letting it move next.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 496,
    "name": "Round",
    "type": "Normal",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "A song that inflicts damage. Others can join in too.",
    "target": "BOTH",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 497,
    "name": "Echoed Voice",
    "type": "Normal",
    "category": "Special",
    "power": 20,
    "accuracy": 90,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Slices the foe 3 times in a with rising intensity.",
    "target": "SELECTED",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 498,
    "name": "Chip Away",
    "type": "Normal",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 40,
    "description": "Chips away at the foe's attack and defense.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 499,
    "name": "Clear Smog",
    "type": "Poison",
    "category": "Special",
    "power": 50,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Attacks with white haze that eliminates all stat changes.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 500,
    "name": "Stored Power",
    "type": "Psychic",
    "category": "Special",
    "power": 20,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "The higher the user's stats the more damage caused.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 501,
    "name": "Quick Guard",
    "type": "Fighting",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 1,
    "effectChance": 0,
    "description": "Protects against priority attacks for 3 turns.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 502,
    "name": "Ally Switch",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 2,
    "effectChance": 0,
    "description": "The user switches places with its partner.",
    "target": "ALLY",
    "flags": []
  },
  {
    "id": 503,
    "name": "Scald",
    "type": "Water",
    "category": "Special",
    "power": 75,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Shoots boiling water at the foe. May inflict a burn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 504,
    "name": "Shell Smash",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Raises offensive stats, but lowers defensive stats.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 505,
    "name": "Heal Pulse",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Recovers up to half the target's maximum HP.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 506,
    "name": "Hex",
    "type": "Ghost",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Does double damage if the foe has a status problem.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 507,
    "name": "Sky Drop",
    "type": "Flying",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Takes the foe into the sky then drops it the next turn.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Throw Based"
    ]
  },
  {
    "id": 508,
    "name": "Shift Gear",
    "type": "Steel",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Rotates its gears to raise Attack and Speed.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 509,
    "name": "Circle Throw",
    "type": "Fighting",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "priority": -6,
    "effectChance": 0,
    "description": "Knocks the foe away to end the battle.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 510,
    "name": "Incinerate",
    "type": "Fire",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Burns up Berries and Gems preventing their use.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 511,
    "name": "Quash",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Suppresses distortions that let battlers move first.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 512,
    "name": "Acrobatics",
    "type": "Flying",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Does 1.5x damage if the user has no item.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 513,
    "name": "Reflect Type",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 0,
    "description": "The user makes the foe reflect the user's type.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 514,
    "name": "Retaliate",
    "type": "Normal",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "An attack that does more damage if an ally fainted.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 515,
    "name": "Final Gambit",
    "type": "Fighting",
    "category": "Special",
    "power": 1,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "The user faints to damage the foe equal to its HP.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 516,
    "name": "Bestow",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "The user gives its item and status to the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 517,
    "name": "Inferno",
    "type": "Fire",
    "category": "Special",
    "power": 120,
    "accuracy": 50,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Powerful and sure to inflict a burn, but inaccurate.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 518,
    "name": "Water Pledge",
    "type": "Water",
    "category": "Status",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Attacks with a column of water. May make a rainbow.",
    "target": "SELECTED",
    "flags": [
      "Weather Based"
    ]
  },
  {
    "id": 519,
    "name": "Fire Pledge",
    "type": "Fire",
    "category": "Status",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Attacks with a column of fire. May burn the grass.",
    "target": "SELECTED",
    "flags": [
      "Weather Based"
    ]
  },
  {
    "id": 520,
    "name": "Grass Pledge",
    "type": "Grass",
    "category": "Status",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Attacks with a column of grass. May create a swamp.",
    "target": "SELECTED",
    "flags": [
      "Weather Based"
    ]
  },
  {
    "id": 521,
    "name": "Volt Switch",
    "type": "Electric",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Does damage then switches out the user.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 522,
    "name": "Struggle Bug",
    "type": "Bug",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Inflicts critical damage when the user's HP is low.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 523,
    "name": "Bulldoze",
    "type": "Ground",
    "category": "Physical",
    "power": 55,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Stomps down on the ground. Lowers Speed.",
    "target": "FOES_AND_ALLY",
    "flags": []
  },
  {
    "id": 524,
    "name": "Frost Breath",
    "type": "Ice",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 30,
    "description": "This attack always results in a critical hit.",
    "target": "SELECTED",
    "flags": [
      "Always Crits"
    ]
  },
  {
    "id": 525,
    "name": "Dragon Tail",
    "type": "Dragon",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "priority": -6,
    "effectChance": 0,
    "description": "Knocks the foe away to end the battle.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 526,
    "name": "Work Up",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "The user is roused. Ups Attack and SpAtk",
    "target": "USER",
    "flags": []
  },
  {
    "id": 527,
    "name": "Electroweb",
    "type": "Electric",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Snares the foe with an electric net. Lowers Speed.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 528,
    "name": "Wild Charge",
    "type": "Electric",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "An electrical tackle with 10% paralyze chance.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 529,
    "name": "Drill Run",
    "type": "Ground",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "Spins its body like a drill. High critical-hit ratio.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate",
      "Horn Based",
      "Drill Based"
    ]
  },
  {
    "id": 530,
    "name": "Dual Chop",
    "type": "Dragon",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Attacks with brutal hits that strike twice.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 531,
    "name": "Heart Stamp",
    "type": "Psychic",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "A sudden blow after a cute act. May cause flinching.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 532,
    "name": "Horn Leech",
    "type": "Grass",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "An attack that absorbs half the damage inflicted.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Horn Based"
    ]
  },
  {
    "id": 533,
    "name": "Sacred Sword",
    "type": "Fighting",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Strikes through the foe's stat changes.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 534,
    "name": "Razor Shell",
    "type": "Water",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 50,
    "description": "Tears at the foe with sharp shells. May lower Defense.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 535,
    "name": "Heat Crash",
    "type": "Fire",
    "category": "Physical",
    "power": 1,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Does more damage if the user outweighs the foe.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 536,
    "name": "Leaf Tornado",
    "type": "Grass",
    "category": "Special",
    "power": 50,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Traps and hurts the foe in a tornado for 2 to 5 turns.",
    "target": "SELECTED",
    "flags": [
      "Air/Wing Based"
    ]
  },
  {
    "id": 537,
    "name": "Steamroller",
    "type": "Bug",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A speedy attack that crushes the foe with the user's body.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 538,
    "name": "Cotton Guard",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Wraps its body in cotton. Drastically raises Defense.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 539,
    "name": "Night Daze",
    "type": "Dark",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 0,
    "description": "Looses a pitch-black shock wave. Has +1 priority.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 540,
    "name": "Psystrike",
    "type": "Psychic",
    "category": "Status",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Attacks with a psychic wave that does physical damage.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 541,
    "name": "Tail Slap",
    "type": "Normal",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Strikes the foe with its tail 2 to 5 times.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 542,
    "name": "Hurricane",
    "type": "Flying",
    "category": "Special",
    "power": 110,
    "accuracy": 80,
    "pp": 10,
    "priority": 0,
    "effectChance": 30,
    "description": "Traps the foe in a fierce wind. May cause confusion.",
    "target": "SELECTED",
    "flags": [
      "Weather Based",
      "Air/Wing Based"
    ]
  },
  {
    "id": 543,
    "name": "Head Charge",
    "type": "Normal",
    "category": "Physical",
    "power": 130,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A charge using guard hair. It hurts the user a little.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil"
    ]
  },
  {
    "id": 544,
    "name": "Gear Grind",
    "type": "Steel",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Throws two steel gears that strike twice.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 545,
    "name": "Searing Shot",
    "type": "Fire",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 30,
    "description": "Scarlet flames torch everything around the user.",
    "target": "BOTH",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 546,
    "name": "Techno Blast",
    "type": "Normal",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "The type varies based on the user.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 547,
    "name": "Relic Song",
    "type": "Normal",
    "category": "Status",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Attacks with an ancient song. May induce sleep.",
    "target": "BOTH",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 548,
    "name": "Secret Sword",
    "type": "Fighting",
    "category": "Status",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Cuts with a long horn that does physical damage.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 549,
    "name": "Glaciate",
    "type": "Ice",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Blows very cold air at the foe. It lowers their Speed.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 550,
    "name": "Bolt Strike",
    "type": "Electric",
    "category": "Physical",
    "power": 130,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 20,
    "description": "Strikes with a great amount of lightning. May paralyze.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 551,
    "name": "Blue Flare",
    "type": "Fire",
    "category": "Special",
    "power": 130,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 20,
    "description": "Engulfs the foe in a blue flame. May inflict a burn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 552,
    "name": "Fiery Dance",
    "type": "Fire",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 50,
    "description": "Dances cloaked in flames. May raise SpAtk",
    "target": "SELECTED",
    "flags": [
      "Dance Move"
    ]
  },
  {
    "id": 553,
    "name": "Freeze Shock",
    "type": "Ice",
    "category": "Physical",
    "power": 140,
    "accuracy": 90,
    "pp": 5,
    "priority": 0,
    "effectChance": 30,
    "description": "A powerful 2-turn move that may paralyze the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 554,
    "name": "Ice Burn",
    "type": "Ice",
    "category": "Special",
    "power": 140,
    "accuracy": 90,
    "pp": 5,
    "priority": 0,
    "effectChance": 30,
    "description": "A powerful 2-turn move that may inflict a burn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 555,
    "name": "Snarl",
    "type": "Dark",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Yells and rants at the foe lowering its SpAtk",
    "target": "BOTH",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 556,
    "name": "Icicle Crash",
    "type": "Ice",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Drops large icicles on the foe. May cause flinching.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 557,
    "name": "V-create",
    "type": "Fire",
    "category": "Physical",
    "power": 180,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Very powerful, but lowers Defense, Sp. Def and Speed.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 558,
    "name": "Fusion Flare",
    "type": "Fire",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Summons a fireball. Works well with a thunderbolt.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 559,
    "name": "Fusion Bolt",
    "type": "Electric",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Summons a thunderbolt. Works well with a fireball.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 560,
    "name": "Flying Press",
    "type": "Fighting",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "This attack does Fighting and Flying-type damage.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 561,
    "name": "Mat Block",
    "type": "Fighting",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 0,
    "description": "Evades damaging moves for one turn.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 562,
    "name": "Belch",
    "type": "Poison",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Lets out a loud belch. Must eat a Berry to use it.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 563,
    "name": "Rototiller",
    "type": "Ground",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Ups the Attack and Sp. Atk of Grass-type Pokémon.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 564,
    "name": "Sticky Web",
    "type": "Bug",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Weaves a sticky net that slows foes switching in.",
    "target": "OPPONENTS_FIELD",
    "flags": []
  },
  {
    "id": 565,
    "name": "Fell Stinger",
    "type": "Bug",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "If it knocks out a foe the Attack stat is raised.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 566,
    "name": "Phantom Force",
    "type": "Ghost",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Vanishes on the first turn then strikes the next turn.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 567,
    "name": "Trick-Or-Treat",
    "type": "Ghost",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Goes trick-or-treating making the foe Ghost-type.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 568,
    "name": "Noble Roar",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Intimidates foes, cutting their Attack and SpAtk",
    "target": "BOTH",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 569,
    "name": "Ion Deluge",
    "type": "Electric",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 1,
    "effectChance": 0,
    "description": "Electrifies Normal-type moves with charged atoms.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 570,
    "name": "Parabolic Charge",
    "type": "Electric",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Damages adjacent Pokémon and heals up by 1/4 of it.",
    "target": "FOES_AND_ALLY",
    "flags": []
  },
  {
    "id": 571,
    "name": "Forest's Curse",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Puts a curse on the foe making the foe Grass-type.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 572,
    "name": "Petal Blizzard",
    "type": "Grass",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Stirs up a violent storm of petals to attack.",
    "target": "FOES_AND_ALLY",
    "flags": [
      "Air/Wing Based"
    ]
  },
  {
    "id": 573,
    "name": "Freeze-Dry",
    "type": "Ice",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "Super effective on Water-types. May cause freezing.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 574,
    "name": "Disarming Voice",
    "type": "Fairy",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Lets out a charming cry that cannot be evaded.",
    "target": "BOTH",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 575,
    "name": "Parting Shot",
    "type": "Dark",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Lowers the foe's Attack and Sp. Atk, then switches out.",
    "target": "SELECTED",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 576,
    "name": "Topsy-Turvy",
    "type": "Dark",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Swaps all stat changes that affect the target.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 577,
    "name": "Draining Kiss",
    "type": "Fairy",
    "category": "Special",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "An attack that absorbs over 50% of damage inflicted.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 578,
    "name": "Crafty Shield",
    "type": "Fairy",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 3,
    "effectChance": 0,
    "description": "Evades status moves for one turn.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 579,
    "name": "Flower Shield",
    "type": "Fairy",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Raises the Defense of Grass-type Pokémon.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 580,
    "name": "Grassy Terrain",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "The ground turns to grass for 8 turns. Restores HP.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 581,
    "name": "Misty Terrain",
    "type": "Fairy",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Covers the ground with mist for 8 turns. Blocks status.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 582,
    "name": "Electrify",
    "type": "Electric",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 3,
    "priority": 0,
    "effectChance": 0,
    "description": "Electrifies the foe, making its next move Electric-type.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 583,
    "name": "Play Rough",
    "type": "Fairy",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Plays rough with the foe. May lower Attack.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 584,
    "name": "Fairy Wind",
    "type": "Fairy",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 0,
    "description": "Quick cloud of pixie dust. Has +1 priority.",
    "target": "SELECTED",
    "flags": [
      "Air/Wing Based"
    ]
  },
  {
    "id": 585,
    "name": "Moonblast",
    "type": "Fairy",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "Attacks with the power of the moon. May lower SpAtk",
    "target": "SELECTED",
    "flags": [
      "Lunar Move"
    ]
  },
  {
    "id": 586,
    "name": "Boomburst",
    "type": "Normal",
    "category": "Special",
    "power": 140,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Attack everything then take recoil.",
    "target": "FOES_AND_ALLY",
    "flags": [
      "Causes Recoil",
      "Sound Based"
    ]
  },
  {
    "id": 587,
    "name": "Fairy Lock",
    "type": "Fairy",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Locks down the battlefield preventing escape next turn.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 588,
    "name": "King's Shield",
    "type": "Steel",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 4,
    "effectChance": 0,
    "description": "Evades damage, and reduces Attack if struck.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 589,
    "name": "Play Nice",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Befriend the foe, lowering its Attack without fail.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 590,
    "name": "Confide",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Shares a secret with the foe, lowering SpAtk",
    "target": "SELECTED",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 591,
    "name": "Diamond Storm",
    "type": "Rock",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 50,
    "description": "Whips up a storm of diamonds. May up Defense.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 592,
    "name": "Steam Eruption",
    "type": "Water",
    "category": "Special",
    "power": 110,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 30,
    "description": "Immerses the foe in heated steam. May inflict a burn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 593,
    "name": "Hyperspace Hole",
    "type": "Ghost",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "priority": 1,
    "effectChance": 0,
    "description": "Uses a warp hole to attack. Can't be evaded.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 594,
    "name": "Water Shuriken",
    "type": "Water",
    "category": "Special",
    "power": 18,
    "accuracy": 100,
    "pp": 20,
    "priority": 1,
    "effectChance": 0,
    "description": "Throws 2 to 5 stars that are sure to strike first.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 595,
    "name": "Mystical Fire",
    "type": "Fire",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Breathes a special, hot fire. May lower SpAtk",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 596,
    "name": "Spiky Shield",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 4,
    "effectChance": 0,
    "description": "Evades attack, and causes bleeding if struck.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 597,
    "name": "Aromatic Mist",
    "type": "Fairy",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Raises the Special Defense of the user and its partner.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 598,
    "name": "Eerie Impulse",
    "type": "Electric",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Exposes the foe to a pulse that sharply cuts SpAtk",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 599,
    "name": "Venom Drench",
    "type": "Poison",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Lowers the Attack, Sp. Atk and Speed of a poisoned foe.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 600,
    "name": "Powder",
    "type": "Bug",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 1,
    "effectChance": 0,
    "description": "Damages the foe if it uses a Fire-type move.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 601,
    "name": "Geomancy",
    "type": "Fairy",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Raises Sp. Atk, Sp. Def and Speed on the 2nd turn.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 602,
    "name": "Magnetic Flux",
    "type": "Electric",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Boosts the defenses of those with Plus or Minus.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 603,
    "name": "Happy Hour",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Doubles the amount of Prize Money received.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 604,
    "name": "Electric Terrain",
    "type": "Electric",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Electrifies the ground for 8 turns. Prevents sleep.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 605,
    "name": "Dazzling Gleam",
    "type": "Fairy",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Damages foes by emitting a bright flash.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 606,
    "name": "Celebrate",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Congratulates you on your special day.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 607,
    "name": "Hold Hands",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "The user and ally hold hands making them happy.",
    "target": "ALLY",
    "flags": []
  },
  {
    "id": 608,
    "name": "Baby-Doll Eyes",
    "type": "Fairy",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 1,
    "effectChance": 0,
    "description": "Lowers the foe's Attack before it can move.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 609,
    "name": "Nuzzle",
    "type": "Electric",
    "category": "Physical",
    "power": 20,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Rubs its cheeks against the foe, paralyzing it.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 610,
    "name": "Hold Back",
    "type": "Fighting",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 50,
    "description": "An attack that leaves the foe with at least 1 HP.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 611,
    "name": "Infestation",
    "type": "Bug",
    "category": "Special",
    "power": 50,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "The foe is infested and attacked for 2 to 5 turns.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 612,
    "name": "Power-Up Punch",
    "type": "Fighting",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "A hard punch that raises the user's Attack.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 613,
    "name": "Oblivion Wing",
    "type": "Flying",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "An attack that absorbs over 75% of damage inflicted.",
    "target": "SELECTED",
    "flags": [
      "Air/Wing Based"
    ]
  },
  {
    "id": 614,
    "name": "Thousand Arrows",
    "type": "Ground",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Can hit Flying foes, then knocks them to the ground.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 615,
    "name": "Thousand Waves",
    "type": "Ground",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Those hit by the wave can no longer escape.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 616,
    "name": "Land's Wrath",
    "type": "Ground",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Gathers the energy of the land to attack every foe.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 617,
    "name": "Light Of Ruin",
    "type": "Fairy",
    "category": "Special",
    "power": 140,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Fires a great beam of light that also hurts the user.",
    "target": "SELECTED",
    "flags": [
      "Causes Recoil"
    ]
  },
  {
    "id": 618,
    "name": "Origin Pulse",
    "type": "Water",
    "category": "Special",
    "power": 130,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Beams of glowing blue light blast both foes.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 619,
    "name": "Precipice Blades",
    "type": "Ground",
    "category": "Physical",
    "power": 130,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Fearsome blades of stone attack both foes.",
    "target": "BOTH",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 620,
    "name": "Dragon Ascent",
    "type": "Flying",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "A strong attack but lowers the defensive stats.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 621,
    "name": "Hyperspace Fury",
    "type": "Dark",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "priority": 1,
    "effectChance": 100,
    "description": "Uses a warp hole to attack. Can't be evaded.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 622,
    "name": "Shore Up",
    "type": "Ground",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Restores the user's HP. More HP in a sandstorm.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 623,
    "name": "First Impression",
    "type": "Bug",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "priority": 3,
    "effectChance": 100,
    "description": "Hits hard and first. Only works first turn.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 624,
    "name": "Baneful Bunker",
    "type": "Poison",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 4,
    "effectChance": 0,
    "description": "Protects user and poisons foes on contact.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 625,
    "name": "Spirit Shackle",
    "type": "Ghost",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "After being hit, foes can no longer escape.",
    "target": "SELECTED",
    "flags": [
      "High Crit Rate",
      "Arrow Based"
    ]
  },
  {
    "id": 626,
    "name": "Darkest Lariat",
    "type": "Dark",
    "category": "Physical",
    "power": 95,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Swings the arms to strike It ignores stat changes.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 627,
    "name": "Sparkling Aria",
    "type": "Water",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Sings with bubbles. Cures burns on contact.",
    "target": "FOES_AND_ALLY",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 628,
    "name": "Ice Hammer",
    "type": "Ice",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Swings a fist to strike. Deals good, consistent damage.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 629,
    "name": "Floral Healing",
    "type": "Fairy",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Restores an ally's HP. Heals more on grass.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 630,
    "name": "High Horsepower",
    "type": "Ground",
    "category": "Physical",
    "power": 95,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Slams hard into the foe with its entire body.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Kick Based"
    ]
  },
  {
    "id": 631,
    "name": "Strength Sap",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Saps the foe's Attack to heal HP, then drops Attack.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 632,
    "name": "Solar Blade",
    "type": "Grass",
    "category": "Physical",
    "power": 125,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Charges first turn, then chops with a blade of light.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Weather Based"
    ]
  },
  {
    "id": 633,
    "name": "Leafage",
    "type": "Grass",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 0,
    "description": "Attacks with a flurry of small leaves.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 634,
    "name": "Spotlight",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 3,
    "effectChance": 0,
    "description": "Makes the foe attack the spotlighted Pokémon.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 635,
    "name": "Toxic Thread",
    "type": "Poison",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Attacks with a thread that poisons and drops Speed.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 636,
    "name": "Laser Focus",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Guarantees the next move will be a critical hit.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 637,
    "name": "Gear Up",
    "type": "Steel",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Boosts the attacks of those with Plus or Minus.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 638,
    "name": "Throat Chop",
    "type": "Dark",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Chops the throat to disable sound moves for 2 turns.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 639,
    "name": "Pollen Puff",
    "type": "Bug",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Explodes on foes, but restores ally's HP.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 640,
    "name": "Anchor Shot",
    "type": "Steel",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Strangles the foe with a chain. The foe can't switch.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Bullet Move"
    ]
  },
  {
    "id": 641,
    "name": "Psychic Terrain",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "The ground turns weird for 8 turns. Blocks priority.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 642,
    "name": "Lunge",
    "type": "Bug",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Lunges at the foe to lower its Attack stat.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 643,
    "name": "Fire Lash",
    "type": "Fire",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Whips the foe with fire lowering its Defense.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 644,
    "name": "Power Trip",
    "type": "Dark",
    "category": "Physical",
    "power": 20,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "It hits harder the more stat boosts the user has.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 645,
    "name": "Burn Up",
    "type": "Fire",
    "category": "Special",
    "power": 130,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Burns out the user fully removing the Fire type.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 646,
    "name": "Speed Swap",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Swaps Speed with the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 647,
    "name": "Smart Strike",
    "type": "Steel",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Hits with an accurate horn that never misses.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Horn Based"
    ]
  },
  {
    "id": 648,
    "name": "Purify",
    "type": "Poison",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Cures the foe's status to restore HP.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 649,
    "name": "Revelation Dance",
    "type": "Normal",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Dances with mystical power. Matches user's first type.",
    "target": "SELECTED",
    "flags": [
      "Dance Move"
    ]
  },
  {
    "id": 650,
    "name": "Core Enforcer",
    "type": "Dragon",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Hits with a ray that nullifies the foe's ability.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 651,
    "name": "Trop Kick",
    "type": "Grass",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "An intense kick from the tropics. Lowers Attack.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Kick Based"
    ]
  },
  {
    "id": 652,
    "name": "Instruct",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Orders the target to use its last move again.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 653,
    "name": "Beak Blast",
    "type": "Flying",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Heats up beak to attack. Burns foe on contact.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 654,
    "name": "Clanging Scales",
    "type": "Dragon",
    "category": "Special",
    "power": 110,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Makes a big noise with its scales. Drops Defense.",
    "target": "BOTH",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 655,
    "name": "Dragon Hammer",
    "type": "Dragon",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Swings its whole body like a hammer to damage.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 656,
    "name": "Brutal Swing",
    "type": "Dark",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Violently swings around to hurt everyone nearby.",
    "target": "FOES_AND_ALLY",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 657,
    "name": "Aurora Veil",
    "type": "Ice",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Weakens all attacks, but only usable with hail.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 658,
    "name": "Shell Trap",
    "type": "Fire",
    "category": "Special",
    "power": 150,
    "accuracy": 100,
    "pp": 10,
    "priority": -3,
    "effectChance": 0,
    "description": "Sets a shell trap that damages on contact.",
    "target": "DEPENDS",
    "flags": []
  },
  {
    "id": 659,
    "name": "Fleur Cannon",
    "type": "Fairy",
    "category": "Special",
    "power": 130,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "A strong ray that harshly lowers Sp. Attack.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 660,
    "name": "Psychic Fangs",
    "type": "Psychic",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Chomps with psychic fangs. Destroys any barriers.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 661,
    "name": "Stomping Tantrum",
    "type": "Ground",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Stomps around angrily. Stronger after a failure.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 662,
    "name": "Shadow Bone",
    "type": "Ghost",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "Strikes with a haunted bone. Might drop Defense.",
    "target": "SELECTED",
    "flags": [
      "Bone Based"
    ]
  },
  {
    "id": 663,
    "name": "Accelerock",
    "type": "Rock",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 0,
    "description": "Hits with a high-speed rock that always goes first.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 664,
    "name": "Liquidation",
    "type": "Water",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "Slams the foe with water. Can lower Defense.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 665,
    "name": "Prismatic Laser",
    "type": "Psychic",
    "category": "Status",
    "power": 140,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A high power laser that can't be used next turn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 666,
    "name": "Spectral Thief",
    "type": "Ghost",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Steals the target's stat boosts, then attacks.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 667,
    "name": "Sunsteel Strike",
    "type": "Steel",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "A sun-fueled strike that ignores abilities.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 668,
    "name": "Moongeist Beam",
    "type": "Ghost",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "A moon-powered beam that ignores abilities.",
    "target": "SELECTED",
    "flags": [
      "Lunar Move"
    ]
  },
  {
    "id": 669,
    "name": "Tearful Look",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 1,
    "effectChance": 0,
    "description": "The user tears up, dropping Special Attack.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 670,
    "name": "Zing Zap",
    "type": "Electric",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "An electrified impact that can cause flinching.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 671,
    "name": "Nature's Madness",
    "type": "Fairy",
    "category": "Special",
    "power": 1,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Halves the foe's HP with the power of nature.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 672,
    "name": "Multi-Attack",
    "type": "Normal",
    "category": "Status",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "An attack that changes with Memories.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 673,
    "name": "Mind Blown",
    "type": "Fire",
    "category": "Special",
    "power": 150,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 10,
    "description": "It explodes the user's head to damage everything around.",
    "target": "FOES_AND_ALLY",
    "flags": []
  },
  {
    "id": 674,
    "name": "Plasma Fists",
    "type": "Electric",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Hits with electrical fists. Normal moves become Electric.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 675,
    "name": "Photon Geyser",
    "type": "Psychic",
    "category": "Status",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "User's highest attack stat determines its category.",
    "target": "FOES_AND_ALLY",
    "flags": []
  },
  {
    "id": 676,
    "name": "Zippy Zap",
    "type": "Electric",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 15,
    "priority": 2,
    "effectChance": 0,
    "description": "Electric bursts always go first and land a critical hit.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Always Crits"
    ]
  },
  {
    "id": 677,
    "name": "Splishy Splash",
    "type": "Water",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "A huge electrified wave that may paralyze the foe.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 678,
    "name": "Floaty Fall",
    "type": "Flying",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Floats in air and dives at angle. May cause flinching.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 679,
    "name": "Pika Papow",
    "type": "Electric",
    "category": "Status",
    "power": 110,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A reliable and strong Electric type attack. Uses best offense.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 680,
    "name": "Bouncy Bubble",
    "type": "Water",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "An attack that absorbs all the damage inflicted.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 681,
    "name": "Buzzy Buzz",
    "type": "Electric",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Shoots a jolt of electricity that always paralyzes.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 682,
    "name": "Sizzly Slide",
    "type": "Fire",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "User cloaked in fire charges. Leaves the foe with a burn.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 683,
    "name": "Glitzy Glow",
    "type": "Psychic",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Telekinetic force that sets wall, lowering Sp. Atk damage.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 684,
    "name": "Baddy Bad",
    "type": "Dark",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Acting badly, attacks. Sets wall, lowering Attack damage.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 685,
    "name": "Sappy Seed",
    "type": "Grass",
    "category": "Physical",
    "power": 100,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Giant stalk scatters seeds that drain HP every turn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 686,
    "name": "Freezy Frost",
    "type": "Ice",
    "category": "Special",
    "power": 100,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Crystal from cold haze hits. Eliminates all stat changes.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 687,
    "name": "Sparkly Swirl",
    "type": "Fairy",
    "category": "Special",
    "power": 120,
    "accuracy": 85,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Wrap foe with whirlwind of scent. Heals party's status.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 688,
    "name": "Veevee Volley",
    "type": "Normal",
    "category": "Status",
    "power": 110,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A reliable and strong Normal type attack. Uses best offense.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 689,
    "name": "Double Iron Bash",
    "type": "Steel",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 30,
    "description": "The user spins and hits with its arms. May cause flinch.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 690,
    "name": "Dynamax Cannon",
    "type": "Dragon",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Fires a strong beam. Deals 2x damage to Mega foes.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 691,
    "name": "Snipe Shot",
    "type": "Water",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "The user ignores effects that draw in moves.",
    "target": "SELECTED",
    "flags": [
      "High Crit Rate",
      "Bullet Move"
    ]
  },
  {
    "id": 692,
    "name": "Jaw Lock",
    "type": "Fighting",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Prevents the user and the target from escaping.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 693,
    "name": "Stuff Cheeks",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Consumes the user's Berry, then sharply raises Def.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 694,
    "name": "No Retreat",
    "type": "Fighting",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Raises all of the user's stats but prevents escape.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 695,
    "name": "Tar Shot",
    "type": "Rock",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Lowers the foe's Speed and makes it weak to Fire.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 696,
    "name": "Magic Powder",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Magic powder changes the target into a Psychic-type.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 697,
    "name": "Dragon Darts",
    "type": "Dragon",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "The user attacks twice. Parental Bond boost.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 698,
    "name": "Teatime",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "All Pokémon have teatime and eat their Berries.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 699,
    "name": "Octolock",
    "type": "Fighting",
    "category": "Physical",
    "power": 20,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Traps the foe to lower Def and Sp. Def fall each turn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 700,
    "name": "Bolt Beak",
    "type": "Electric",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Double power if the user moves before the target.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 701,
    "name": "Fishious Rend",
    "type": "Water",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Double power if the user moves before the target.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 702,
    "name": "Court Change",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "The user swaps effects on either side of the field.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 703,
    "name": "Clangorous Soul",
    "type": "Dragon",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "The user uses some of its HP to raise all its stats.",
    "target": "USER",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 704,
    "name": "Body Press",
    "type": "Fighting",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Does more damage the higher the user's Def.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 705,
    "name": "Decorate",
    "type": "Fairy",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Strikes foes with a brush or decorates allies to buff them.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 706,
    "name": "Drum Beating",
    "type": "Grass",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Plays a drum to attack. The foe's Speed is lowered.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 707,
    "name": "Snap Trap",
    "type": "Steel",
    "category": "Physical",
    "power": 100,
    "accuracy": 85,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Snares the target in a snap trap for four to five turns.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 708,
    "name": "Pyro Ball",
    "type": "Fire",
    "category": "Physical",
    "power": 120,
    "accuracy": 90,
    "pp": 5,
    "priority": 0,
    "effectChance": 10,
    "description": "Launches a fiery ball at the target. It may cause a burn.",
    "target": "SELECTED",
    "flags": [
      "Kick Based",
      "Bullet Move"
    ]
  },
  {
    "id": 709,
    "name": "Behemoth Blade",
    "type": "Steel",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Strikes as a sword. It deals 2x damage to Dynamaxed foes.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 710,
    "name": "Behemoth Bash",
    "type": "Steel",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Does more damage the higher the user's Def.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 711,
    "name": "Aura Wheel",
    "type": "Electric",
    "category": "Physical",
    "power": 110,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Raises Speed to attack. Both Electric-and Dark-type.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 712,
    "name": "Breaking Swipe",
    "type": "Dragon",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Swings its tail to attack. Lowers the Atk of those hit.",
    "target": "BOTH",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 713,
    "name": "Branch Poke",
    "type": "Grass",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "The user pokes the target with a pointed branch.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 714,
    "name": "Overdrive",
    "type": "Electric",
    "category": "Special",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "The user twangs its guitar, causing strong vibrations.",
    "target": "BOTH",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 715,
    "name": "Apple Acid",
    "type": "Grass",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Attacks with tart apple acid to lower the foe's Sp. Def.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 716,
    "name": "Grav Apple",
    "type": "Grass",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Drops an apple from above. Lowers the foe's Defense.",
    "target": "SELECTED",
    "flags": [
      "Throw Based"
    ]
  },
  {
    "id": 717,
    "name": "Spirit Break",
    "type": "Fairy",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Attacks with spirit-breaking force. Lowers SpAtk",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 718,
    "name": "Strange Steam",
    "type": "Fairy",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Emits a strange steam to potentially confuse the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 719,
    "name": "Life Dew",
    "type": "Water",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Scatters water to restore the HP of itself and allies.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 720,
    "name": "Obstruct",
    "type": "Dark",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 4,
    "effectChance": 0,
    "description": "Protects itself, harshly lowering Def on contact.",
    "target": "USER",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 721,
    "name": "False Surrender",
    "type": "Dark",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Bows to stab the foe with hair. It never misses.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 722,
    "name": "Meteor Assault",
    "type": "Fighting",
    "category": "Physical",
    "power": 140,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Attacks with a thick leek. Can't be used next turn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 723,
    "name": "Eternabeam",
    "type": "Dragon",
    "category": "Special",
    "power": 140,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Eternatus' strongest move. The user rests next turn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 724,
    "name": "Steel Beam",
    "type": "Steel",
    "category": "Special",
    "power": 140,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Fires a beam of steel from its body. It hurts the user.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 725,
    "name": "Expanding Force",
    "type": "Psychic",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Power goes up and damages all foes on Psychic Terrain.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 726,
    "name": "Steel Roller",
    "type": "Steel",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Rolls over the opponent while destroying terrain.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Field Based"
    ]
  },
  {
    "id": 727,
    "name": "Scale Shot",
    "type": "Dragon",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Shoots scales 2 to 5 times. Ups Speed, lowers defense.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 728,
    "name": "Meteor Beam",
    "type": "Rock",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A 2-turn move that raises Sp. Attack before attacking.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 729,
    "name": "Shell Side Arm",
    "type": "Poison",
    "category": "Status",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Deals better of physical and special damage. May poison.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 730,
    "name": "Mistsplosion",
    "type": "Fairy",
    "category": "Special",
    "power": 200,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Hit everything and faint. Powers up on Misty Terrain.",
    "target": "FOES_AND_ALLY",
    "flags": []
  },
  {
    "id": 731,
    "name": "Grassy Glide",
    "type": "Grass",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Gliding on ground, hits. Goes first on Grassy Terrain.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 732,
    "name": "Rising Voltage",
    "type": "Electric",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "This move's power doubles when on Electric Terrain.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 733,
    "name": "Terrain Pulse",
    "type": "Normal",
    "category": "Special",
    "power": 50,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Type and power changes depending on the terrain.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 734,
    "name": "Skitter Smack",
    "type": "Bug",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "User skitters behind foe to attack. Lowers foe's SpAtk",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 735,
    "name": "Burning Jealousy",
    "type": "Fire",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Attacks both foes with a 50% chance to burn boosted foes.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 736,
    "name": "Lash Out",
    "type": "Dark",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Increases in damage as the user's stats are lowered",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 737,
    "name": "Poltergeist",
    "type": "Ghost",
    "category": "Physical",
    "power": 110,
    "accuracy": 90,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Control foe's item to attack. Fails if foe has no item.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 738,
    "name": "Corrosive Gas",
    "type": "Poison",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Highly acidic gas melts items held by surrounding Pokémon.",
    "target": "FOES_AND_ALLY",
    "flags": []
  },
  {
    "id": 739,
    "name": "Coaching",
    "type": "Fighting",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Properly coaches allies to up their Attack and Defense.",
    "target": "ALLY",
    "flags": []
  },
  {
    "id": 740,
    "name": "Flip Turn",
    "type": "Water",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Attacks and rushes back to switch with a party Pokémon.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 741,
    "name": "Triple Axel",
    "type": "Ice",
    "category": "Physical",
    "power": 20,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A 3-kick attack that gets more powerful with each hit.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Kick Based"
    ]
  },
  {
    "id": 742,
    "name": "Dual Wingbeat",
    "type": "Flying",
    "category": "Physical",
    "power": 45,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "User slams the target with wings and hits twice in a row.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Air/Wing Based"
    ]
  },
  {
    "id": 743,
    "name": "Scorchng Sands",
    "type": "Ground",
    "category": "Special",
    "power": 75,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Throws scorching sand at the target. May leave a burn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 744,
    "name": "Jungle Healing",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Heals HP and status of itself and allies in battle.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 745,
    "name": "Wicked Blow",
    "type": "Dark",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Mastering the Dark style, strikes with a critical hit.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Always Crits"
    ]
  },
  {
    "id": 746,
    "name": "Surging Strikes",
    "type": "Water",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Mastering the Water style, strikes with 3 critical hits.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Always Crits"
    ]
  },
  {
    "id": 747,
    "name": "Thunder Cage",
    "type": "Electric",
    "category": "Special",
    "power": 80,
    "accuracy": 90,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Traps the foe in a cage of electricity for 2 to 5 turns.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 748,
    "name": "Dragon Energy",
    "type": "Dragon",
    "category": "Special",
    "power": 150,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "The higher the user's HP the more damage caused.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 749,
    "name": "Freezing Glare",
    "type": "Psychic",
    "category": "Special",
    "power": 95,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Shoots psychic power from the eyes. May frostbite the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 750,
    "name": "Fiery Wrath",
    "type": "Dark",
    "category": "Special",
    "power": 95,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "An attack fueled by your wrath. May cause flinching.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 751,
    "name": "Thunderous Kick",
    "type": "Fighting",
    "category": "Physical",
    "power": 95,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Uses a lightning-like kick to hit. Lowers foe's Defense.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Kick Based"
    ]
  },
  {
    "id": 752,
    "name": "Glacial Lance",
    "type": "Ice",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Strikes by hurling a blizzard-cloaked icicle lance at a foe.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 753,
    "name": "Astral Barrage",
    "type": "Ghost",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Strikes by sending a frightful amount of ghosts at a foe.",
    "target": "BOTH",
    "flags": [
      "Throw Based"
    ]
  },
  {
    "id": 754,
    "name": "Eerie Spell",
    "type": "Psychic",
    "category": "Special",
    "power": 110,
    "accuracy": 80,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Attacks with psychic power. Foe's last move has 3 PP cut.",
    "target": "SELECTED",
    "flags": [
      "Sound Based",
      "Weather Based"
    ]
  },
  {
    "id": 755,
    "name": "Deathroll",
    "type": "Water",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 20,
    "description": "Does a deadly roll in water. Ignores target's stat changes.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 756,
    "name": "Excalibur",
    "type": "Steel",
    "category": "Physical",
    "power": 120,
    "accuracy": 80,
    "pp": 5,
    "priority": 0,
    "effectChance": 20,
    "description": "Double damage on Dragon-types. High critical ratio.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 757,
    "name": "Aqua Fang",
    "type": "Water",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "Has 10% flinch chance. Strong Jaw boost.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 758,
    "name": "Wave Crash",
    "type": "Water",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "A life-risking tackle that with 33% recoil damage.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil"
    ]
  },
  {
    "id": 759,
    "name": "Smite",
    "type": "Electric",
    "category": "Physical",
    "power": 120,
    "accuracy": 80,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "Attacks from above with strong electricity. Smack Down effect.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 760,
    "name": "Outburst",
    "type": "Normal",
    "category": "Special",
    "power": 250,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Severe special damage but makes the user faint.",
    "target": "FOES_AND_ALLY",
    "flags": []
  },
  {
    "id": 761,
    "name": "Seismic Fist",
    "type": "Ground",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "A ground-breaking punch. 20% chance to drop Def.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 762,
    "name": "Iron Fangs",
    "type": "Steel",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Chomps with hard fangs. Destroys any barriers.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 763,
    "name": "Shadow Fangs",
    "type": "Ghost",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "A bone-chilling bite. 10% curse chance.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 764,
    "name": "Lovely Bite",
    "type": "Fairy",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "Bites the foe with love. 10% chance to infatuate.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 765,
    "name": "Jagged Fangs",
    "type": "Rock",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "Bites aggressively. 10% chance to up Atk.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 766,
    "name": "Scorched Earth",
    "type": "Fire",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Precisely burns the ground under the foe. May burn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 767,
    "name": "Raging Fury",
    "type": "Fire",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "A rampage of 2 to 3 turns that confuses the user.",
    "target": "RANDOM",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 768,
    "name": "Plasma Pulse",
    "type": "Electric",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Double damage to foes with status problems.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 769,
    "name": "Primal Beam",
    "type": "Dragon",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "An strange beam that uses the user's Attack, may rise it.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 770,
    "name": "Draconic Fangs",
    "type": "Dragon",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "Bites with draconic fangs. May cause flinching.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 771,
    "name": "Pixie Beam",
    "type": "Fairy",
    "category": "Special",
    "power": 110,
    "accuracy": 85,
    "pp": 5,
    "priority": 0,
    "effectChance": 20,
    "description": "A powerfull magic beam 30% chance to drop user SpAtk.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 772,
    "name": "Pixie Slash",
    "type": "Fairy",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "The foe is slashed with a whimsical blade. High Crit ratio.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 773,
    "name": "Seismic Blade",
    "type": "Ground",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "The foe is slashed with a tectonic blade. High Crit ratio.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 774,
    "name": "Mountain Chunk",
    "type": "Ground",
    "category": "Physical",
    "power": 110,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 30,
    "description": "Hurls a chunk of a mountain at the opponent. Can flinch.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 775,
    "name": "Archer Shot",
    "type": "Normal",
    "category": "Physical",
    "power": 95,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Shoots a dead center arrow at the target. Archer boost.",
    "target": "SELECTED",
    "flags": [
      "Arrow Based"
    ]
  },
  {
    "id": 776,
    "name": "Frost Brand",
    "type": "Ice",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 10,
    "description": "The foe is slashed with an icy blade. May inflict frostbite.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 777,
    "name": "Frost Bolt",
    "type": "Ice",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 20,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "High Crit Rate",
      "Arrow Based"
    ]
  },
  {
    "id": 778,
    "name": "Glacier Crash",
    "type": "Ice",
    "category": "Physical",
    "power": 95,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Not done yet.",
    "target": "FOES_AND_ALLY",
    "flags": []
  },
  {
    "id": 779,
    "name": "Supersonic Shot",
    "type": "Flying",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "An arrow attack. always crits.",
    "target": "SELECTED",
    "flags": [
      "Always Crits",
      "Arrow Based"
    ]
  },
  {
    "id": 780,
    "name": "Zephyr Rush",
    "type": "Flying",
    "category": "Physical",
    "power": 100,
    "accuracy": 95,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil",
      "Air/Wing Based"
    ]
  },
  {
    "id": 781,
    "name": "Shocking Jab",
    "type": "Electric",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "Horn Based"
    ]
  },
  {
    "id": 782,
    "name": "Shocking Edge",
    "type": "Electric",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 783,
    "name": "Lightning Strike",
    "type": "Electric",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 20,
    "description": "A rapid strike with a lightning bolt, maybe raising Speed.",
    "target": "SELECTED",
    "flags": [
      "Arrow Based"
    ]
  },
  {
    "id": 784,
    "name": "Volt Bolt",
    "type": "Electric",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "Arrow Based"
    ]
  },
  {
    "id": 785,
    "name": "Kinetic Barrage",
    "type": "Psychic",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 30,
    "description": "Throws nearby objects using telekinesis. May Confuse.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 786,
    "name": "Fertile Fangs",
    "type": "Grass",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 10,
    "description": "User inserts its ingraining fangs. May apply leech seed.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 787,
    "name": "Scatter Blast",
    "type": "Ground",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 788,
    "name": "Jagged Punch",
    "type": "Rock",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 789,
    "name": "Cutsie Slap",
    "type": "Fairy",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Slaps the foe cutely. May cause infatuation.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 790,
    "name": "Fairy Spheres",
    "type": "Fairy",
    "category": "Status",
    "power": 20,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 791,
    "name": "Bramble Blast",
    "type": "Grass",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 30,
    "description": "30% chance to apply leech seed. Archer boost.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Arrow Based"
    ]
  },
  {
    "id": 792,
    "name": "Asteroid Shot",
    "type": "Rock",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Launches a asteroid onto the target. Cannot miss.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 793,
    "name": "Aqua Bash",
    "type": "Water",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "A mystical jab strikes the foe. 20% flinch chance.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Horn Based"
    ]
  },
  {
    "id": 794,
    "name": "Tectonic Fangs",
    "type": "Ground",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "User inserts its ground shaking fangs. 10% chance to flinch.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 795,
    "name": "Cupid Shot",
    "type": "Fairy",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "Arrow Based"
    ]
  },
  {
    "id": 796,
    "name": "Clay Dart",
    "type": "Ground",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "Arrow Based"
    ]
  },
  {
    "id": 797,
    "name": "Diamond Arrow",
    "type": "Rock",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "Arrow Based"
    ]
  },
  {
    "id": 798,
    "name": "Diamond Blade",
    "type": "Rock",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 799,
    "name": "Venom Bolt",
    "type": "Poison",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "High Crit Rate",
      "Arrow Based"
    ]
  },
  {
    "id": 800,
    "name": "Fumigation Bomb",
    "type": "Poison",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 801,
    "name": "Black Magic",
    "type": "Dark",
    "category": "Status",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 802,
    "name": "Flame Tongue",
    "type": "Fire",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 803,
    "name": "Blazing Arrow",
    "type": "Fire",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "High Crit Rate",
      "Arrow Based"
    ]
  },
  {
    "id": 804,
    "name": "Rocket Shot",
    "type": "Steel",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "High Crit Rate"
    ]
  },
  {
    "id": 805,
    "name": "Web Shot",
    "type": "Bug",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "High Crit Rate",
      "Arrow Based"
    ]
  },
  {
    "id": 806,
    "name": "Aura Force",
    "type": "Fighting",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "High Crit Rate"
    ]
  },
  {
    "id": 807,
    "name": "Draco Missile",
    "type": "Dragon",
    "category": "Physical",
    "power": 100,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "Arrow Based"
    ]
  },
  {
    "id": 808,
    "name": "Lotus Shower",
    "type": "Grass",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Not done yet.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 809,
    "name": "Jagged Horns",
    "type": "Rock",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Horn Based"
    ]
  },
  {
    "id": 810,
    "name": "Blood Shot",
    "type": "Dark",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Makes the target bleed with black magic.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 811,
    "name": "Flash Freeze",
    "type": "Ice",
    "category": "Status",
    "power": 0,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Drains the heat from the target, causing frostbite.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 812,
    "name": "Phantom Glove",
    "type": "Ghost",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 30,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 813,
    "name": "Homing Fletch",
    "type": "Steel",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "High Crit Rate",
      "Arrow Based"
    ]
  },
  {
    "id": 814,
    "name": "Bitter Malice",
    "type": "Ghost",
    "category": "Special",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Attacks with spine-chilling resentment. May cause frostbite.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 815,
    "name": "Infernal Parade",
    "type": "Ghost",
    "category": "Special",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 816,
    "name": "Devious Shot",
    "type": "Dark",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 50,
    "description": "Not done yet.",
    "target": "SELECTED",
    "flags": [
      "High Crit Rate",
      "Arrow Based"
    ]
  },
  {
    "id": 817,
    "name": "Starburst",
    "type": "Normal",
    "category": "Physical",
    "power": 110,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 30,
    "description": "The user crashes a large star onto the opponent. May flinch.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 818,
    "name": "Cheap Shot",
    "type": "Dark",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "The user sneaks into the shadows, then attacks.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 819,
    "name": "Torrent Fist",
    "type": "Water",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "20% chance to drop speed. Iron Fist boost.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 820,
    "name": "Star Crash",
    "type": "Fairy",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "33% recoil damage.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil"
    ]
  },
  {
    "id": 821,
    "name": "Stone Axe",
    "type": "Rock",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Deals damage and sets stealth rock. Keen edge.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 822,
    "name": "Energy Wave",
    "type": "Normal",
    "category": "Special",
    "power": 115,
    "accuracy": 90,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Deals damage.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 823,
    "name": "Fluttering Leaf",
    "type": "Grass",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Deals damage and switches.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 824,
    "name": "Headlong Rush",
    "type": "Ground",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Drops Def and SpDef.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 825,
    "name": "Revival Blessing",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 1,
    "priority": 0,
    "effectChance": 0,
    "description": "Revives a fainted teammate with 50% HP.",
    "target": "USER",
    "flags": [
      "Weather Based"
    ]
  },
  {
    "id": 826,
    "name": "Whirling Strikes",
    "type": "Flying",
    "category": "Physical",
    "power": 20,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Hits 3 times. Each hit does more damage.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Kick Based"
    ]
  },
  {
    "id": 827,
    "name": "Mind Break",
    "type": "Psychic",
    "category": "Physical",
    "power": 110,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "20% confuse chance.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 828,
    "name": "Wyrm Wind",
    "type": "Dragon",
    "category": "Special",
    "power": 25,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Hits 2-5 times. Drops SpDef, raises Speed.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 829,
    "name": "Shed Tail",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Uses 50% HP to create substitute and switch out.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 830,
    "name": "Berry Smash",
    "type": "Grass",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Deals damage. User eats their berry.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 831,
    "name": "Hydro Steam",
    "type": "Water",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "The user blasts the target with boiling-hot water.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 832,
    "name": "Boiling Flame",
    "type": "Fire",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Deals damage. Does increase damage in rain.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 833,
    "name": "Triple Arrows",
    "type": "Fighting",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 50,
    "description": "50% chance to lower Def. 30% chance to flinch. High-crit.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate",
      "Kick Based",
      "Arrow Based"
    ]
  },
  {
    "id": 834,
    "name": "Double Lariat",
    "type": "Fighting",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Hits both targets. Silences hit targets.",
    "target": "BOTH",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 835,
    "name": "Leech Blade",
    "type": "Grass",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Heals 50% damage done.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 836,
    "name": "Yggdrasil Force",
    "type": "Grass",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Lowers user's Atk and Def.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 837,
    "name": "Drain Brain",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Lowers targets SpAtk. Heals that much HP.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 838,
    "name": "Psychokinetic Slam",
    "type": "Psychic",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Deals damage. 33% recoil damage.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil"
    ]
  },
  {
    "id": 839,
    "name": "Esper Wing",
    "type": "Psychic",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Deals damage. Drains 50% hp.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Sound Based",
      "Air/Wing Based"
    ]
  },
  {
    "id": 840,
    "name": "Mortal Spin",
    "type": "Poison",
    "category": "Special",
    "power": 30,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Deals damage. Removes hazards. Poisons targets.",
    "target": "BOTH",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 841,
    "name": "Gem Missile",
    "type": "Rock",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 0,
    "description": "+1 priority.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 842,
    "name": "Rider Kick",
    "type": "Bug",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Deals damage that can't miss. Ignores target ability.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Kick Based"
    ]
  },
  {
    "id": 843,
    "name": "Aqua Cutter",
    "type": "Water",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 20,
    "description": "20% chance to bleed. High-crit.",
    "target": "SELECTED",
    "flags": [
      "High Crit Rate"
    ]
  },
  {
    "id": 844,
    "name": "Inverse Room",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Reverses type matchups for 5 turns.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 845,
    "name": "Blazing Bone",
    "type": "Fire",
    "category": "Physical",
    "power": 15,
    "accuracy": 100,
    "pp": 10,
    "priority": 1,
    "effectChance": 0,
    "description": "Hits 2-5 times. +1 priority.",
    "target": "SELECTED",
    "flags": [
      "Bone Based"
    ]
  },
  {
    "id": 846,
    "name": "Karma",
    "type": "Poison",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Raises SpAtk and SpDef. Lowers Speed.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 847,
    "name": "Chilling Water",
    "type": "Water",
    "category": "Special",
    "power": 75,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Shoots ice-cold water at the foe. May cause frostbite.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 848,
    "name": "Ghastly Echo",
    "type": "Ghost",
    "category": "Special",
    "power": 20,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Deals damage and switches out, empowring the ally.",
    "target": "SELECTED",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 849,
    "name": "Chilly Reception",
    "type": "Ice",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Sets hail and switches.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 850,
    "name": "Ice Spinner",
    "type": "Ice",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Deals damage and removes terrain.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Field Based"
    ]
  },
  {
    "id": 851,
    "name": "Tidy Up",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Removes hazards. Boosts Atk and Speed.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 852,
    "name": "Population Bomb",
    "type": "Normal",
    "category": "Physical",
    "power": 20,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Hits 10 times.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 853,
    "name": "Raging Souls",
    "type": "Ghost",
    "category": "Special",
    "power": 130,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Sharply lowers user's SpAtk.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 854,
    "name": "Twin Beam",
    "type": "Psychic",
    "category": "Special",
    "power": 45,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Hits twice.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 855,
    "name": "Requiem",
    "type": "Ghost",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "10% chance to curse.",
    "target": "SELECTED",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 856,
    "name": "Armor Cannon",
    "type": "Fire",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Lowers user's Atk and Def.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 857,
    "name": "Bitter Blade",
    "type": "Fire",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Heals 50% damage done.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 858,
    "name": "Soil Drain",
    "type": "Ground",
    "category": "Special",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Heals 50% damage done.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 859,
    "name": "Gigaton Hammer",
    "type": "Steel",
    "category": "Physical",
    "power": 140,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Super effective vs Steel. Can't be used twice in a row.",
    "target": "SELECTED",
    "flags": [
      "Hammer Based"
    ]
  },
  {
    "id": 860,
    "name": "Triple Dive",
    "type": "Water",
    "category": "Physical",
    "power": 20,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Hits 3 times.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Field Based"
    ]
  },
  {
    "id": 861,
    "name": "Jet Punch",
    "type": "Water",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "priority": 1,
    "effectChance": 0,
    "description": "+1 priority.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 862,
    "name": "Rage Fist",
    "type": "Ghost",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "+20 base power per time damaged.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 863,
    "name": "Wicked Torque",
    "type": "Dark",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "10% chance to sleep.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 864,
    "name": "Blazing Torque",
    "type": "Fire",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 30,
    "description": "30% chance to burn.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 865,
    "name": "Noxious Torque",
    "type": "Poison",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 30,
    "description": "30% chance to poison.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 866,
    "name": "Magical Torque",
    "type": "Fairy",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 30,
    "description": "30% chance to confuse.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 867,
    "name": "Combat Torque",
    "type": "Fighting",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 30,
    "description": "30% chance to paralyze",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 868,
    "name": "Kowtow Cleave",
    "type": "Dark",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Can't miss. High-crit.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 869,
    "name": "Flower Trick",
    "type": "Grass",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Can't miss. Always crits.",
    "target": "SELECTED",
    "flags": [
      "Always Crits"
    ]
  },
  {
    "id": 870,
    "name": "Aqua Step",
    "type": "Water",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Deals damage. Raises speed.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Dance Move"
    ]
  },
  {
    "id": 871,
    "name": "Torch Song",
    "type": "Fire",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Deals damage. Raises SpAtk.",
    "target": "SELECTED",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 872,
    "name": "Glaive Rush",
    "type": "Dragon",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Deals damage. User takes double damage for rest of turn.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 873,
    "name": "Silk Trap",
    "type": "Bug",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 4,
    "effectChance": 0,
    "description": "The user spins a silken trap protects and lowers target speed",
    "target": "USER",
    "flags": []
  },
  {
    "id": 874,
    "name": "Last Respects",
    "type": "Ghost",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "An avenging attack empowered by lost allies.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 875,
    "name": "Lumina Crash",
    "type": "Psychic",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Lowers SpDef with a peculiar light.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 876,
    "name": "Order Up",
    "type": "Dragon",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "The user attacks with elegant poise Boosts stat with Tatsugiri.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 877,
    "name": "Spicy Extract",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "A spicy extract sharply raises Atk and lowers Def.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 878,
    "name": "Spin Out",
    "type": "Steel",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "The user spins furiously by straining its legs. Lowers speed",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 879,
    "name": "Salt Cure",
    "type": "Rock",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "The user salt cures the target, inflicting damage every turn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 880,
    "name": "Doodle",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Copies the foe's ability to the user and its ally.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 881,
    "name": "Fillet Away",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "The user sharply boosts stats using its own HP.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 882,
    "name": "Raging Bull",
    "type": "Normal",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Smashes barriers like a raging bull.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 883,
    "name": "Make It Rain",
    "type": "Steel",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "The user attacks by throwing out a mass of coins Lower's user SPA",
    "target": "BOTH",
    "flags": [
      "Throw Based"
    ]
  },
  {
    "id": 884,
    "name": "Psyblade",
    "type": "Psychic",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "The user rends the target with an ethereal blade.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate",
      "Horn Based"
    ]
  },
  {
    "id": 885,
    "name": "Ruination",
    "type": "Dark",
    "category": "Special",
    "power": 1,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "The user summons a ruinous disaster that cuts HP in half.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 886,
    "name": "Collision Course",
    "type": "Fighting",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Causes an ancient explosion. Deals more damage on weakness.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 887,
    "name": "Electro Drift",
    "type": "Electric",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Attacks with future power. Deals more damage on weakness.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 888,
    "name": "Pounce",
    "type": "Bug",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "The user pounces on the target, lowering their Speed.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 889,
    "name": "Trailblaze",
    "type": "Grass",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Deals damage and boosts the user's Speed stat.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 890,
    "name": "Hyper Drill",
    "type": "Normal",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Spins and pierces the target Hits through protect.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Horn Based",
      "Drill Based"
    ]
  },
  {
    "id": 891,
    "name": "Double Shock",
    "type": "Electric",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Unleashes two strong shocks, then loses the Electric-type.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 892,
    "name": "Comeuppance",
    "type": "Dark",
    "category": "Physical",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": -5,
    "effectChance": 0,
    "description": "Retaliates against an attacker with great force.",
    "target": "DEPENDS",
    "flags": []
  },
  {
    "id": 893,
    "name": "Blood Moon",
    "type": "Normal",
    "category": "Special",
    "power": 140,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "The user unleashes the spirit from a full red moon.",
    "target": "SELECTED",
    "flags": [
      "Lunar Move"
    ]
  },
  {
    "id": 894,
    "name": "Axe Kick",
    "type": "Dark",
    "category": "Physical",
    "power": 120,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 30,
    "description": "An all-in, reckless kick that might confuse the foe.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil",
      "Kick Based"
    ]
  },
  {
    "id": 895,
    "name": "Barb Barrage",
    "type": "Poison",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "The user launches countless toxic barbs 30% chance to poison",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 896,
    "name": "Smashin' Realities",
    "type": "Dark",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 5,
    "priority": -3,
    "effectChance": 0,
    "description": "smashes the realities around it. Removes weather and terrain",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 897,
    "name": "Creeping Thorns",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Thorns surround the foe. Hurts foes on switch in.",
    "target": "OPPONENTS_FIELD",
    "flags": []
  },
  {
    "id": 898,
    "name": "Matcha Gotcha",
    "type": "Grass",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Fires a blast of tea. May burn and heals 50% dmg dealt.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 899,
    "name": "Syrup Bomb",
    "type": "Grass",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "An explosion of sugary syrup slows the foe over 3 turns.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 900,
    "name": "Ivy Cudgel",
    "type": "Grass",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Strikes the foe with an ivy-wrapped cudgel.",
    "target": "SELECTED",
    "flags": [
      "High Crit Rate",
      "Hammer Based"
    ]
  },
  {
    "id": 901,
    "name": "Electro Shot",
    "type": "Electric",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "gathers electricity for a high-voltage shot. +1 SPA",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 902,
    "name": "Fickle Beam",
    "type": "Dragon",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 30,
    "description": "Shoots a strange beam of light that might deal double damage.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 903,
    "name": "Burning Bulwark",
    "type": "Fire",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 4,
    "effectChance": 0,
    "description": "The user's intensely hot fur protects from attacks.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 904,
    "name": "Thunderclap",
    "type": "Electric",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 5,
    "priority": 1,
    "effectChance": 0,
    "description": "Preempts the foe's attack with a flash of lightning.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 905,
    "name": "Tachyon Cutter",
    "type": "Steel",
    "category": "Status",
    "power": 50,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Launches particle blades at the target twice in a row.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 906,
    "name": "Hard Press",
    "type": "Steel",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Crushes quicker foes, nullifying their ability.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 907,
    "name": "Dragon Cheer",
    "type": "Dragon",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Raises crit by one stage for all allies. +2 if DRAGON",
    "target": "USER",
    "flags": []
  },
  {
    "id": 908,
    "name": "Alluring Voice",
    "type": "Fairy",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Attacks the target using its angelic voice. May confuse.",
    "target": "SELECTED",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 909,
    "name": "Mighty Cleave",
    "type": "Rock",
    "category": "Physical",
    "power": 95,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Wields a light blade. Hits through protect.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 910,
    "name": "Temper Flare",
    "type": "Fire",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Attacks desperately, Doubles dmg if it missed the previous turn",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 911,
    "name": "Supercell Slam",
    "type": "Electric",
    "category": "Physical",
    "power": 100,
    "accuracy": 95,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Tackles with its shock body. Hurts on miss.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil"
    ]
  },
  {
    "id": 912,
    "name": "Psychic Noise",
    "type": "Psychic",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 100,
    "description": "Attacks with sound waves. Target can't heal.",
    "target": "SELECTED",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 913,
    "name": "Upper Hand",
    "type": "Fighting",
    "category": "Physical",
    "power": 65,
    "accuracy": 100,
    "pp": 15,
    "priority": 3,
    "effectChance": 100,
    "description": "Deals damage and flinches if the target uses a prio. move.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 914,
    "name": "Malignant Chain",
    "type": "Poison",
    "category": "Status",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 50,
    "description": "The user pours toxins into the target. Badly poisons the target",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 915,
    "name": "Lunar Blessing",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Heals HP and status of itself and allies in battle.",
    "target": "USER",
    "flags": [
      "Lunar Move"
    ]
  },
  {
    "id": 916,
    "name": "Chloroblast",
    "type": "Grass",
    "category": "Special",
    "power": 150,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Deal powerful damage. Take 50% max HP damage.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 917,
    "name": "Psyshield Bash",
    "type": "Psychic",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Deals damage. Raises Defense by 1 stage.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Horn Based"
    ]
  },
  {
    "id": 918,
    "name": "Ceaseless Edge",
    "type": "Dark",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Deals damage. Applies spikes.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 919,
    "name": "Victory Dance",
    "type": "Fighting",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Raises Attack, Defense, and Speed by 1 stage.",
    "target": "USER",
    "flags": [
      "Dance Move"
    ]
  },
  {
    "id": 920,
    "name": "Bleakwind Storm",
    "type": "Flying",
    "category": "Status",
    "power": 100,
    "accuracy": 90,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Attacks with savage, roaring winds. Sets tailwind.",
    "target": "BOTH",
    "flags": [
      "Weather Based",
      "Air/Wing Based"
    ]
  },
  {
    "id": 921,
    "name": "Wildbolt Storm",
    "type": "Electric",
    "category": "Status",
    "power": 100,
    "accuracy": 90,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Savagely attacks the foe with a thunderous tempest. Sets rain.",
    "target": "BOTH",
    "flags": [
      "Weather Based",
      "Air/Wing Based"
    ]
  },
  {
    "id": 922,
    "name": "Sandsear Storm",
    "type": "Ground",
    "category": "Status",
    "power": 100,
    "accuracy": 90,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Attacks with searing winds and hot sand. Sets sandstorm.",
    "target": "BOTH",
    "flags": [
      "Weather Based",
      "Air/Wing Based"
    ]
  },
  {
    "id": 923,
    "name": "Springtide Storm",
    "type": "Fairy",
    "category": "Status",
    "power": 100,
    "accuracy": 90,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Attacks with winds of love and hate. Sets fairy terrain.",
    "target": "BOTH",
    "flags": [
      "Weather Based",
      "Air/Wing Based"
    ]
  },
  {
    "id": 924,
    "name": "Dire Claw",
    "type": "Poison",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 50,
    "description": "Slices the foe. Might paralyze, poison, or bleed.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 925,
    "name": "Shelter",
    "type": "Steel",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Sharply raises the Defense of the user and their partner.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 926,
    "name": "Wild Swing",
    "type": "Normal",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": -6,
    "effectChance": 0,
    "description": "Takes a mighty swing that forces the foe to retreat.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 927,
    "name": "Femur Breaker",
    "type": "Electric",
    "category": "Physical",
    "power": 120,
    "accuracy": 70,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "The foe is struck fearsomely on the legs. Paralyzes the target.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 928,
    "name": "Squeaky Hammer",
    "type": "Fairy",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 20,
    "description": "The user hits the opponent with an cute sounding attack.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 929,
    "name": "Primitive Strike",
    "type": "Ground",
    "category": "Physical",
    "power": 120,
    "accuracy": 95,
    "pp": 5,
    "priority": -2,
    "effectChance": 0,
    "description": "A slow but mighty strike from the ancient past.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 930,
    "name": "Smashing Pumpkins",
    "type": "Grass",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "Smashes the foe with a seed-filled pumpkin.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 931,
    "name": "Airborne Slam",
    "type": "Normal",
    "category": "Physical",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Slams the user, always aiming for the head. 20% chance to confuse.",
    "target": "SELECTED",
    "flags": [
      "Hammer Based"
    ]
  },
  {
    "id": 932,
    "name": "Spine Breaker",
    "type": "Rock",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "The foe is struck fearsomely on the back. 30% chance to paralyze.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 933,
    "name": "Crackle Slam",
    "type": "Electric",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Strikes with a conductive hammer. Super-effective vs Steel.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 934,
    "name": "Squall Hammer",
    "type": "Flying",
    "category": "Physical",
    "power": 95,
    "accuracy": 100,
    "pp": 10,
    "priority": -1,
    "effectChance": 50,
    "description": "Hammers the foe with winds that might remove hazards.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 935,
    "name": "Megaton Hammer",
    "type": "Fighting",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A devistating blow delivered with a heavy weapon.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 936,
    "name": "Battering Ram",
    "type": "Dragon",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Charges its whole body forwards with the force of a hammer.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 937,
    "name": "Pitfall",
    "type": "Ground",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 30,
    "description": "An overhead strike that attempts to bury the opponent.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 938,
    "name": "Viral Strike",
    "type": "Poison",
    "category": "Physical",
    "power": 110,
    "accuracy": 90,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Slams the foe and transfers the user's status.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 939,
    "name": "Shadow Hammer",
    "type": "Ghost",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "The user forms a part of their body into a hammer and strikes.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil",
      "Hammer Based"
    ]
  },
  {
    "id": 940,
    "name": "Bonk",
    "type": "Fairy",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 50,
    "description": "Strikes the foe on the head, possibly causing drowsiness.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 941,
    "name": "Molten Strike",
    "type": "Fire",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Slams the foe like a molten hammer, but lowers Speed.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 942,
    "name": "Mirage Slam",
    "type": "Psychic",
    "category": "Physical",
    "power": 120,
    "accuracy": 85,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A psychedelic slam that hits again in the Future.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 943,
    "name": "Earthsplitter",
    "type": "Steel",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 50,
    "description": "A might slam that can lower defense.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 944,
    "name": "Beetle Bash",
    "type": "Bug",
    "category": "Physical",
    "power": 120,
    "accuracy": 90,
    "pp": 5,
    "priority": 0,
    "effectChance": 30,
    "description": "Attacks with a beetle-like hammer. May confuse.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 945,
    "name": "Pebble Shower",
    "type": "Rock",
    "category": "Special",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "20% chance to flinch. Hits both targets.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 946,
    "name": "Rapid River",
    "type": "Water",
    "category": "Physical",
    "power": 45,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "Hits twice. Mega Launcher boost.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 947,
    "name": "Toxic Needles",
    "type": "Poison",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Hits 2-5 times. 10% chance to poison.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 948,
    "name": "Smolder Bash",
    "type": "Fire",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "A scorching jab that has a 10% chance to burn.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Horn Based"
    ]
  },
  {
    "id": 949,
    "name": "Beatdown",
    "type": "Dark",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Hits 2-5 times with an attack flurry.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 950,
    "name": "Eerie Fog",
    "type": "Ghost",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "An unnatural fog descends, draining stat boosts.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 951,
    "name": "Mystic Dance",
    "type": "Dragon",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Not implemented.",
    "target": "USER",
    "flags": [
      "Dance Move"
    ]
  },
  {
    "id": 952,
    "name": "Relentless Clobber",
    "type": "Dark",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Hits 2-5 times with an attack flurry.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 953,
    "name": "Popping Mayhem",
    "type": "Fire",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 10,
    "description": "Hits 2-5 times and can burn.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 954,
    "name": "Kilobite",
    "type": "Steel",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Rushes forward and bites the foe's weak spot.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 955,
    "name": "Tangling Husk",
    "type": "Grass",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 4,
    "effectChance": 0,
    "description": "Slows attackers while avoiding damage from non-Fire moves.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 956,
    "name": "Rip and Tear",
    "type": "Dark",
    "category": "Physical",
    "power": 110,
    "accuracy": 90,
    "pp": 5,
    "priority": 0,
    "effectChance": 50,
    "description": "The user tears into the foe with its fangs.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 957,
    "name": "Bravado",
    "type": "Normal",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Doubles damage if burned, paralyzed, or poisoned.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 958,
    "name": "Terror Charge",
    "type": "Dark",
    "category": "Physical",
    "power": 65,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 50,
    "description": "A frightening headbutt that may bleed or fear.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 959,
    "name": "Terror Locks",
    "type": "Ghost",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Cut the foe with long, black hair.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 960,
    "name": "Dream Invasion",
    "type": "Normal",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 10,
    "description": "Strikes through dreams, hitting sleeping foes hard.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 961,
    "name": "Tera Starstorm",
    "type": "Normal",
    "category": "Status",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Strikes both foes with a rain of crystals.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 962,
    "name": "Sparkling Barrage",
    "type": "Psychic",
    "category": "Physical",
    "power": 30,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Hits 3 Times with light rays.",
    "target": "SELECTED",
    "flags": [
      "Arrow Based"
    ]
  },
  {
    "id": 963,
    "name": "Spectral Serenade",
    "type": "Ghost",
    "category": "Status",
    "power": 130,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Not Implemented.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 964,
    "name": "Merculight",
    "type": "Electric",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 4,
    "effectChance": 0,
    "description": "Evades attacks and paralyzes the attacker.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 965,
    "name": "Big Bang",
    "type": "Normal",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Does Damage. Small burn chance.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 966,
    "name": "Spectral Flame",
    "type": "Ghost",
    "category": "Status",
    "power": 0,
    "accuracy": 85,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Emits a flame that moves as if alive and inflicts burn.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 967,
    "name": "Trepidation",
    "type": "Poison",
    "category": "Special",
    "power": 20,
    "accuracy": 90,
    "pp": 20,
    "priority": 0,
    "effectChance": 100,
    "description": "The foe falls into despair and misses all Psychic moves.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 968,
    "name": "Astral Hand",
    "type": "Psychic",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Projects a fist to strike the foe.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 969,
    "name": "Fetch",
    "type": "Normal",
    "category": "Physical",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "The user runs off the field in search of its lost item.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 970,
    "name": "Transmute",
    "type": "Psychic",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Strikes the foe, remaking the user's item on KO.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 971,
    "name": "Clear Skies",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Clears the weather and prevents new weather.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 972,
    "name": "Ready or Not",
    "type": "Normal",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Hides on the first turn and then surprises the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 973,
    "name": "Giant Gale",
    "type": "Flying",
    "category": "Special",
    "power": 110,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "Strikes the foe with a mighty gale, but lowers Speed.",
    "target": "SELECTED",
    "flags": [
      "Air/Wing Based"
    ]
  },
  {
    "id": 974,
    "name": "Vexing Void",
    "type": "Dark",
    "category": "Special",
    "power": 110,
    "accuracy": 85,
    "pp": 5,
    "priority": 0,
    "effectChance": 30,
    "description": "A terrifying void engulfs the foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 975,
    "name": "Eclipse",
    "type": "Dark",
    "category": "Special",
    "power": 130,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "The darkness within erupts from the user for heavy damage.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 976,
    "name": "Take Flight",
    "type": "Flying",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Blasts the foe with wind and takes to the sky.",
    "target": "SELECTED",
    "flags": [
      "Air/Wing Based"
    ]
  },
  {
    "id": 977,
    "name": "Caltrops",
    "type": "Steel",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Spreads dangerous spikes that inflict bleeding.",
    "target": "OPPONENTS_FIELD",
    "flags": []
  },
  {
    "id": 978,
    "name": "Take Heart",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Steadies itself, healing its status and boosting Special.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 979,
    "name": "Safe Passage",
    "type": "Normal",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Guides an ally onto the field, shielding them from harm.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 980,
    "name": "Esper Waltz",
    "type": "Psychic",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 50,
    "description": "A mesmerizing waltz that may raise Special Attack.",
    "target": "SELECTED",
    "flags": [
      "Dance Move"
    ]
  },
  {
    "id": 981,
    "name": "Zap Jive",
    "type": "Electric",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 50,
    "description": "An electrifying dance that may raise Speed.",
    "target": "SELECTED",
    "flags": [
      "Dance Move"
    ]
  },
  {
    "id": 982,
    "name": "Hex Trot",
    "type": "Ghost",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 50,
    "description": "A lively yet haunting dance that may raise Speed.",
    "target": "SELECTED",
    "flags": [
      "Dance Move"
    ]
  },
  {
    "id": 983,
    "name": "Mountain Gale",
    "type": "Ice",
    "category": "Physical",
    "power": 100,
    "accuracy": 85,
    "pp": 10,
    "priority": 0,
    "effectChance": 30,
    "description": "A bone chilling wind buffets foes. May flinch.",
    "target": "BOTH",
    "flags": [
      "Air/Wing Based"
    ]
  },
  {
    "id": 984,
    "name": "Bad Egg",
    "type": "Poison",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Throws an egg filled with toxins. Poisons on hit.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 985,
    "name": "Mystical Power",
    "type": "Psychic",
    "category": "Status",
    "power": 70,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Strikes with a strange power that empowers the user.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 986,
    "name": "Dragon Jab",
    "type": "Dragon",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Jabs with a horn. can bleed on hit.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Horn Based"
    ]
  },
  {
    "id": 987,
    "name": "Icicle Impale",
    "type": "Ice",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "Jabs with a horn. May lower defense.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Horn Based"
    ]
  },
  {
    "id": 988,
    "name": "Toxic Plunge",
    "type": "Poison",
    "category": "Physical",
    "power": 110,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Dives into a pool of poison then strikes on the next turn.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 989,
    "name": "Showtime",
    "type": "Psychic",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Sets the stage with a Magic Room then bows out.",
    "target": "USER",
    "flags": []
  },
  {
    "id": 990,
    "name": "Banished Power",
    "type": "Dark",
    "category": "Status",
    "power": 70,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 100,
    "description": "Strikes with a forbidden power that empowers the user.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 991,
    "name": "Triple Tremor",
    "type": "Ground",
    "category": "Physical",
    "power": 20,
    "accuracy": 90,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Strikes with three intensifying shockwaves.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Kick Based"
    ]
  },
  {
    "id": 992,
    "name": "Fire Glaive",
    "type": "Fire",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "The user strikes with a white hot horn.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Horn Based"
    ]
  },
  {
    "id": 993,
    "name": "Depletion Beam",
    "type": "Dragon",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Attacks with metallic power. Foe's last move has 3 PP cut.",
    "target": "SELECTED",
    "flags": [
      "Weather Based"
    ]
  },
  {
    "id": 994,
    "name": "One-Inch Punch",
    "type": "Fighting",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Picks a weak spot and then strikes with immense force.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate"
    ]
  },
  {
    "id": 995,
    "name": "Berserker Horn",
    "type": "Fighting",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "Spins its body like a drill. High critical-hit ratio.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "High Crit Rate",
      "Horn Based",
      "Drill Based"
    ]
  },
  {
    "id": 996,
    "name": "Oni Fist",
    "type": "Dark",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "An unavoidable punch that is thrown from shadows.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 997,
    "name": "Insect Impact",
    "type": "Bug",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "A punch that may drop the target's defense stat.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 998,
    "name": "Lightning Bullet",
    "type": "Electric",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "Shoots a powerful energy projectile that may paralyze.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 999,
    "name": "Metallic Melody",
    "type": "Steel",
    "category": "Special",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Hits the body rhythmically to damage the opponent with sound.",
    "target": "BOTH",
    "flags": [
      "Sound Based"
    ]
  },
  {
    "id": 1000,
    "name": "Blue Moon",
    "type": "Ice",
    "category": "Special",
    "power": 130,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "The user unleashes the spirit from a full blue moon.",
    "target": "SELECTED",
    "flags": [
      "Lunar Move"
    ]
  },
  {
    "id": 1001,
    "name": "Five-Star Fury",
    "type": "Bug",
    "category": "Physical",
    "power": 15,
    "accuracy": 100,
    "pp": 10,
    "priority": 1,
    "effectChance": 0,
    "description": "Repeatedly punches the foe 2 to 5 times. +1 priority.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 1002,
    "name": "Tsunami Hammer",
    "type": "Water",
    "category": "Physical",
    "power": 125,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Super effective vs Water. Can't be used twice in a row.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Hammer Based"
    ]
  },
  {
    "id": 1003,
    "name": "Septic Switch",
    "type": "Poison",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "Supress abilities then switch.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 1004,
    "name": "Waterlog",
    "type": "Water",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 15,
    "priority": 3,
    "effectChance": 20,
    "description": "Target moves last and may be drenched.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 1005,
    "name": "Incite",
    "type": "Dark",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Adds dark type and enrages foe.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 1006,
    "name": "Jetstream Burst",
    "type": "Flying",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Strikes by using flurries of wind.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 1007,
    "name": "Sky Quake",
    "type": "Flying",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Strikes with harsh winds.",
    "target": "BOTH",
    "flags": []
  },
  {
    "id": 1008,
    "name": "Toxic Terrain",
    "type": "Poison",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Boosts Poison and damages mons for 8 turns.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 1009,
    "name": "Sunstrike (N)",
    "type": "Fire",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "priority": 1,
    "effectChance": 0,
    "description": "Strikes with harsh winds.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 1010,
    "name": "Tempest Storm (N)",
    "type": "Electric",
    "category": "Status",
    "power": 0,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Sets a thundershock storm.",
    "target": "ALL_BATTLERS",
    "flags": []
  },
  {
    "id": 1011,
    "name": "Prism Blast",
    "type": "Rock",
    "category": "Special",
    "power": 95,
    "accuracy": 90,
    "pp": 5,
    "priority": 0,
    "effectChance": 10,
    "description": "Deals damage, lowers accuracy, and may confuse.",
    "target": "SELECTED",
    "flags": [
      "Bullet Move"
    ]
  },
  {
    "id": 1012,
    "name": "Seismic Slam",
    "type": "Ground",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Deals damage. 33% recoil damage.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Causes Recoil"
    ]
  },
  {
    "id": 1013,
    "name": "Chiller",
    "type": "Ice",
    "category": "Physical",
    "power": 30,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 10,
    "description": "Hits 3 times with snowballs.",
    "target": "SELECTED",
    "flags": [
      "Throw Based"
    ]
  },
  {
    "id": 1014,
    "name": "Spread Bomb",
    "type": "Fire",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "Hits everyone else. 30% Burn chance.",
    "target": "FOES_AND_ALLY",
    "flags": []
  },
  {
    "id": 1015,
    "name": "Ball Toss",
    "type": "Normal",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "A ball attack. 20% flinch.",
    "target": "SELECTED",
    "flags": [
      "Throw Based"
    ]
  },
  {
    "id": 1016,
    "name": "Party Favors",
    "type": "Fairy",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "Damages the foe and heals allies.",
    "target": "SELECTED",
    "flags": [
      "Throw Based"
    ]
  },
  {
    "id": 1017,
    "name": "Shot Put",
    "type": "Steel",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "A ball attack. 30% speed drop.",
    "target": "SELECTED",
    "flags": [
      "Throw Based"
    ]
  },
  {
    "id": 1018,
    "name": "Block Dropper",
    "type": "Ground",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "A ball attack. 20% flinch.",
    "target": "SELECTED",
    "flags": [
      "Throw Based"
    ]
  },
  {
    "id": 1019,
    "name": "Saber Slashes",
    "type": "Fire",
    "category": "Physical",
    "power": 35,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A ball attack. 20% flinch.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 1020,
    "name": "Dragon Dash",
    "type": "Dragon",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 20,
    "priority": 1,
    "effectChance": 0,
    "description": "+1 priority attack.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 1021,
    "name": "Pocket Sand",
    "type": "Ground",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 20,
    "priority": 0,
    "effectChance": 0,
    "description": "+1 priority, 10% acc drop.",
    "target": "SELECTED",
    "flags": [
      "Throw Based"
    ]
  },
  {
    "id": 1022,
    "name": "Concoction",
    "type": "Grass",
    "category": "Physical",
    "power": 30,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Damages and uses a berry.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 1023,
    "name": "Hacksaw",
    "type": "Steel",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 0,
    "description": "Super effective vs Steel.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 1024,
    "name": "Godspeed",
    "type": "Flying",
    "category": "Physical",
    "power": 65,
    "accuracy": 100,
    "pp": 5,
    "priority": 2,
    "effectChance": 0,
    "description": "Super effective vs Steel.",
    "target": "SELECTED",
    "flags": [
      "Air/Wing Based"
    ]
  },
  {
    "id": 1025,
    "name": "Psycho Wave",
    "type": "Psychic",
    "category": "Special",
    "power": 150,
    "accuracy": 85,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "A life-risking energy with 50% recoil.",
    "target": "SELECTED",
    "flags": [
      "Causes Recoil"
    ]
  },
  {
    "id": 1026,
    "name": "Atomic Fire",
    "type": "Fire",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 0,
    "description": "A life-risking energy with 50% recoil.",
    "target": "SELECTED",
    "flags": [
      "Causes Recoil"
    ]
  },
  {
    "id": 1027,
    "name": "Rain Flush",
    "type": "Water",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 100,
    "description": "A powerful rain attack. Lowers the user's defenses.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 1028,
    "name": "Ice Wall",
    "type": "Ice",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 5,
    "priority": 0,
    "effectChance": 0,
    "description": "Sets reflect with ice.",
    "target": "SELECTED",
    "flags": []
  },
  {
    "id": 1029,
    "name": "Obscured Shot",
    "type": "Dark",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 5,
    "priority": 1,
    "effectChance": 0,
    "description": "Strikes first if the foe is preparing an attack.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact"
    ]
  },
  {
    "id": 1030,
    "name": "Blitz Arrow",
    "type": "Fighting",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "priority": 0,
    "effectChance": 20,
    "description": "20% flinch chance. arrow based.",
    "target": "SELECTED",
    "flags": [
      "Arrow Based"
    ]
  },
  {
    "id": 1031,
    "name": "Rumble Kick",
    "type": "Rock",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "priority": 0,
    "effectChance": 30,
    "description": "May down attack. Striker.",
    "target": "SELECTED",
    "flags": [
      "Makes Contact",
      "Kick Based"
    ]
  }
];

// Buscar movimiento por nombre
export function findMoveByName(name: string): Move | undefined {
  return MOVES_DATA.find(m => m.name.toLowerCase() === name.toLowerCase());
}

// Buscar movimiento por ID
export function findMoveById(id: number): Move | undefined {
  return MOVES_DATA.find(m => m.id === id);
}

// Filtrar movimientos por tipo
export function filterMovesByType(type: string): Move[] {
  return MOVES_DATA.filter(m => m.type === type);
}

// Filtrar movimientos por categoría
export function filterMovesByCategory(category: "Physical" | "Special" | "Status"): Move[] {
  return MOVES_DATA.filter(m => m.category === category);
}
