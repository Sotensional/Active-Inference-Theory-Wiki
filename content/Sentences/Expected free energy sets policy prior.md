The [[Terms/Prior|prior]] probability of a [[Terms/Policy|policy]] decreases with its [[Terms/Expected Free Energy|expected free energy]].
***
$$ p(a^k|\pi_0) \approx \mathrm{softmax}(-G(a^k)) $$
$a^k$: policy $k$, a sequence of active states; $\pi_0$: present states of the particle; $G$: expected free energy. In the paper $k$ is $i$ and the softmax function is $\boldsymbol{\sigma}$.
***
### Evidence
##### Supporting

| Handle | Title | Summary of relevant evidence | Link |
| ------ | ----- | ---------------------------- | ---- |
| Friston 2019 | A Free Energy Principle for a Particular Physics | p. 112 · argued · "the expected free energy furnishes prior beliefs about policies" | [](https://arxiv.org/abs/1906.10184) |
| Friston 2019 | A Free Energy Principle for a Particular Physics | p. 134 · derived · "the prior surprisal […] of the i-th policy […], given an initial state […], is upper bounded by an expected free energy comprising risk and ambiguity" | [](https://arxiv.org/abs/1906.10184) |
| Friston 2019 | A Free Energy Principle for a Particular Physics | p. 111 · assumed · "the prior belief that policies should be selected to minimise expected free energy" | [](https://arxiv.org/abs/1906.10184) |
| Friston 2019 | A Free Energy Principle for a Particular Physics | p. 112 · argued · Beliefs about policies differ from active states: "beliefs about policies – encoded by internal states – are distinct from the active states of the agent's Markov blanket" | [](https://arxiv.org/abs/1906.10184) |
##### Counter
| Handle | Title | Summary of relevant evidence | Link |
| ------ | ----- | ---------------------------- | ---- |
|        |       |                              |      |

***
### Connections
Derivation from [[Expected free energy bounds future surprisal]]
Assumes [[Preferences are the steady-state density]]
Relates [[Active inference follows from free energy descent]]

***
##### Metadata
***
#Sentence

#Derivation
