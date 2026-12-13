import { Cache } from "./pokecache.js";
import { describe, expect, test } from "vitest";

// Helper: pause for a bit (used to let time pass in tests)
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe("Cache", () => {
  // try/finally = "no matter what happens in try, ALWAYS run finally."
  // So the timer gets stopped even if an expect() fails.

  test("adds and gets a value", () => {
    const cache = new Cache(1000);
    try {
      cache.add("a", 1);
      expect(cache.get<number>("a")).toBe(1);
    } finally {
      cache.stopReapLoop();
    }
  });

  test("returns undefined for a missing key", () => {
    const cache = new Cache(1000);
    try {
      expect(cache.get("nope")).toBeUndefined();
    } finally {
      cache.stopReapLoop();
    }
  });

  test("replaces an existing value", () => {
    const cache = new Cache(1000);
    try {
      cache.add("a", "old");
      cache.add("a", "new");
      expect(cache.get<string>("a")).toBe("new");
    } finally {
      cache.stopReapLoop();
    }
  });

  test("keeps different keys separate", () => {
    const cache = new Cache(1000);
    try {
      cache.add("a", 1);
      cache.add("b", 2);
      expect(cache.get<number>("a")).toBe(1);
      expect(cache.get<number>("b")).toBe(2);
    } finally {
      cache.stopReapLoop();
    }
  });

  // async because we wait (sleep) inside the test
  test("keeps fresh entries", async () => {
    const cache = new Cache(500); // entries live ~500ms
    try {
      cache.add("a", 1);
      await sleep(100); // only 100ms passed, so still fresh
      expect(cache.get<number>("a")).toBe(1);
    } finally {
      cache.stopReapLoop();
    }
  });

  test("removes old entries", async () => {
    const cache = new Cache(100); // entries live ~100ms
    try {
      cache.add("a", 1);
      await sleep(300); // wait long enough for the cleaner to run a couple of times
      expect(cache.get<number>("a")).toBeUndefined();
    } finally {
      cache.stopReapLoop();
    }
  });
});