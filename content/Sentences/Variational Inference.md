[[Variational Free Energy|Variational free energy]] is an upper bound on the, mostly intractable, [[Surprise|surprise]]. It becomes exact when the variational density equals the true posterior.
***
$$\mathcal{F}(D, \theta) = \mathbb{E}_{q(H|D)}[\ln q(H|D;\theta)-\ln p(H,D)]
$$
$$ = D_{KL}[q(H|D;\theta)\|p(H|D)]- \ln p(D)$$
$$ \geq - \ln p(D) $$
commonly written as:
$$ F[Q, y] = \underbrace{D_{KL}[Q(x)\|P(x|y)]}_{Divergence}-\underbrace{\ln P(y)}_{Evidence} $$
***
### Evidence
##### Supporting

| Handle                      | Title                                                                  | Summary of relevant evidence | Link                                                                                                 |
| --------------------------- | ---------------------------------------------------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------- |
| Millidge et al. 2021        | A Mathematical Walkthrough and Discussion of the Free Energy Principle | p. 11                        | [](http://arxiv.org/abs/2108.13343)                                                                  |
| Parr, Pezzulo, Friston 2022 | Active Inference Textbook configuration.                               | p. 28 & 30                   | [](https://direct.mit.edu/books/oa-monograph/5299/Active-InferenceThe-Free-Energy-Principle-in-Mind) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 7 · argued · "represents an upper bound of the surprise of observed states, according to an internal model of the environment" | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 13 · derived · "This free energy constitutes a bound on the surprise, which is exact when the variational distribution […] is equal to the reference distribution" | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 14 · derived · Minimizing free energy approximates the external-state posterior: "that minimizes the variational free energy is equivalent to approximating the distribution" | [](http://arxiv.org/abs/2105.11203) |
| Friston 2019 | A Free Energy Principle for a Particular Physics | p. 96 · derived · "variational free energy is an upper bound on the surprisal of blanket states, as opposed to particular states" | [](https://arxiv.org/abs/1906.10184) |
| Albarracin et al. 2023 | Mapping Husserlian Phenomenology onto Active Inference | p. 2 · cited (Friston) · Bound in place of an intractable quantity: "Instead we consider an upper bound on surprisal called 'variational free energy'" | [](https://arxiv.org/abs/2208.09058) |
##### Counter
| Handle | Title | Summary of relevant evidence | Link |
| ------ | ----- | ---------------------------- | ---- |
|        |       |                              |      |

***
### Connections
Used to approximate [[Sentences/Self-evidencing|Self-evidencing]]
Used to trace and minimize the Variational Free Energy [[The Free-Energy Principle]]

Assumes [[Surprise is negative log steady-state probability]]

Can be recomposed to [[Jaynes's maximum entropy principle]]
and [[Occam's Razor]]
***
##### Metadata
***
#Sentence

#Derivation

- [ ] WiP
