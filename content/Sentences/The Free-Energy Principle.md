Self-organizing, self-evidencing systems with a [[Markov Blanket Condition|Markov blanket]] maintain themselves at a non-equilibrium steady state and can thereby be interpreted as performing variational Bayesian inference.
***
$$ \pi, o, s = \text{arg min } F(\tilde{o}, \pi|s) $$
For Perception (Variational Free Energy):
$$F[Q,y] = \underbrace{D_{KL}[Q(x)\|P(x)]}_{\text{Complexity}}-\underbrace{\mathbb{E}_{Q(x)}[\ln P(y|x)]}_{\text{Accuracy}}
$$
Can be also arranged as:
$$ \mathcal{F}(D,\theta) = -\underbrace{\mathbb{E}_{q(H|D;\theta)}[\ln p(D|H)]}_{\text{Accuracy}}+\underbrace{D_{KL}[q(H|D;\theta)\|p(H)]}_{\text{Complexity}} $$
For Active Inference see: [[Active Inference reduces Inaccuracy]] and [[Sentences/Expected Free Energy|Expected Free Energy]]

***
### Evidence
##### Supporting

| Handle               | Title                                                                  | Summary of relevant evidence | Link                                       |
| -------------------- | ---------------------------------------------------------------------- | ---------------------------- | ------------------------------------------ |
| Millidge et al. 2021 | A Mathematical Walkthrough and Discussion of the Free Energy Principle | p. 11; second arrangement: Eq. 11 on p. 12, printed there without the minus sign, corrected here | [](http://arxiv.org/abs/2108.13343)        |
| Friston 2010         | The free-energy principle: a unified brain theory?                     |                              | [](http://www.nature.com/articles/nrn2787) |
| Millidge et al. 2021 | A Mathematical Walkthrough and Discussion of the Free Energy Principle | p. 7 · derived · "any system that maintains itself at a non-equilibrium steady state, and possesses a Markov Blanket, can be interpreted as modelling, and performing approximate variational inference upon the external states" | [](http://arxiv.org/abs/2108.13343) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 2 · cited (Friston 2019 [3]; Parr et al. 2020 [4]) · "any self-organizing system (i.e. any dynamical system, and therefore any living or cognitive entity) equipped with a Markov blanket […] can be interpreted as performing Bayesian inference upon the surrounding environment" | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 14 · cited (no source given) · "any system with a Markov blanket partition that reaches a non-equilibrium steady-state (NESS) can be construed as performing an elementary sort of Bayesian inference" | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 18 · derived · "the dynamics of a system can be described as if performing variational inference" | [](http://arxiv.org/abs/2105.11203) |
| Friston 2019 | A Free Energy Principle for a Particular Physics | p. 85 · derived · "the most likely path of autonomous states, given sensory states, can be expressed as a (solenoidal) gradient flow on a free energy functional of a particle's states" | [](https://arxiv.org/abs/1906.10184) |
| Friston 2019 | A Free Energy Principle for a Particular Physics | p. 122 · derived · "any self-organising system that preserves its form, in virtue of possessing an attracting (random dynamical) set can be construed as inferring the causes of its sensations" | [](https://arxiv.org/abs/1906.10184) |
| Waade et al. 2025 | As One and Many: Relating Individual and Emergent Group-Level Generative Models in Active Inference | p. 2 · cited (Friston et al. [4–8]) · "any system that maintains a stable boundary—formalized as a Markov blanket—can be described as minimizing the variational free energy of its sensory states" | [](https://doi.org/10.3390/e27020143) |
##### Counter
| Handle | Title | Summary of relevant evidence | Link |
| ------ | ----- | ---------------------------- | ---- |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 31 · argued · "even if a relaxed version of the assumptions of the FEP holds, a system cannot be interpreted as if performing Bayesian inference over external states" | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 32 · argued · Principle fails across its intended system class: "the FEP cannot be fully implemented in a broad set of systems from the class it was designed for" | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 4 · argued · Assumptions of the principle rarely survive nonlinearity: "if the assumptions and steps of the FEP do not hold in such simple systems, we consider it unlikely that they hold in more complex nonlinear systems where the dynamics are expected to be more deeply intertwined" | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 34 · cited (Di Paolo et al. 2021 [55]) · Enactive history-dependence conflicts with the principle: "enactive principles stress the history-dependence of living systems, and this supposes a fundamental incompatibility with the assumptions of the FEP" | [](http://arxiv.org/abs/2105.11203) |
| Friston 2019 | A Free Energy Principle for a Particular Physics | p. 108 · argued · "This interpretation could be read as a purely epistemological exercise, in the sense that one can also cast self-evidencing as a gradient flow on particular surprisal or log-evidence" | [](https://arxiv.org/abs/1906.10184) |

***
### Connections
Can be recomposed to: [[Jaynes's maximum entropy principle]]
Can be recomposed to: [[Occam's Razor]]
Assumes [[Markov Blanket Condition]]

***
##### Metadata
***
#Sentence

#Hinge 