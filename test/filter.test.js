import test from "node:test";
import assert from "node:assert";
import { filterUsers } from "../js/filter.js";

const users = [{ name: "Leanne Graham" }, { name: "Ervin Howell" }, { name: "Clementine Bauch" }];

test("returns all users when search is empty", () => {
  assert.strictEqual(filterUsers(users, "").length, 3);
});

test("finds a user by part of the name", () => {
  const result = filterUsers(users, "erv");
  assert.strictEqual(result.length, 1);
  assert.strictEqual(result[0].name, "Ervin Howell");
});

test("ignores upper and lower case", () => {
  assert.strictEqual(filterUsers(users, "LEANNE").length, 1);
});

test("returns empty array when nothing matches", () => {
  assert.strictEqual(filterUsers(users, "xyz").length, 0);
});
