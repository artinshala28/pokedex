import type { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
  // args = everything typed after "explore"
  // "explore pastoria-city-area" → args = ["pastoria-city-area"]
  if (args.length !== 1) {
    console.log("usage: explore <location-area-name>");
    return;
  }

  const areaName = args[0];
  console.log(`Exploring ${areaName}...`);

  const location = await state.pokeAPI.fetchLocation(areaName); // cached after the first time

  console.log("Found Pokemon:");
  for (const encounter of location.pokemon_encounters) {
    console.log(` - ${encounter.pokemon.name}`);
  }
}