import * as model from "./aquariumModelMongoDb.js";
import { DatabaseError } from "./DatabaseError.js";
import { MongoError, Db, MongoClient, Collection } from "mongodb";
import { jest } from "@jest/globals";
jest.setTimeout(5000);

let initialized = model.initialize("aquarium_db_test", true);

const aquariumData: model.Aquarium[] = [
  { tankName: "TankA", fish: "GoldFish", decoration: "chest", tankSize: 5 },
  { tankName: "TankB", fish: "KoiFish", decoration: "coral", tankSize: 999 },
  { tankName: "TankC", fish: "ClownFish", decoration: "log", tankSize: 125 },
  { tankName: "TankD", fish: "Salmon", decoration: "castle", tankSize: 625 },
  { tankName: "TankE", fish: "Bass", decoration: "fishbed", tankSize: 25 },
  { tankName: "TankF", fish: "BlueGill", decoration: "moai", tankSize: 75 },
];

/** Since a Pokemon can only be added to the DB once, we have to splice from the array. */
const generateAquariumData = () =>
  aquariumData.splice(Math.floor(Math.random() * aquariumData.length), 1)[0];

afterEach(async () => {
  await model.close();
});

//test example - AddAquarium success
test("Can add Aquarium to DB", async () => {
  const newAquarium: model.Aquarium = generateAquariumData();
  await model.addAquarium(newAquarium);

  const cursor = await model.getCollection().find();
  const results = await cursor.toArray();
  expect(Array.isArray(results)).toBe(true);
  expect(results.length).toBe(1);
  expect(
    results[0]!.tankName.toLowerCase() == newAquarium.tankName.toLowerCase(),
  ).toBe(true);
  expect(results[0]!.fish.toLowerCase() == newAquarium.fish.toLowerCase()).toBe(
    true,
  );
  expect(results[0]!.decoration.toLowerCase() == newAquarium.decoration.toLowerCase()).toBe(
    true,
  );
  expect(results[0]!.tankSize== newAquarium.tankSize).toBe(
    true,
  );
});

//read success case
test("Can read Aquarium from DB", async () => {
  const newAquarium: model.Aquarium = generateAquariumData();
  await model.addAquarium(newAquarium);

  const cursor = await model.getCollection().find();
  const results = await cursor.toArray();
  expect(Array.isArray(results)).toBe(true);
  expect(results.length).toBe(1);
  expect(
    results[0]!.tankName.toLowerCase() == newAquarium.tankName.toLowerCase(),
  ).toBe(true);
  expect(results[0]!.fish.toLowerCase() == newAquarium.fish.toLowerCase()).toBe(
    true,
  );
  expect(results[0]!.decoration.toLowerCase() == newAquarium.decoration.toLowerCase()).toBe(
    true,
  );
  expect(results[0]!.tankSize== newAquarium.tankSize).toBe(
    true,
  );
});

