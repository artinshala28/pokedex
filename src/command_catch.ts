import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  if (args.length !== 1) {
    console.log("usage: catch <pokemon-name>");
    return;
  }

  const name = args[0];
  console.log(`Throwing a Pokeball at ${name}...`); // print BEFORE deciding

  const pokemon = await state.pokeAPI.fetchPokemon(name);

  // Catch chance: higher base_experience = lower chance.
  // squirtle (63) ≈ 84%, mewtwo (340) ≈ 15%. Never below 10%.
  const catchChance = Math.max(0.1, 1 - pokemon.base_experience / 400);

  // Math.random() gives a number from 0 to 1. If it lands under our chance, caught!
  if (Math.random() < catchChance) {
    console.log(`${pokemon.name} was caught!`);
    console.log("You may now inspect it with the inspect command."); 
    state.pokedex[pokemon.name] = pokemon; // save it in the backpack
  } else {
    console.log(`${pokemon.name} escaped!`);
  }
}