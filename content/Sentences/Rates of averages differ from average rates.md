In general, even in linear stochastic [[Terms/System|systems]], the rate of change of the most likely [[Terms/External State|external states]] differs from their average flow given the [[Terms/Blanket State|blanket state]].
***
$$ \frac{d\,e(b)}{dt} = \Sigma_{eb}\,\Sigma_{bb}^{g}\,\big(J_{bx}(x - \rho) + \omega_b\big) $$
$$ \mathbb{E}_{p^*(e \mid b)}[f_e(e, b)] = \big(J_{ee}\,\Sigma_{eb}\,\Sigma_{bb}^{g} + J_{eb}\big)(b - \rho_b) $$
First line: rate of change of the most likely external states $e(b)$; second line: average flow. $b$, $x$: blanket and all states; $J$: coupling matrix; $\Sigma$: steady-state covariance; $(\cdot)^g$: generalized inverse; $\rho$: steady-state mean; $\omega_b$: noise on the blanket states. Notation of this wiki; in the paper $e$ is $\mathbf{y}$, $i$ is $\mathbf{x}$ and the full state $x$ is $\mathbf{z}$.
***
### Evidence
##### Supporting

| Handle | Title | Summary of relevant evidence | Link |
| ------ | ----- | ---------------------------- | ---- |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | PDF p. 1 · derived · "This equivalence does not hold in general even for linear systems, since it requires an effective decoupling from the system’s history of interactions." | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 18 · argued · "does not hold for most dynamical systems with stochastic fluctuations, as it equates the rate of change of an average with the average of the rate of change" | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 27 · derived · "these two equations represent quite different quantities and that, in general, Assumption 3∗ will not hold for linear systems" | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 33 · argued · "The problem lies in implicitly relating the rate of change of the average (expected) state as being described by the average flow (the expectation of the rate of change) conditioned on a blanket state." | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 28 · derived · Average flow omits random fluctuations: "In contrast, the marginal flow in Eq. 44 results in […] which not only ignores the random fluctuations term, but also reverses the sign" | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 28 · derived · Average flow reverses the blanket-to-external coupling sign: "In contrast, the marginal flow in Eq. 44 results in […] which not only ignores the random fluctuations term, but also reverses the sign of the term" | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 28 · derived · Average external flow vanishes under solenoidal decoupling: "when we force solenoidal uncoupling (Assumption 1, see Section 3.1), making […] in that case (while […] is non-zero)" | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 29 · derived · Average flow fits only noiseless passive observers: "the only case in which the approximation is valid is one in which […] (a deterministic system) and […] (a system where the agent just observes the environment without affecting it)" | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 29 · empirical · Simulated most likely states diverge from average flow: "even very small noise terms are sufficient for driving the two terms apart due to the integration of random fluctuations over time" | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 33 · argued · Stronger coupling widens the flow divergence: "This will lead, in general, to a more significant divergence between the evolution of the system and its average flow" | [](http://arxiv.org/abs/2105.11203) |
| Millidge et al. 2021 | A Mathematical Walkthrough and Discussion of the Free Energy Principle | p. 32 · derived · "significantly different from the required dynamics as it is a gradient descent on the blanket states b rather than the most likely external state" | [](http://arxiv.org/abs/2108.13343) |
##### Counter
| Handle | Title | Summary of relevant evidence | Link |
| ------ | ----- | ---------------------------- | ---- |
|        |       |                              |      |

***
### Connections
Assumes [[Mapping of Argmax i to e]]
Contradicts [[Assuming most likely states follow average flow]]
Relates [[Marginal flow lemma derivation]]

***
##### Metadata
***
#Sentence

#Derivation
