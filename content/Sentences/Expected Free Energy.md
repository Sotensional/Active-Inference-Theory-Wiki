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
| Constant et al. 2019 | Regimes of Expectations: An Active Inference Model of Social Conformity and Human Decision Making | p. 5 · defined · Other decomposition into epistemic and pragmatic value: "action policy selection depends on: (i) the potential for information gain about future states of the world (i.e., epistemic value or affordance), and (ii) to potential for fulfilling preferred sensory outcomes (i.e., pragmatic value or affordance)" | [](https://doi.org/10.3389/fpsyg.2019.00679) |
| Cheadle et al. 2024 | Active Inference and Social Actors: Towards a Neuro-Bio-Social Theory of Brains and Bodies in Their Worlds | p. 333 · defined · Other decomposition into epistemic and pragmatic value: "the sum of the epistemic value (or information gain) and pragmatic value" | [](https://doi.org/10.1007/s11577-024-00936-4) |
| Albarracin et al. 2024 | Shared Protentions in Multi-Agent Active Inference | p. 6 · derived · Rearranged into risk and ambiguity: "The expected free energy can also be rearranged in terms of risk and ambiguity, namely, the divergence between anticipated and preferred outcomes and the imprecision of outcomes, given their causes" | [](https://doi.org/10.3390/e26040303) |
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