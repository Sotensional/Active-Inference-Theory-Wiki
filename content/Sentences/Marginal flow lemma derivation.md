Averaged over the [[Internal State|internal states]], the flow of the [[External State|external states]] depends only on the gradients of the steady-state density over external and [[Blanket State|blanket states]].
Mathematical derivation of this Marginal Flow Lemma from the [[Ao Decomposition]] and the [[Markov Blanket Condition]]; forming in the last formulation the formula for [[Sentences/Self-evidencing|Self-evidencing]].
***
$$ \mathbb{E}_{p^*(i|e,b)}[f_e(x)] = (\Gamma_{e,e} - Q_{e,e})\nabla_e \ln p^*(e,b) - Q_{e,b}\nabla_b \ln p^*(e,b) $$

using the marginal flow lemma, while $\alpha = (a, i)$: 

$$ f_\alpha(x) = (\Gamma_{\alpha\alpha} − Q_{\alpha\alpha})\nabla_\alpha \ln p^*(i, s, a) $$

series of mathematical ‘inflationary devices’ (adding and subtracting the same quantity, so the total is 0, in order to introduce it to the equation) to express this surprisal in terms of its interaction with the external states beyond the blanket.

$$ − \ln p^*(i, s, a) = E_{p^*(e|i,s,a)}  [ − \ln p^*(i, s, a)]$$
$$ = E_{p^*(e|i,s,a)}  [ \ln p^*(e|i, s, a) − \ln p^*(e, i, s, a)]$$
$$ = E_{p^*(e|i,s,a)}  [ \ln p^*(e|i, s, a) − \ln p^*(i,s,a|e) - \ln p^*(e)]$$
$$ = \underbrace{E_{p^*(e|i,s,a)}  [ -\ln p^*(i,s,a|e)]}_{\text{Inaccuracy}} + \underbrace{D_{KL}[p^*(e|i,s,a)\|p(e)]}_{\text{Complexity}}$$
***
### Evidence
##### Supporting

| Handle               | Title                                                                  | Summary of relevant evidence | Link                                 |
| -------------------- | ---------------------------------------------------------------------- | ---------------------------- | ------------------------------------ |
| Friston 2019 | A Free Energy Principle for a Particular Physics | pp. 17–18 · derived · "the marginal flow […] of any subset of states […], averaged under the complement of another […] can be expressed in terms of the gradients of the logarithm of the corresponding marginal density" | [](https://arxiv.org/abs/1906.10184) |
| Millidge et al. 2021 | A Mathematical Walkthrough and Discussion of the Free Energy Principle | p. 10; the printed formula averages over $e$ and omits the logarithm in the last term, corrected here | [](http://arxiv.org/abs/2108.13343)  |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 15 · defined · "the average flow of the system (or marginal flow) conditioned on the blanket […] can be computed from the SDE decomposition" | [](http://arxiv.org/abs/2105.11203) |
| Friston 2019 | A Free Energy Principle for a Particular Physics | p. 17 · derived · Uncoupled flow equals its average: "if the flow of one subset of states does not depend on another, then it becomes the flow expected under the second subset" | [](https://arxiv.org/abs/1906.10184) |
| Friston 2019 | A Free Energy Principle for a Particular Physics | p. 18 · derived · Expected flow follows own marginal density: "averaged over all other states depends only on the gradients of its marginal density, provided there is no solenoidal coupling with its complement" | [](https://arxiv.org/abs/1906.10184) |
##### Counter
| Handle | Title | Summary of relevant evidence | Link |
| ------ | ----- | ---------------------------- | ---- |
|        |       |                              |      |

***
### Connections
Derivation from the [[Ao Decomposition]] after addition of the [[Markov Blanket Condition]]
Formulation of [[The Free-Energy Principle]]
Is traceable by [[Variational Inference]]
Can be used to derive [[Active Inference reduces Inaccuracy]]
The link to free energy assumes [[Assuming no solenoidal coupling between blocks]] (Millidge et al. 2021, Appendix 10.3.2)
The formula for $\alpha$ assumes [[Assuming solenoidal coupling within autonomous states]]
***
##### Metadata
***
#Sentence

#Derivation 
