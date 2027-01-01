import test, { describe, before, after } from "node:test"
import assert from "node:assert"
import fs from "fs"
import os from "os"
import path from "path"
import { execFileSync } from "child_process"
import { createdDates } from "./createdFromGit"

describe("createdDates", () => {
  let repo: string
  const git = (day: string, ...args: string[]) =>
    execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.org", ...args], {
      cwd: repo,
      stdio: "pipe",
      env: {
        ...process.env,
        GIT_AUTHOR_DATE: `${day}T12:00:00Z`,
        GIT_COMMITTER_DATE: `${day}T12:00:00Z`,
      },
    })
  const write = (file: string, text: string) => fs.writeFileSync(path.join(repo, file), text)
  const commit = (day: string) => {
    git(day, "add", "-A")
    git(day, "commit", "-m", day)
  }

  before(() => {
    repo = fs.mkdtempSync(path.join(os.tmpdir(), "created-from-git-"))
    fs.mkdirSync(path.join(repo, "content/Sentences"), { recursive: true })
    git("2025-01-01", "init", "-b", "main")
    write("content/index.md", "start page of the template")
    write("content/Sentences/Old name.md", "a sentence that is renamed later\n".repeat(5))
    write("content/Sentences/Größe, „Maß“.md", "umlauts and quotes")
    commit("2025-01-01")
    fs.rmSync(path.join(repo, "content/index.md"))
    commit("2025-01-02")
    write("content/index.md", "start page of the wiki")
    commit("2025-01-03")

    git("2025-01-04", "switch", "-c", "branch")
    write("content/Sentences/From a branch.md", "new on a branch")
    commit("2025-01-04")
    git("2025-01-05", "switch", "main")
    git("2025-01-05", "mv", "content/Sentences/Old name.md", "content/Sentences/New name.md")
    write("content/Sentences/Größe, „Maß“.md", "changed")
    commit("2025-01-05")
    git("2025-01-06", "merge", "--no-ff", "-m", "merge", "branch")
    write("content/Sentences/Not committed.md", "draft")
  })
  after(() => fs.rmSync(repo, { recursive: true, force: true }))

  test("gives the day of the first commit for every committed file", () => {
    assert.deepStrictEqual(Object.fromEntries(createdDates(path.join(repo, "content"))), {
      "index.md": "2025-01-03",
      "Sentences/Größe, „Maß“.md": "2025-01-01",
      "Sentences/New name.md": "2025-01-01",
      "Sentences/From a branch.md": "2025-01-04",
    })
  })

  test("throws outside a repository", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "no-repo-"))
    assert.throws(() => createdDates(dir), /not a git repository/)
    fs.rmSync(dir, { recursive: true })
  })
})
