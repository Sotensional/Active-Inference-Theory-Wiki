There is a smooth and differentiable mapping of the most likely [[Internal State|internal state]] to the most likely [[External State|external state]] given a [[Blanket State|blanket state]].
***
Definition of most likely internal and external states given a blanket state:
$$ e(b) = \text{argmax}_e \, p(e|b) $$
$$ i(b) = \text{argmax}_i \, p(i|b) $$
Definition of $\sigma$ to be the mapping that holds true to:
$$ e(b) = \sigma(i(b)) $$
***
### Evidence
##### Supporting

| Handle               | Title                                                                  | Summary of relevant evidence | Link                                |
| -------------------- | ---------------------------------------------------------------------- | ---------------------------- | ----------------------------------- |
| Millidge et al. 2021 | A Mathematical Walkthrough and Discussion of the Free Energy Principle | p. 12                        | [](http://arxiv.org/abs/2108.13343) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 17 · assumed · "There is a smooth and differentiable function […] that maps between the most likely internal and external states given a blanket state" | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 15 · defined · "describe change in internal and external states through variables encoding the most likely […] internal and external states conditioned on the blanket" | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 15 · argued · Modes and expectations coincide in Gaussian systems: "in some cases the expectation has been proposed as an alternative statistic. However, in the case of Gaussian systems these two functions are equivalent" | [](http://arxiv.org/abs/2105.11203) |
| Friston 2019 | A Free Energy Principle for a Particular Physics | p. 96 · argued · "The existence of this smooth […] is assured because for every point in blanket space there is a unique pair of conditional modes in the external and internal state-space" | [](https://arxiv.org/abs/1906.10184) |
##### Counter
| Handle | Title | Summary of relevant evidence | Link |
| ------ | ----- | ---------------------------- | ---- |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 15 · argued · "function can imply problems in some cases (e.g. if it is non-differentiable), and in some cases the expectation has been proposed as an alternative statistic" | [](http://arxiv.org/abs/2105.11203) |

***
### Connections
Needs no Markov blanket in linear systems: [[Synchronisation map does not depend on Markov blankets]]
leads to the creation of a [[Synchronisation Manifold]]
Exists under conditions in [[Linear OU Processes have Mappings]]
Creates a space of distributions of internal states over external states[[Representation Manifold]]

Assuming: 
[[Assuming injectivity between internal and blanket states]]
[[Assuming the argmax is unique]]

***
##### Metadata
***
#Sentence 

#Regular