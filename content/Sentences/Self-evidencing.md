The Flow of the system states ([[Internal State|i]],[[Sense State|s]],[[Active States|a]]) aims to maximize the likelihood of the internal states given the external states. It performs a maximum likelihood inference on themselves ([[Terms/Self-evidencing|Self-evidencing]]) - while simultaneously minimizing the complexity - the divergence between the external states given the internal states, and the 'prior' distribution over the external states ([[Inference]]).
***
$$ -\ln p^*(i,s,a) = \underbrace{E_{p^*(e|i,s,a)}  [ -\ln p^*(i,s,a|e)]}_{\text{Inaccuracy}} + \underbrace{D_{KL}[p^*(e|i,s,a)\|p(e)]}_{\text{Complexity}}$$
can be changed; is usually presented as: 
$$ F[Q,y] = \underbrace{D_{KL}[Q(x)\|P(x)]}_{\text{Complexity}}-\underbrace{\mathbb{E}_{Q(x)}[\ln P(y|x)]}_{\text{Accuracy}}
$$
***
### Evidence
##### Supporting

| Handle               | Title                                                                  | Summary of relevant evidence | Link                                |
| -------------------- | ---------------------------------------------------------------------- | ---------------------------- | ----------------------------------- |
| Millidge et al. 2021 | A Mathematical Walkthrough and Discussion of the Free Energy Principle | p. 10                        | [](http://arxiv.org/abs/2108.13343) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 32 · cited (Friston 2019 [3]; Parr et al. 2020 [4]) · Internal flow ascends Bayesian model evidence: "in any dynamical system equipped with a Markov blanket, the flow of internal states can be construed as a gradient ascent on Bayesian model evidence" | [](http://arxiv.org/abs/2105.11203) |
| Friston 2019 | A Free Energy Principle for a Particular Physics | p. 24 · argued · "self-organisation can be construed as self-evidencing, in the sense that the most likely flow of autonomous states reduces surprisal and therefore increases evidence" | [](https://arxiv.org/abs/1906.10184) |
| Friston 2019 | A Free Energy Principle for a Particular Physics | p. 23 · derived · Self-entropy is risk plus ambiguity: "self-entropy can be decomposed into risk (resp. complexity) and ambiguity (resp. inaccuracy) resolving components" | [](https://arxiv.org/abs/1906.10184) |
| Friston & Frith 2015 | Active inference, communication and hermeneutics | p. 141 · argued · "minimizing free energy maximizes the Bayesian evidence for the generative model" | [](http://dx.doi.org/10.1016/j.cortex.2015.03.025) |
##### Counter
| Handle | Title | Summary of relevant evidence | Link |
| ------ | ----- | ---------------------------- | ---- |
|        |       |                              |      |

***
### Connections
Derivation from [[Marginal flow lemma derivation]]
Relates [[Self-evidencing is existing]]

Is tracked by [[Variational Inference]]
***
##### Metadata
***
#Sentence

#Derivation 