import test, { describe } from "node:test"
import assert from "node:assert"
import { buildGraphData, contentBySlug, matchesPath, tagColor } from "./graphData"
import { readGraphConfig } from "./graphConfig"

const index = contentBySlug({
  index: { title: "Home", links: ["sentences/a"] },
  "sentences/index": { title: "Folder: Sentences", links: ["sentences/a", "sentences/c"] },
  "sentences/a": { title: "A", links: ["sentences/b", "terms/t"], tags: ["Hinge"] },
  "sentences/b": { title: "B", links: [], tags: ["Regular"] },
  "sentences/c": { title: "C", links: ["terms/t"] },
  "terms/t": { title: "T", links: [] },
  "tags/hinge": { title: "Tag: Hinge", links: ["sentences/a"] },
})
const ids = (slug: string, depth: number) =>
  buildGraphData(index, slug, { depth, pathFilter: "sentences/" })
    .nodes.map((n) => n.id)
    .sort()

describe("theory graph: pathFilter", () => {
  test("keeps pages below the path, in upper or lower case, but not the folder page", () => {
    assert(matchesPath("sentences/a", "sentences/"))
    assert(matchesPath("Sentences/A", "sentences/"))
    assert(!matchesPath("sentences/", "sentences/"))
    assert(!matchesPath("terms/t", "sentences/"))
    assert(matchesPath("terms/t"))
  })

  test("the global graph shows all sentences and nothing else", () => {
    assert.deepStrictEqual(ids("index", -1), ["sentences/a", "sentences/b", "sentences/c"])
  })

  test("the local graph does not reach other sentences through filtered pages", () => {
    assert.deepStrictEqual(ids("sentences/a", 2), ["sentences/a", "sentences/b"])
  })

  test("the local graph of a page outside the path is empty", () => {
    assert.deepStrictEqual(ids("terms/t", 2), [])
  })
})

describe("theory graph: colours and labels", () => {
  const colors = { Derivation: "#CC6677", Hinge: "#DDCC77" }

  test("the first matching entry wins, in upper or lower case", () => {
    assert.strictEqual(tagColor(["hinge", "Derivation"], colors), "#CC6677")
    assert.strictEqual(tagColor(["hinge"], colors), "#DDCC77")
    assert.strictEqual(tagColor(["Term"], colors), undefined)
  })

  test("without the options the graph behaves like the plugin", () => {
    const config = readGraphConfig({})
    assert.strictEqual(config.pathFilter, "")
    assert.deepStrictEqual(config.tagColors, {})
    assert.strictEqual(config.labelFade, 3.75)
  })
})
