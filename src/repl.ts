// Removed: getCommands and createInterface imports (state.ts handles those now)
import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter((word) => word !== "");
}

// Now takes state as an input instead of building things itself
export async function startREPL(state: State) {
  const rl = state.readline;       // grab the prompt from the toolbox
  const commands = state.commands; // grab the menu from the toolbox

  rl.prompt();

  rl.on("line", async (input) => {
    const words = cleanInput(input);
    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const command = commands[words[0]];
    if (!command) {
      console.log("Unknown command");
    } else {
      try {
        await command.callback(state, ...words.slice(1)); 
      } catch (err) {
        console.log(err);
      }
    }

    rl.prompt();
  });
}