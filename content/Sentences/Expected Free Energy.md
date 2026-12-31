[[Terms/Expected Free Energy|Expected free energy]] is the sum of risk, the expected [[Terms/Complexity|complexity]], and [[Terms/Ambiguity|ambiguity]], the expected [[Terms/Accuracy|inaccuracy]].
***
$$G(\pi)= \mathbf{E}_{p(e_t,\pi_t|\pi_0)}[\ln p(e_t|\pi_t,\pi_0)- \ln p^*(e,\pi)] $$
$$= \underbrace{\mathbf{E}_{p(e_t,\pi_t|\pi_0)}[-\ln p^*(\pi|e)]}_{\text{Ambiguity}}+\underbrace{D_{KL}[p(e_t|\pi_t,\pi_0)\|p^*(e)]}_{\text{Risk}}$$
***
### Evidence
##### Supporting

| Handle | Title | Summary of relevant evidence | Link |
| ------ | ----- | ---------------------------- | ---- |
| Friston 2019 | A Free Energy Principle for a Particular Physics | p. 87 · derived · "the complexity and accuracy terms become risk (i.e., expected complexity) and ambiguity (i.e., expected inaccuracy)" | [](https://arxiv.org/abs/1906.10184) |
| Millidge et al. 2021 | A Mathematical Walkthrough and Discussion of the Free Energy Principle | p. 19 · derived; Eq. 31 is printed with a surplus bracket and $\pi_t$ as the condition of the expectation, corrected here to $\pi_0$, which the KL divergence in Eq. 32 requires · "the EFE mandates the minimization of both ambiguity […] and risk" | [](http://arxiv.org/abs/2108.13343) |
| Ramstead et al. 2019 | Variational ecology and the physics of sentient systems | p. 196 · defined · "expected free energy can be expressed as the expected cost of an outcome, given a certain action, plus the expected ambiguity of the outcome" | [](https://doi.org/10.1016/j.plrev.2018.12.002) |
##### Counter
| Handle | Title | Summary of relevant evidence | Link |
| ------ | ----- | ---------------------------- | ---- |
|        |       |                              |      |

***
### Connections
Describes Systems that move towards an equilibrium; [[Active Inference reduces Inaccuracy]] tracks only at equilibrium.

***
##### Metadata
***
#Sentence 

#Hinge