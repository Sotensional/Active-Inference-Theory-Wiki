The dynamics of the most likely [[Terms/Internal State|internal states]] can be described as minimizing the [[Terms/Variational Free Energy|variational free energy]] about [[Terms/External State|external states]].
***
$$ \frac{d\,i(b)}{dt} \approx (\nabla_{i(b)}\sigma)^{-1}(Q_{ee} - \Gamma_{ee})(\nabla_{i(b)}\sigma)^{-1}\, \nabla_{i(b)}\, \mathfrak{I}(\sigma(i(b)), b) $$
$i(b)$: most likely internal states given the blanket states $b$; $\sigma$: map from the most likely internal to the most likely external states; $Q_{ee}$, $\Gamma_{ee}$: solenoidal and dissipative matrices of the external states, printed without indices in the paper; $\mathfrak{I}(e, b) = -\ln p^*(e, b)$: surprise. In the paper $i(b)$ is $\mathbf{m}_x(\mathbf{b})$.
***
### Evidence
##### Supporting

| Handle | Title | Summary of relevant evidence | Link |
| ------ | ----- | ---------------------------- | ---- |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 14 · cited (Friston 2009 [7]; Kim 2018 [45]; Da Costa et al. 2021 [46]) · "a system displaying a Markov blanket minimizes the free energy functional by implementing a gradient descent scheme referred to as recognition dynamics" | [](http://arxiv.org/abs/2105.11203) |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 18 · derived · "the dynamics of the most likely internal states can be described as minimizing the variational free energy about external states" | [](http://arxiv.org/abs/2105.11203) |
| Millidge et al. 2021 | A Mathematical Walkthrough and Discussion of the Free Energy Principle | p. 17 · derived · "the dynamics that allows it to do so are precisely those of a gradient descent on the variational free energy" | [](http://arxiv.org/abs/2108.13343) |
| Friston 2019 | A Free Energy Principle for a Particular Physics | p. 97 · derived · Internal mode descends surprisal of external mode: "the flow of the internal mode is effectively performing a gradient descent on the surprisal of the external mode" | [](https://arxiv.org/abs/1906.10184) |
##### Counter
| Handle | Title | Summary of relevant evidence | Link |
| ------ | ----- | ---------------------------- | ---- |
| Aguilera et al. 2022 | How particular is the physics of the free energy principle? | p. 31 · argued · No state follows free energy without flow equivalence: "then there is no variable in the system that behaves following a gradient descent on the free energy" | [](http://arxiv.org/abs/2105.11203) |
| Friston 2019 | A Free Energy Principle for a Particular Physics | p. 99 · argued · Free energy minimum is never reached dynamically: "Clearly, these solutions never obtain in a dynamic setting; however, they can be recovered in a moving frame of reference, supplied by generalised coordinates of motion" | [](https://arxiv.org/abs/1906.10184) |

***
### Connections
Derivation from [[Most likely external states descend free energy]]
Derivation from [[Synchronisation map links rates of most likely states]]
Assumes [[Assuming an invertible synchronisation map gradient]]
Supports [[The Free-Energy Principle]]

***
##### Metadata
***
#Sentence

#Derivation
