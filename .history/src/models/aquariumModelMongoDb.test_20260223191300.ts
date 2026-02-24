import * as model from "./aquariumModelMongoDb.js";

const pokemonData: model.Pokemon[] = [
  { name: "Bulbasaur", type: "Grass" },
  { name: "Charmander", type: "Fire" },
  { name: "Squirtle", type: "Water" },
  { name: "Pikachu", type: "Electric" },
  { name: "Pidgeotto", type: "Psychic" },
  { name: "Koffing", type: "Normal" },
];

/** Since a Pokemon can only be added to the DB once, we have to splice from the array. */
const generatePokemonData = () =>
  pokemonData.splice(Math.floor(Math.random() * pokemonData.length), 1)[0];

// addpokemon
test("addPokemonInternalSuccessCase1", async () => {});

test("addPokemonValidSuccessCase1", async () => {});
test("addPokemonValidFailCase1", async () => {});
test("addPokemonValidFailCase2", async () => {});

// replace pokemon
test("ReplacePokemonSuccessCase", async () => {});
//invalid ogName
test("ReplacePokemonFailCase1", async () => {});
//invalid newname
test("ReplacePokemonFailCase2", async () => {});
//invalid newtype
test("ReplacePokemonFailCase3", async () => {});

//find a pokemon
test("findByNameSuccessCase", async () => {});
test("findByNameFailCase", async () => {});

//deletepokemon
test("deletePokemonSuccessCase", async () => {});
//invalid type
test("deletePokemonFailCase1", async () => {});
//invalid name
test("deletePokemonFailCase2", async () => {});
