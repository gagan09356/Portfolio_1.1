import assert from "node:assert/strict"
import test from "node:test"

import { runCommand } from "./terminal.ts"

test("help lists the open command", () => {
  const result = runCommand("help")
  assert.equal(result.effect.type, "none")
  assert.match(result.lines[0]?.text ?? "", /open <name>/)
})

test("open resolves a partial project name", () => {
  const result = runCommand("open auth")
  assert.deepEqual(result.effect, { type: "open", slug: "user-auth" })
})

test("unknown command explains itself", () => {
  const result = runCommand("rm -rf")
  assert.equal(result.lines[0]?.kind, "err")
  assert.match(result.lines[0]?.text ?? "", /command not found/)
})

test("ambiguous open asks for a slug", () => {
  const result = runCommand("open catalog")
  assert.equal(result.lines[0]?.kind, "err")
  assert.match(result.lines[0]?.text ?? "", /Several matches/)
})
