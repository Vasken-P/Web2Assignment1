import * as model from "./aquariumModelMongoDb.js";
import { DatabaseError } from "./DatabaseError.js";
import { MongoError, Db, MongoClient, Collection } from "mongodb";
import { expect, jest } from "@jest/globals";
jest.setTimeout(5000);
import { MongoMemoryServer } from "mongodb-memory-server";
let mongod : MongoMemoryServer;

beforeAll(async () => {
  // This will create a new instance of "MongoMemoryServer" and automatically start it
  mongod = await MongoMemoryServer.create();
  console.log("Mock Database started");
});

afterAll(async () => {  
  await mongod.stop(); // Stop the MongoMemoryServer
  console.log("Mock Database stopped");
});

beforeEach(async () => {
  const url : string = mongod.getUri();
  await initialized //add for mocking when imports solved with M. Talib
});

afterEach(async () => {
  await model.close();
});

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



//test example - AddAquarium success
test("Can add Aquarium to DB", async () => {
  const newAquarium: model.Aquarium | undefined = generateAquariumData();
  expect(newAquarium).toBeTruthy()
  await model.addAquarium(newAquarium!);

  const cursor = await model.getCollection().find();
  const results = await cursor.toArray();
  expect(Array.isArray(results)).toBe(true);
  expect(results.length).toBe(1);
  expect(
    results[0]!.tankName.toLowerCase() == newAquarium!.tankName.toLowerCase(),
  ).toBe(true);
  expect(results[0]!.fish.toLowerCase() == newAquarium!.fish.toLowerCase()).toBe(
    true,
  );
  expect(
    results[0]!.decoration.toLowerCase() ==
      newAquarium!.decoration.toLowerCase(),
  ).toBe(true);
  expect(results[0]!.tankSize == newAquarium!.tankSize).toBe(true);
});

//read success case
// test("Can read Aquarium from DB", async () => {
//   const newAquarium: model.Aquarium = generateAquariumData();
//   await model.addAquarium(newAquarium);

//   const readAquarium = await model.ReadAquarium(newAquarium.tankName);

//   const cursor = await model.getCollection().find();
//   const results = await cursor.toArray();

//   expect(Array.isArray(results)).toBe(true);

//   expect(results.length).toBe(1);
//   expect(results[0]! == readAquarium).toBe(true);
// });

// //readall success case
// test("Can read all Aquariums from DB", async () => {
//   let newAquarium: model.Aquarium = generateAquariumData();
//   await model.addAquarium(newAquarium);

//   newAquarium = generateAquariumData();
//   await model.addAquarium(newAquarium);

//   const readAquariums: model.Aquarium[] = await model.ReadAllAquariums();

//   const cursor = await model.getCollection().find();
//   const results = await cursor.toArray();

//   expect(Array.isArray(results)).toBe(true);
//   expect(Array.isArray(readAquariums)).toBe(true);

//   expect(results.length).toBe(2);
//   expect(results == readAquariums).toBe(true);
// });

// //readall fail case - empty db
// test("Can not read all Aquarium from DB", async () => {
//   let readAquariums: model.Aquarium[];
//   expect((readAquariums = await model.ReadAllAquariums())).rejects.toThrow();

//   const cursor = await model.getCollection().find();
//   const results = await cursor.toArray();
// });

// //readall success case
// test("Can update db entry", async () => {
//   let newAquarium: model.Aquarium = generateAquariumData();
//   await model.addAquarium(newAquarium);

//   let cursor = await model.getCollection().find();
//   let results = await cursor.toArray();

//   expect(Array.isArray(results)).toBe(true);
//   expect(results.length).toBe(1);
//   expect(results[0]! == newAquarium).toBe(true);

//   let secondaquarium: model.Aquarium = generateAquariumData();

//   await model.updateAquarium(newAquarium, secondaquarium);
//   cursor = await model.getCollection().find();
//   results = await cursor.toArray();

//   expect(results.length).toBe(1);
//   expect(results[0]! == secondaquarium).toBe(true);
// });

// //delete aquarium success
// test("Can delete db entry", async () => {
//   let newAquarium: model.Aquarium = generateAquariumData();
//   await model.addAquarium(newAquarium);

//   let cursor = await model.getCollection().find();
//   let results = await cursor.toArray();

//   expect(Array.isArray(results)).toBe(true);
//   expect(results.length).toBe(1);
//   expect(results[0]! == newAquarium).toBe(true);

//   await model.deleteAquarium(newAquarium);
//   cursor = await model.getCollection().find();
//   results = await cursor.toArray();

//   expect(results.length).toBe(0);
// });

// //deleteaquarium fail case - empty db
// test("Can not delete Aquarium from empty DB", async () => {
//   let newAquarium: model.Aquarium = generateAquariumData();

//   const cursor = await model.getCollection().find();
//   const results = await cursor.toArray();

//   expect(await model.deleteAquarium(newAquarium)).rejects.toThrow();
// });

// //deleteaquarium fail case - incorrect name
// test("Can not delete Aquarium from empty DB", async () => {
//   let newAquarium: model.Aquarium = generateAquariumData();
//   await model.addAquarium(newAquarium);

//   let secondaquarium: model.Aquarium = generateAquariumData();
//   const cursor = await model.getCollection().find();
//   const results = await cursor.toArray();

//   expect(results.length).toBe(1);
//   expect(await model.deleteAquarium(secondaquarium)).rejects.toThrow();
//   expect(results[0]! == newAquarium).toBe(true);
// });
