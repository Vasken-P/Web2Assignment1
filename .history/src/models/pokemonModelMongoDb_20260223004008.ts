import { MongoError, Db, MongoClient, Collection } from "mongodb";
import type { Decimal128, Document, Double } from "mongodb";
import { isValid } from "./validateUtils.js";
import { DatabaseError } from "./DatabaseError.js";
import { InvalidInputError } from "./InvalidInputError.js";
import _default from "validator";

let client: MongoClient;
let pokemonsCollection: Collection<Aquarium> | undefined;
const dbName: string = "aquarium_db";

interface Aquarium {
  tank_name: string;
  fishes: {
    name: string;
    species: string;
  }[];
  decoration: {
    name: string;
    color: string;
  };
  water_filter: string;

  tank_size: number;
  tank_quality: number;

  ph_level: number;
  co2_level: number;
  temperature: number;

  light_type: string;
  nitrate_concentration: number;
  water_changes: number;
}

/**
 * Connect up to the online MongoDb database with the name stored in dbName
 */
/**
 * Connect up to the online MongoDb database with the name stored in dbName
 */
async function initialize(): Promise<void> {
  try {
    const url = `${process.env.URL_PRE}${process.env.MONGODB_PWD}${process.env.URL_POST}`;
    client = new MongoClient(url); // store connected client for use while the app is running
    await client.connect();
    console.log("Connected to MongoDb");
    const db: Db = client.db(dbName);
    pokemonsCollection = db.collection("pokemons"); // convenient access to collection
  } catch (err) {
    if (err instanceof MongoError) {
      console.error("MongoDB connection failed:", err.message);
    } else {
      console.error("Unexpected error:", err);
    }
  }
}

/**
 * adds pokemon to established Mongo database connection
 * @param name the name of the pokemon to be added
 * @param type the type of the pokemon to be added
 * @returns the pokemon that was sent in if the operations were successful
 */
async function addAquarium(name: string, type: string): Promise<Aquarium> {
  if (!pokemonsCollection) throw new DatabaseError("Database does not exist");
  try {
    let result = null;
    let pokemon: Aquarium;

    if (isValid(name, type)) {
      pokemon = { name: name, type: type };
      result = await pokemonsCollection.insertOne(pokemon);
      console.log(`A document was inserted with the _id: ${result.insertedId}`);
      return pokemon;
    }
    throw new InvalidInputError("Pokemon name or type is invalid");
  } catch (err: unknown) {
    if (err instanceof InvalidInputError) {
      throw err;
    } else if (err instanceof DatabaseError) {
      throw err;
    } else {
      throw err;
    }
  }
}

/**
 * adds pokemon to established Mongo database connection
 * @param name the name of the pokemon to be added
 * @param type the type of the pokemon to be added
 * @returns the pokemon that was sent in if the operations were successful
 */
async function ReadPokemon(name: string): Promise<Aquarium> {
  if (!pokemonsCollection) throw new DatabaseError("Database does not exist");
  try {
    if (_default.isAlpha(name)) {
      let result = await pokemonsCollection.findOne({ name: name });
      if (result) {
        console.log(`A document was inserted with the _id: ${result._id}`);
        const { _id, ...pokemonWithoutId } = result;
        return pokemonWithoutId;
      }
      throw new DatabaseError("Pokemon Not Found!");
    }
    throw new InvalidInputError("Pokemon name or type is invalid");
  } catch (err: unknown) {
    if (err instanceof InvalidInputError) {
      throw err;
    } else if (err instanceof DatabaseError) {
      throw err;
    } else {
      throw err;
    }
  }
}

export type { Aquarium as Pokemon };
export { initialize, addAquarium as addPokemon, ReadPokemon };
