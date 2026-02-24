import validator from "validator";
import { InvalidInputError } from "./InvalidInputError.js";

/**
 * Check to see if the given aquarium is non-empty and comprised of 
 *   only letters, and the given type is one of the valid 6 types
 * @param {string} name
 * @param {string} type
 * @returns true if both name and type are valid.  
 * @throws InvalidInputError if name or type is invalid
 */
function isValid(tank_name: string, fish: string, decoration: string, tank_size: number): boolean {
  if (!tank_name || !validator.isAlpha(tank_name)) {
    throw new InvalidInputError("Invalid tank name")
  }
  if (!decoration || !validator.isAlpha(decoration)) {
    throw new InvalidInputError("Invalid decoration name")
  }

  const validFish: string[] = ["GoldFish", "ClownFish", "Bass", "BlueGill", "Salmon", "KoiFish"];
  
  if (!validFish.includes(fish)) {
    throw new InvalidInputError("Invalid Species")
  }

  if(tank_size < 0){
    throw new InvalidInputError("Invalid size, provided size must be positive")
  }
  else if(tank_size > 1000){
    throw new InvalidInputError("Invalid size, provided size must be less than 1000")
  }
  return true;
 
}

export { isValid };
