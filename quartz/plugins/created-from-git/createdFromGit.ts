import { execFileSync } from "child_process"
import { styleText } from "util"
import { QuartzTransformerPlugin } from "../types"

/**
 * The day each file in `directory` was first committed, by its path relative to `directory`.
 * A renamed file keeps its first day. A file that was deleted and added again counts as new:
 * content/index.md was Quartz's own start page before it became the one of this wiki.
 */
export function createdDates(directory: string): Map<string, string> {
  const log = execFileSync(
    "git",
    [
      "log",
      // parents before children, so that a file is added before it is renamed or deleted
      "--topo-order",
      "--reverse",
      "--find-renames",
      "--diff-filter=ADR",
      "--name-status",
      "--relative",
      "-z",
      "--format=%x01%as",
      "--",
      ".",
    ],
    { cwd: directory, encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "pipe"] },
  )

  const created = new Map<string, string>()
  let day = ""
  const fields = log.split("\0").values()
  const next = () => fields.next().value ?? ""
  for (const field of fields) {
    const status = field.trimStart()
    if (status.startsWith("\x01")) {
      day = status.slice(1)
    } else if (status === "A") {
      const path = next()
      if (!created.has(path)) created.set(path, day)
    } else if (status === "D") {
      created.delete(next())
    } else if (status.startsWith("R")) {
      const from = next()
      created.set(next(), created.get(from) ?? day)
      created.delete(from)
    }
  }
  return created
}

/**
 * Sets the creation date of a page to the day its file was first committed. The
 * created-modified-date plugin reads only the date of the last change from git, and the file
 * system gives the time of the checkout, which is the time of the deploy on GitHub.
 *
 * Runs after created-modified-date. A `created` or `date` in the frontmatter takes precedence,
 * and a page that is not committed yet keeps the date of the file system.
 */
export const CreatedFromGit: QuartzTransformerPlugin = () => ({
  name: "CreatedFromGit",
  markdownPlugins: (ctx) => [
    () => {
      let created = new Map<string, string>()
      try {
        created = createdDates(ctx.argv.directory)
      } catch (err) {
        console.log(
          styleText(
            "yellow",
            `\nWarning: no creation dates from git for ${ctx.argv.directory}: ${(err as Error).message.trim()}`,
          ),
        )
      }

      return (_tree, file) => {
        const { dates, frontmatter, relativePath, fallbackDates } = file.data
        const day = created.get(relativePath!)
        if (!day || !dates || frontmatter?.created) return
        // local midnight, as created-modified-date reads a day in the frontmatter
        dates.created = new Date(`${day}T00:00:00`)
        file.data.fallbackDates = fallbackDates?.filter((type) => type !== "created")
      }
    },
  ],
})
