---
title: Dossier 6 - Methode und Grenzen
---
[[Dossier 0 - Übersicht|Zur Übersicht]]

Auf dieser Seite: [[#Grundlage]] · [[#Theoriezweige]] · [[#Gruppen]] · [[#Weitere Berechnungen]] · [[#Zwei Gegenrechnungen]] · [[#Grenzen]]

## Grundlage

Ausgewertet wurde `main` im Stand [86f50af8](https://github.com/Sotensional/Active-Inference-Theory-Wiki/commit/86f50af8dea0ec901bd0f2435b67f14bf50df427) vom 2. Januar 2027: 1219 Sätze, 2879 Linien, 3024 Belegzeilen, 49 Quellen. Jeder Satz wurde mit Aussage, Belegen, Gegenbelegen und Verbindungen gelesen. Die Quellen selbst wurden nur dort noch einmal aufgeschlagen, wo es auf den Wortlaut ankam.

| Berechnet | Gedeutet |
|---|---|
| Zahl der Sätze, Linien, Quellen und Schritte | Namen der Gruppen und Regionen |
| Einteilung in 19 Gruppen | Zusammenfassung zu fünf Regionen |
| Erwartete Linien zwischen zwei Gruppen | Auswahl der Lücken, die inhaltlich zählen |
| Was auf welcher Grundlage ruht, Kreise, fehlende Grundlagen | Zwölf Denkfiguren |
| Häufigkeit der Begriffe | Art der Widersprüche, Unterschiede der Begriffe, alle Vorschläge |

## Theoriezweige

Die Zuordnung folgt der Quelle, nicht dem Inhalt. Ein Satz mit Quellen aus zwei Zweigen zählt bei beiden. In Klammern steht die Zahl der Sätze.

| Zweig | Sätze | Quellen |
|---|---|---|
| Active Inference | 239 | Friston 2019 (75), Millidge et al. 2021 (63), Aguilera et al. 2022 (51), Albarracin et al. 2024 (21), Fields et al. 2025 (21), Ramstead et al. 2019 (19), Fields & Levin 2020 (18), Friston et al. 2024b (18), Albarracin et al. 2023 (15), Bruineberg et al. 2021 (14), Waade et al. 2025 (14), Constant et al. 2019 (13), Veissière et al. 2020 (13), Cheadle et al. 2024 (12), Guénin-Carlut 2026 (12), McMillen & Levin 2024 (12), Friston et al. 2024 (11), Friston & Frith 2015 (10), Fox 2021 (8), Hartwig & Peters 2021 (7), Parr, Pezzulo, Friston 2022 (3), Da Costa et al. 2021 (2), Ashby 1958 (1), Bennett 2003 (1), Bruineberg & Rietveld 2014 (1), Bérut et al. 2015 (1), Conant & Ashby 1970 (1), Evans 2003 (1), Friston 2010 (1), Garanin 2021 (1), Hohwy 2016 (1), Landauer 1961 (1), Parr et al. 2020 (1) |
| Autonomie | 23 | Di Paolo et al. 2022 (15), Bertschinger et al. 2006 (8) |
| Systemtheorie | 451 | Fuchs 2015 (206), Luhmann-Lexikon 2005 (167), Luhmann 2008 (106), Luhmann 2005 (84), Luhmann 2014 (16), Luhmann 1991 (14), Dittrich et al. 2003 (12), Leydesdorff 2008 (12), Klüver & Klüver 2007 (11), Fuchs o. J. (10), Kron et al. 2003 (7) |
| Tomasello | 59 | Tomasello 2024 (59) |
| Löffler | 513 | Löffler 2019 (512), Löffler 2023 (3) |

## Gruppen

Für die Gruppen zählt nur, welche Sätze verbunden sind, nicht der Typ und die Richtung der Linie. Gesucht wurden sie mit dem Leiden-Verfahren ([Traag et al. 2019](https://doi.org/10.1038/s41598-019-41695-z)).

- **Zufall:** Das Verfahren liefert bei jedem Durchlauf etwas anderes. Zwei Durchläufe stimmen nur mäßig überein (bereinigter Rand-Index 0,34 bis 0,44, wobei 1 völlige Übereinstimmung heißt). Deshalb wurden 200 Durchläufe gerechnet. Sätze, die in mindestens 30 % davon zusammenlagen, wurden verbunden und erneut gruppiert, bis die Durchläufe übereinstimmten.
- **Auflösung:** Wie fein die Gruppen sind, legt ein Regler fest. Er steht hier auf 1,4. Bei 1,0 entstehen 12 statt 19 Gruppen, und beide Einteilungen stimmen nur zum Teil überein (Rand-Index 0,57).
- **Güte:** Die Modularität beträgt 0,59. Die Gruppen sind also deutlich, aber ihre Ränder sind unscharf.

Wie fest eine Gruppe ist, zeigt der Anteil der Durchläufe, in denen zwei ihrer Sätze zusammenlagen:

A1 0,74 · E5 0,71 · B2 0,50 · B3 0,50 · E3 0,50 · A2 0,45 · B4 0,45 · B1 0,44 · C4 0,43 · E4 0,40 · D2 0,37 · D3 0,37 · E1 0,36 · C1 0,35 · C3 0,35 · D1 0,33 · C5 0,30 · C2 0,26 · E2 0,23

A1 und E5 sind fest. Bei E2 und C2 hätte ein anderer Durchlauf viele Sätze anders zugeordnet.

## Weitere Berechnungen

- **Erwartete Linien:** Jeder Satz behält die Zahl seiner Linien, die Partner werden zufällig gezogen. Weniger Linien als erwartet sind zwischen zwei Gruppen normal, weil Gruppen nach innen dicht sind. Auffällig ist nur, wie groß der Abstand ist.
- **Ruhen auf:** Gezählt werden alle Sätze, die über `Derivation from` und `Assumes` zu einer Grundlage führen, auch über mehrere Schritte.
- **Häufigkeit der Begriffe:** Gesucht wurde nach englischen Wortformen in Titel und Aussage. Umschreibungen und die deutschen Zitate in den Belegen zählen nicht mit.
- **Vorschläge für Linien:** Ein Sprachmodell hat Satzpaare gesucht, die einander ähnlich sind, im Netz aber mindestens drei Schritte auseinanderliegen. Andere Paare fielen beim Lesen auf. Ausgewählt und begründet wurde erst, nachdem beide Sätze gelesen waren.

## Zwei Gegenrechnungen

[[Dossier 3 - Widersprüche#^w26|W26]] und [[Dossier 3 - Widersprüche#^w35|W35]] betreffen zwei Schritte in Friston 2019. Beide lassen sich an einem einfachen Beispiel prüfen: einem linearen System mit drei Zuständen (außen, Decke, innen), in dem außen und innen nicht direkt aufeinander wirken. Der Code läuft so, wie er hier steht.

```python
import numpy as np
from scipy.linalg import solve_continuous_lyapunov

# Reihenfolge: außen, Decke, innen.
# Außen und innen wirken nicht direkt aufeinander.
J = np.array([[-1, 0.5, 0], [0.8, -1, -0.4], [0, 0.6, -1]])
# Kovarianz im stationären Zustand
S = solve_continuous_lyapunov(J, -2 * np.eye(3))

# W35: Sind außen und innen unabhängig, wenn die Decke bekannt ist?
P = np.linalg.inv(S)
print(-P[0, 2] / np.sqrt(P[0, 0] * P[2, 2]))  # 0.146, also nein

# W26: Stimmen beide Größen für die äußeren Zustände überein?
# (Die Decke hat den Wert 1.)
E = S[:, 1] / S[1, 1]  # bedingte Mittelwerte
flow = J @ E           # Mittelwert der Änderung
print(E[0] * flow[1], flow[0])  # -0.36 gegen -0.07, also nein
```

- **[[Dossier 3 - Widersprüche#^w35|W35]]:** Obwohl außen und innen entkoppelt sind, bleiben sie statistisch abhängig, auch wenn man die Decke kennt. Das ist kein Sonderfall: Von 20.000 zufällig gewählten stabilen Systemen dieser Form zeigen 95 % eine bedingte Korrelation über 0,01, im Median 0,12. Die Abhängigkeit verschwindet, wenn zwischen den Blöcken keine solenoidale Kopplung besteht. Diese Zusatzannahme ([[Assuming no solenoidal coupling between blocks]]) fehlt dem Satz [[Uncoupled flows imply a Markov blanket]] bisher.
- **[[Dossier 3 - Widersprüche#^w26|W26]]:** Die Änderung des bedingten Mittelwerts (−0,36) ist nicht der bedingte Mittelwert der Änderung (−0,07).

Beide Rechnungen sind Gegenbeispiele. Sie zeigen, dass die Schritte nicht immer gelten, und nicht, dass sie nie gelten.

## Grenzen

- **Auswahl der Quellen:** Löffler 2019, Fuchs 2015 und das Luhmann-Lexikon wurden sehr gründlich ausgewertet, viele Aufsätze nur in ihren Kernaussagen. Ein großer Zweig ist deshalb nicht wichtiger als ein kleiner ([[Dossier 2 - Offene Fragen#^r3|R3]]).
- **Herkunft der Linien:** Die meisten Sätze und Linien hat selbst ein KI-Assistent vorgeschlagen. Muster im Netz können deshalb auch dessen Gewohnheiten zeigen, zum Beispiel bei der Wahl zwischen `Supports` und `Relates`.
- **Keine zweite Meinung:** Die Art der Widersprüche, die Denkfiguren und die Begriffsunterschiede hat ein einziger Durchgang bestimmt. Eine unabhängige zweite Zuordnung fehlt.
- **Momentaufnahme:** Jede Änderung an den Sätzen verschiebt die Zahlen. Das Dossier wird nicht automatisch erneuert.
