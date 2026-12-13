import { initState } from "./state.js";
import { startREPL } from "./repl.js";

function main() {
  const state = initState(); // build the toolbox
  startREPL(state);          // hand it to the REPL
}

main();