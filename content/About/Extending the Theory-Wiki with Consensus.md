This version of the Theory-Wiki is a test. It tries out how sentences can be checked against published research with [Consensus](https://consensus.app), a search engine for scientific papers. Most sentences were extracted from theoretical texts and have no entry under *Counter* yet. The search is meant to close this gap. Back to [[About this Theory-Wiki]].

**State on 2027-01-01:** The procedure was tried out on one sentence, [[Uncertainty promotes conformity]]. No sentence page has been changed yet.

### Which sentences are searched

| Type | Procedure |
| ---- | --------- |
| Regular, Observational | Search. These sentences claim something that studies or simulations can show. |
| Relational, Derivation, Assumption | Search only if the sentence has an empirical consequence. Otherwise look for conceptual or mathematical criticism. |
| Hinge, Definition | No empirical search. Findings can neither confirm nor refute them. |

The types are explained in [[Color-coding the Graph View]].

### Procedure

1. **Translate the sentence.** Replace the terms of the theory with words that empirical studies use, and note what gets lost.
2. **Search three times.** One query each for support, for a counter-thesis and for limits.
3. **Screen the results.** Drop studies of language models when the sentence is about people, papers on another question, and duplicates. A preprint and its journal version count as one study. Keep at most six papers.
4. **Check the source.** Look up the DOI, read the full text and copy the quote with its page or section. If the full text is not accessible, write `abstract` instead of a page.
5. **Classify each finding** as `supports`, `contradicts`, `mixed` or `limits`.
6. **Judge the sentence:** `Supported`, `Supported with limits`, `Contested`, `Contradicted` or `Not tested`.
7. **Enter the findings** on the sentence page and review its connections. Rewording or removing a sentence is decided by a person.

Two layouts for step 7 are still open: additional rows under *Supporting* and *Counter*, or a separate section *State of research* with the judgement, the studies and the queries.

### Search queries

Consensus receives only the short query, not the prompt below.

| Query | Pattern |
| ----- | ------- |
| Support | Are people more likely to [behaviour] when [condition]? |
| Counter-thesis | [name of the opposing finding]: [what it claims] |
| Limits | conditions under which [condition] reduces [behaviour] |

A fourth query for an alternative cause is useful if the behaviour could also occur without the condition.

#### Example

> Agents orient themselves to social cues above all when their own prior beliefs about the situation are imprecise.

*Agents* became *people*, *social cues* became *social information* and *majority*, and *imprecise prior beliefs* became *uncertain*. What gets lost: the studies measure uncertainty as reported confidence or task difficulty, not as the precision of a prior.

These queries were used:

- **Support:** [Are people more likely to rely on social information or conform to the majority when they are uncertain?](https://consensus.app/quick/?q=Are+people+more+likely+to+rely+on+social+information+or+conform+to+the+majority+when+they+are+uncertain%3F)
- **Counter-thesis:** [egocentric discounting: people underweight social information and advice relative to their own judgment even when uncertain](https://consensus.app/quick/?q=egocentric+discounting%3A+people+underweight+social+information+and+advice+relative+to+their+own+judgment+even+when+uncertain)
- **Limits:** [conditions under which uncertainty reduces social learning or people ignore the majority](https://consensus.app/quick/?q=conditions+under+which+uncertainty+reduces+social+learning+or+people+ignore+the+majority)
- **Alternative cause:** [conformity to majority on unambiguous tasks despite certainty, normative social influence, Asch paradigm meta-analysis](https://consensus.app/quick/?q=conformity+to+majority+on+unambiguous+tasks+despite+certainty%2C+normative+social+influence%2C+Asch+paradigm+meta-analysis)

Two other queries did not work well:

- The title alone, *Uncertainty promotes conformity*, mostly returned studies of language models.
- A negated question, beginning with *Does uncertainty fail to increase conformity*, mostly returned papers that support the sentence. A counter-thesis has to be named.

### Prompt

The prompt is for an AI assistant that has access to Consensus and can open web pages. It was written after the example and summarises the steps taken there. It has not yet been run as a whole. Replace the parts in curly brackets.

```text
Check one sentence of a theory wiki against published research,
using Consensus.

Sentence: {text of the sentence}
Type: {Regular, Observational, ...}
Evidence already on the page: {rows under Supporting and Counter}

If the type is Hinge or Definition, stop and answer "Not tested".

1. Translate the sentence into words that empirical studies use.
   Avoid terms that only this theory uses. Say what gets lost in the
   translation.

2. Search Consensus with three queries:
   - Support: "Are people more likely to [behaviour] when
     [condition]?" Adapt the subject if the sentence is not about
     people.
   - Counter-thesis: name an established opposing finding and what
     it claims. Do not just negate the sentence.
   - Limits: "conditions under which [condition] reduces
     [behaviour]"
   Add a fourth query for an alternative cause if the behaviour
   could also occur without the condition.

3. Keep at most six papers. Drop duplicates, papers on another
   question and, if the sentence is about people, studies of
   language models. Count a preprint and its journal version as one
   study. Include a review or meta-analysis if there is one.

4. Open each paper at its source. Confirm authors, year and DOI.
   Read the results, not only the abstract, and check whether they
   agree with it. Copy one quote word for word with its page or
   section. If you cannot access the full text, write "abstract".
   Never guess a page, DOI or quote.

5. Classify each finding:
   - supports: the finding matches the sentence
   - contradicts: under the condition of the sentence, the opposite
     happens
   - mixed: the same study shows both
   - limits: the sentence holds, but only in part or not as the only
     cause

6. Judge the sentence: Supported, Supported with limits, Contested,
   Contradicted or Not tested. Say in one or two sentences what
   holds and under which limits. If you found no counter-evidence,
   say so.

Answer in English with:
- the judgement and the date
- a table: Direction | Handle | Design | Finding (page or section,
  quote) | DOI
- all queries, word for word, and what you left out and why
- suggestions for the wording, for connections or for new sentences

Do not change any wiki page.
```
