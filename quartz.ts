import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import TheoryGraph from "./quartz/components/theory-graph/TheoryGraph"
import { CreatedFromGit } from "./quartz/plugins/created-from-git/createdFromGit"

const config = await loadQuartzConfig()
// the pages show the day their file was first committed, not the day of the deploy
config.plugins.transformers.push(CreatedFromGit())
export default config

// The sentence network: only pages in content/Sentences, coloured by the type of the sentence.
// The colours are explained in content/About/Color-coding the Graph View.md.
const sentenceNetwork = {
  pathFilter: "sentences/",
  showTags: false,
  labelFade: 2,
  tagColors: {
    Derivation: "#CC6677",
    Hinge: "#DDCC77",
    Observational: "#88CCEE",
    Regular: "#44AA99",
    Assumption: "#332288",
    Relational: "#882255",
    Definition: "#117733",
  },
}

export const layout = await loadQuartzLayout({
  byPageType: {
    content: {
      right: [
        TheoryGraph({
          localGraph: {
            ...sentenceNetwork,
            depth: 2,
            scale: 1,
            repelForce: 0.7,
            linkDistance: 50,
          },
          globalGraph: sentenceNetwork,
        }),
      ],
    },
  },
})
