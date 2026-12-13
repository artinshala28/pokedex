// Each notebook entry now remembers WHEN it was written
export type CacheEntry<T> = {
  createdAt: number; // timestamp from Date.now() (milliseconds)
  val: T;            // the actual saved data
};

export class Cache {
  // Values are now wrapped in a CacheEntry (value + timestamp)
  #cache = new Map<string, CacheEntry<unknown>>();
  #interval: number; // how often to clean AND how old is "too old"
  #reapIntervalId: NodeJS.Timeout | undefined = undefined; // the timer's ID, so we can stop it

  constructor(interval: number) {
    this.#interval = interval;
    // Start the cleaning timer: run #reap() every `interval` milliseconds, forever
    this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval);
  }

  add<T>(key: string, val: T): void {
    // Save the value along with the time it was added
    this.#cache.set(key, { createdAt: Date.now(), val });
  }

  get<T>(key: string): T | undefined {
    const entry = this.#cache.get(key);
    // ?. = "if entry exists, grab .val; otherwise give undefined"
    return entry?.val as T | undefined;
  }

  // The cleaner: delete anything older than the interval
  #reap(): void {
    const now = Date.now();
    for (const [key, entry] of this.#cache) {
      if (now - entry.createdAt > this.#interval) {
        this.#cache.delete(key);
      }
    }
  }

  // Turn the cleaning timer off. Without this, Node never exits,
  // because a running timer keeps the program alive.
  stopReapLoop(): void {
    clearInterval(this.#reapIntervalId);
    this.#reapIntervalId = undefined;
  }
}