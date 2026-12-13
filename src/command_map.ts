import type { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
  // Use the "next" bookmark if we have one; otherwise start at page 1.
  // ?? undefined because fetchLocations accepts string or nothing, not null
  const locations = await state.pokeAPI.fetchLocations(
    state.nextLocationsURL ?? undefined
  );

  // Update both bookmarks for next time
  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous;

  for (const loc of locations.results) {
    console.log(loc.name);
  }
}

export async function commandMapBack(state: State): Promise<void> {
  // No previous page? Tell the user and stop.
  if (!state.prevLocationsURL) {
    console.log("you're on the first page");
    return;
  }

  const locations = await state.pokeAPI.fetchLocations(state.prevLocationsURL);

  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous;

  for (const loc of locations.results) {
    console.log(loc.name);
  }
}
