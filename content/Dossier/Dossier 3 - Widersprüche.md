---
title: Dossier 3 - Widersprüche
---
[[Dossier 0 - Übersicht|Zur Übersicht]]

Auf dieser Seite: [[#Vier Arten von Widerspruch]] · [[#Muster]] · [[#Rechnerisch oder logisch entscheidbar]] · [[#Echte Gegensätze]] · [[#Verschiedene Begriffe]] · [[#Verschiedene Reichweite]] · [[#Spannungen, die noch nicht im Netz stehen]]

## Vier Arten von Widerspruch

Im Netz sind 37 Widersprüche eingetragen. Für jeden wurden beide Sätze mit ihren Belegen gelesen und einer von vier Arten zugeordnet. Die Zuordnung ist ein Vorschlag.

| Art | Was sie bedeutet | Zahl | Was mit der Linie geschieht |
|---|---|---|---|
| Rechnerisch oder logisch entscheidbar | Eine Rechnung oder ein logischer Schluss klärt, wer recht hat. | 6 | behalten, bis das Ergebnis eingetragen ist |
| Echter Gegensatz | Die Quellen behaupten wirklich Verschiedenes. | 14 | behalten und weiterverfolgen |
| Verschiedene Begriffe | Die Quellen meinen mit demselben Wort Verschiedenes. | 10 | Begriff trennen, danach meist `Limits` |
| Verschiedene Reichweite | Beide Sätze gelten, aber nicht überall. | 7 | sofort in `Limits` ändern |

![[Dossier_Widersprueche.png]]

Jede Kachel ist ein Widerspruch mit seiner Nummer und den Gruppen der beiden Sätze. Die Farben zeigen, aus welchem Zweig sie belegt sind.

## Muster

| Zwischen | Rechnung, Logik | Echt | Begriffe | Reichweite | Zusammen |
|---|---|---|---|---|---|
| Systemtheorie und Löffler | – | 7 | 2 | 4 | 13 |
| innerhalb der Active Inference | 6 | 1 | – | – | 7 |
| Active Inference und Systemtheorie | – | 1 | 5 | – | 6 |
| innerhalb der Systemtheorie | – | 3 | 1 | – | 4 |
| Tomasello und Systemtheorie | – | 1 | – | 2 | 3 |
| Tomasello und Active Inference | – | 1 | 1 | 1 | 3 |
| Active Inference und Löffler | – | – | 1 | – | 1 |

- Active Inference und Systemtheorie streiten seltener, als es aussieht. Fünf der sechs Widersprüche beruhen auf verschiedenen Begriffen, vier davon auf „meaning“ ([[Dossier 5 - Abweichende Begriffe|Dokument 5]]). Echt ist nur [[#^w13|W13]]: Wählt die Umwelt aus oder das System selbst?
- Löffler und die Systemtheorie trennt am meisten. Sieben der 13 Widersprüche sind echt, und die meisten gehen auf eine Frage zurück: Folgt die Geschichte einem Gesetz ([[Dossier 2 - Offene Fragen#F7 Hat die Geschichte eine Richtung?|F7]])?
- Innerhalb der Active Inference geht es um Mathematik. Sechs der sieben Widersprüche lassen sich durch Rechnung oder Logik entscheiden, zwei sind schon nachgerechnet ([[Dossier 6 - Methode und Grenzen|Dokument 6]]).
- Die Systemtheorie ist sich an vier Stellen selbst nicht einig. An allen vieren ist Fuchs beteiligt.
- Die meisten Widersprüche liegen in C2 (sieben), A1 und C3 (je sechs). Keinen gibt es in A2, C5, E3 und E5. Für A2 ist das auffällig, weil dort drei verschiedene Begriffe von Ziel nebeneinanderstehen.

**Was sich sofort erledigen lässt:** Zehn Widersprüche können ohne weitere Klärung `Limits` werden: [[#^w3|W3]], [[#^w8|W8]], [[#^w12|W12]], [[#^w14|W14]], [[#^w17|W17]], [[#^w30|W30]], [[#^w31|W31]], [[#^w33|W33]], [[#^w34|W34]] und [[#^w37|W37]]. Sechs weitere folgen, sobald der Begriff geklärt ist: [[#^w1|W1]], [[#^w6|W6]], [[#^w11|W11]], [[#^w18|W18]], [[#^w23|W23]] und [[#^w24|W24]].

## Rechnerisch oder logisch entscheidbar

- [ ] **W32** [[Systems generally do not appear to infer]] gegen [[The Free-Energy Principle]] ^w32

    - Das ist der Kernkonflikt der Wiki. Das Free Energy Principle sagt, selbsterhaltende Systeme ließen sich als Bayes'sche Inferenz deuten. Aguilera et al. und Millidge et al. bestreiten das für den allgemeinen Fall.
    - **Vorschlag:** `Contradicts` behalten. Einen Satz ergänzen, der die Bedingungen nennt, unter denen die Deutung zulässig ist ([[Dossier 2 - Offene Fragen#F1 Wann darf man ein System als Inferenz beschreiben?|F1]]). Der Hinge bleibt dann stehen, seine Reichweite wird sichtbar.

- [ ] **W4** [[Average descent does not guarantee actual descent]] gegen [[Assuming average free energy descent suffices]] ^w4

    - Der Einwand trifft genau den Schritt vom mittleren Fluss zum tatsächlichen Verhalten.
    - **Vorschlag:** `Contradicts` behalten. Zusammen mit [[#^w32|W32]] entscheiden, denn die Annahme trägt den Inferenzanspruch.

- [ ] **W5** [[Average flow does not describe system behaviour]] gegen [[Assuming average free energy descent suffices]] ^w5

    - Derselbe Schritt, allgemeiner begründet: Der Mittelwert beschreibt ein verrauschtes System nicht.
    - **Vorschlag:** `Contradicts` behalten. [[#^w4|W4]] und [[#^w5|W5]] gehören zusammen und lassen sich gemeinsam erledigen.

- [ ] **W26** [[Rates of averages differ from average rates]] gegen [[Assuming most likely states follow average flow]] ^w26

    - Die Änderung des Mittelwerts und der Mittelwert der Änderung sind verschiedene Größen. Eine Gegenrechnung an einem linearen System mit drei Zuständen ergibt −0,36 gegen −0,07.
    - **Vorschlag:** `Contradicts` behalten und die Annahme als Sonderfall kennzeichnen. Sechs Sätze hängen an ihr, vor allem [[Most likely external states descend free energy]].

- [ ] **W35** [[Uncoupled flows imply a Markov blanket]] gegen [[Interface, blanket and solenoidal decoupling are independent]] ^w35

    - Der Satz ist ohne Zusatzannahme falsch. In einer Gegenrechnung sind innere und äußere Flüsse entkoppelt, trotzdem bleibt eine bedingte Korrelation von 0,15. Ohne solenoidale Kopplung zwischen den Blöcken verschwindet sie.
    - **Vorschlag:** In [[Uncoupled flows imply a Markov blanket]] die Zeile `Assumes` [[Assuming no solenoidal coupling between blocks]] ergänzen. Dann wird aus dem Widerspruch eine Bedingung (`Limits`).

- [ ] **W30** [[Steady state excludes historicity]] gegen [[Assuming systems show NESS]] ^w30

    - Der Satz ist bedingt formuliert: Wenn ein System im stationären Zustand bleibt, hat es keine Geschichte. Das widerlegt nicht, dass Systeme stationär sind.
    - **Vorschlag:** In `Limits` ändern. Der eigentliche Widerspruch fehlt noch im Netz und steht unter [[#^s1|S1]].

## Echte Gegensätze

- [ ] **W19** [[Human history is a regular process]] gegen [[Evolution changes structures without a plan]] ^w19

    - Für Löffler folgt die Geschichte universalen Entwicklungsprinzipien. Für Luhmann schreibt kein inneres Gesetz eine Richtung vor.
    - **Vorschlag:** Behalten. Das ist die tiefste Trennlinie zwischen Löffler und der Systemtheorie ([[Dossier 2 - Offene Fragen#F7 Hat die Geschichte eine Richtung?|F7]]). [[#^w13|W13]], [[#^w17|W17]], [[#^w20|W20]] und [[#^w25|W25]] hängen mit ihr zusammen.

- [ ] **W25** [[Observers form by a regularity outside them]] gegen [[All order is relative to a system]] ^w25

    - Löffler nimmt Regelmäßigkeiten an, die unabhängig vom Beobachter bestehen. Luhmann kennt Ordnung nur relativ zu einem System.
    - **Vorschlag:** Behalten. Hier trennen sich Realismus und Konstruktivismus. Der Gegensatz steht hinter vielen schwächeren Spannungen.

- [ ] **W9** [[Comparing past world relations gives an outside view]] gegen [[Society has no external observer]] ^w9

    - Löffler will die Grenze des eigenen Weltbezugs durch den Vergleich vergangener Weltbezüge überwinden. Luhmann kennt keinen Platz außerhalb der Gesellschaft.
    - **Vorschlag:** Behalten, bis geklärt ist, ob „außerhalb“ bei Löffler die Epoche oder die Gesellschaft meint ([[Dossier 2 - Offene Fragen#F8 Lässt sich die Gesellschaft von außen beschreiben?|F8]]). Im ersten Fall genügt `Limits`.

- [ ] **W10** [[Coordination needs expectations about expectations]] gegen [[Shared models dissolve mutual modelling regress]] ^w10

    - Tomasello verlangt Erwartungen über Erwartungen. Friston und Frith halten ein gemeinsames Modell für ausreichend, der Regress entfalle dann.
    - **Vorschlag:** Behalten und in einer Simulation prüfen ([[Dossier 2 - Offene Fragen#F4 Reicht ein gemeinsames Modell, oder braucht Koordination Erwartungen über Erwartungen?|F4]]).

- [ ] **W13** [[Environments select which meanings last]] gegen [[Evolution is self-selection, not environmental selection]] ^w13

    - Strittig ist, wo ausgewählt wird: in der Umwelt (Fields und Levin) oder durch das System selbst (Luhmann).
    - **Vorschlag:** Behalten. Prüfen, ob [[Niches appear to infer their agents]] eine dritte Lösung anbietet, weil sich dort System und Nische gegenseitig anpassen.

- [ ] **W20** [[Knowledge is selected by its expected effects]] gegen [[Knowledge evolves without rational control]] ^w20

    - Löffler lässt Wissen danach auswählen, welche Wirkung man von ihm erwartet. Im Lexikon ist Wissensevolution weder beabsichtigt noch steuerbar.
    - **Vorschlag:** Behalten. Klären, ob Löffler damit nur die technologische Zivilisation meint. Dann wäre `Limits` richtig.

- [ ] **W15** [[Fields change together because agents are integrated whole]] gegen [[Function systems evolve separately]] ^w15

    - Löffler lässt Wirtschaft, Medien und Politik gemeinsam umschlagen, Luhmann getrennt evolvieren.
    - **Vorschlag:** Behalten. Die Sätze könnten verschiedene Zeiträume betreffen: gemeinsamer Umschlag an Epochengrenzen, getrennte Entwicklung dazwischen. Wenn das trägt, diese Bedingung als eigenen Satz aufnehmen.

- [ ] **W16** [[Fields change together because agents are integrated whole]] gegen [[Ideas evolve apart from social structure]] ^w16

    - Dieselbe Frage für Ideen und Sozialstruktur.
    - **Vorschlag:** Zusammen mit [[#^w15|W15]] entscheiden.

- [ ] **W21** [[Meaning systems cannot be counted]] gegen [[Environments contain other systems]] ^w21

    - Gegensatz innerhalb der Systemtheorie: Für Luhmann enthält die Umwelt andere Systeme, für Fuchs lassen sich Sinnsysteme nicht wie Dinge nebeneinanderstellen.
    - **Vorschlag:** Behalten. Von der Antwort hängt ab, ob [[Social and psychic systems are mutual environments]] wörtlich gemeint sein kann.

- [ ] **W22** [[Minds can observe themselves through their bodies]] gegen [[Self-observation relies on socially supplied signs]] ^w22

    - Auch hier Luhmann gegen Fuchs: Luhmann genügt der wahrgenommene Körper zur Selbstbeobachtung, Fuchs verlangt soziale Zeichen.
    - **Vorschlag:** Behalten. Mit [[#^w27|W27]] zusammen lesen.

- [ ] **W27** [[Reflection does not depend on culture]] gegen [[Self-observation relies on socially supplied signs]] ^w27

    - Tomasello schließt aus Versuchen mit Menschenaffen, dass Reflexion keine Kultur braucht. Fuchs bindet Selbstbeobachtung an soziale Zeichen.
    - **Vorschlag:** Behalten und „Reflexion“ bestimmen. Tomasello meint die Überwachung eigener Entscheidungen, Fuchs die Bezeichnung des eigenen Bewusstseins.

- [ ] **W28** [[Sensory data limit experience without entering it]] gegen [[Systems experience what is written on their boundaries]] ^w28

    - Gegensatz innerhalb der Active Inference: Erlebt wird, was auf der Grenze steht, oder nur, was daraus erschlossen wird.
    - **Vorschlag:** Behalten. [[Agents do not experience their model parameters]] ist der geeignete dritte Satz, um beide Positionen zu vergleichen.

- [ ] **W29** [[Social systems have no memory of their own]] gegen [[Writing shifts memory to social systems]] ^w29

    - Gegensatz innerhalb der Systemtheorie: Fuchs spricht sozialen Systemen jedes Gedächtnis ab, das Lexikon lässt es mit der Schrift in sie übergehen.
    - **Vorschlag:** Behalten. Mit der Bestimmung von Gedächtnis als laufender Prüfung in [[Memory is ongoing consistency checking]] könnte sich der Gegensatz auflösen ([[Dossier 2 - Offene Fragen#F11 Haben soziale Systeme ein Gedächtnis?|F11]]).

- [ ] **W36** [[Understanding may not require a subject]] gegen [[Only minds can supply understanding]] ^w36

    - Fuchs bindet Verstehen an Bewusstsein. Löffler hält es für möglich, dass Informationssysteme diese Bindung auflösen.
    - **Vorschlag:** Behalten. Für KI-Systeme ist das die wichtigste offene Frage der Wiki ([[Dossier 2 - Offene Fragen#F10 Kann verstehen, wer kein Bewusstsein hat?|F10]]).

## Verschiedene Begriffe

- [ ] **W2** [[All living systems create meaning]] gegen [[Only meaning systems are observers]] ^w2

    - „Meaning“ heißt bei Fields und Levin: ein Unterschied, der für das Handeln zählt. Bei Luhmann heißt es: Aktuelles vor einem Horizont von Möglichem.
    - **Vorschlag:** Zuerst „meaning“ trennen ([[Dossier 5 - Abweichende Begriffe|Dokument 5]]). Strittig bleibt dann nur, ob Organismen beobachten. Der passende Gegensatz dafür ist [[Only meaning systems are observers]] gegen [[Observation shapes the structure of systems]], bisher als `Limits` eingetragen.

- [ ] **W6** [[Bodies process differences without distinguishing them]] gegen [[All living systems create meaning]] ^w6

    - Wie [[#^w2|W2]]. Fuchs bestreitet nicht, dass Körper auf Unterschiede reagieren. Er nennt das nur nicht Sinn.
    - **Vorschlag:** Nach der Trennung der Begriffe in `Limits` ändern.

- [ ] **W23** [[Minds only quote meaning]] gegen [[All living systems create meaning]] ^w23

    - Wie [[#^w2|W2]]. Fuchs spricht von Sinn, den die Gesellschaft bereitstellt, Fields und Levin von organischer Bedeutung.
    - **Vorschlag:** Nach der Trennung der Begriffe in `Limits` ändern.

- [ ] **W24** [[Neural systems process no meaning]] gegen [[Every detectable difference is meaningful]] ^w24

    - Wie [[#^w2|W2]]. Was für ein Nervensystem einen Unterschied macht, ist bei Fuchs noch kein Sinn.
    - **Vorschlag:** Nach der Trennung der Begriffe in `Limits` ändern.

- [ ] **W7** [[Closed systems do not represent their environment]] gegen [[Representation Manifold]] ^w7

    - Luhmann bestreitet, dass ein System seine Umwelt abbildet. Im Free Energy Principle stehen innere Zustände für eine Verteilung über äußere, und zwar aus der Sicht dessen, der das System beschreibt.
    - **Vorschlag:** Erst entscheiden, für wen [[Representation Manifold]] gilt ([[Dossier 2 - Offene Fragen|Dokument 2]], [[Dossier 2 - Offene Fragen#F2 Gehört das Modell dem System oder dem, der es beschreibt?|F2]]). Gilt der Satz für den Beobachter, entfällt der Widerspruch.

- [ ] **W11** [[Cultural groups act as collective agents]] gegen [[Cultural groups are not autonomous systems]] ^w11

    - „Akteur“ und „autonomes System“ sind nicht dasselbe. Eine Gruppe kann Ziele verfolgen, ohne sich selbst wie ein Organismus zu erhalten.
    - **Vorschlag:** Autonomie eigens definieren ([[Dossier 5 - Abweichende Begriffe|Dokument 5]]). Danach passt `Limits` besser. Die Frage dahinter ist [[Dossier 2 - Offene Fragen#F3 Wann ist eine Gruppe ein Akteur?|F3]].

- [ ] **W18** [[Human cooperation creates a new type of life]] gegen [[Cultural groups are not autonomous systems]] ^w18

    - Löffler übernimmt „Superorganismus“ von Gowdy und Krall (S. 225). Auf S. 112 lehnt er es ab, den Selbsterhalt zum Antrieb der Kultur zu machen.
    - **Vorschlag:** Der schwächste der 37 Widersprüche. Nach der Klärung von Autonomie in `Limits` ändern.

- [ ] **W1** [[A nexus integrates the worlds of a culture]] gegen [[Social systems have no world of their own]] ^w1

    - Für Löffler ist die Welt einer Kultur ihre vorherrschende Form des Weltbezugs. Für Fuchs hat nur Welt, wer sich selbst als Einheit erfassen kann.
    - **Vorschlag:** „World“ definieren ([[Dossier 5 - Abweichende Begriffe|Dokument 5]]), danach in `Limits` ändern.

- [ ] **W14** [[Everything thinkable is imported]] gegen [[Closed systems build their own structures]] ^w14

    - Beide Aussagen stehen bei Fuchs. „Importiert“ setzt er selbst in Anführungszeichen: Die Themen kommen aus der Gesellschaft, die Operationen nicht.
    - **Vorschlag:** In `Limits` ändern.

- [ ] **W17** [[Higher capacity means higher latent fitness]] gegen [[Complexity brings no survival advantage]] ^w17

    - Luhmann sagt, Komplexität entstehe nicht, weil sie dem Überleben dient. Löffler sagt, höhere Kapazität steigere die Fitness. Das eine betrifft die Ursache, das andere die Wirkung.
    - **Vorschlag:** In `Limits` ändern und den Titel [[Complexity brings no survival advantage]] an das Zitat anpassen, etwa „Complexity does not arise for survival“.

## Verschiedene Reichweite

- [ ] **W3** [[Apes infer by negation without language]] gegen [[Negation exists only in language]] ^w3

    - Tomasello beschreibt eine einfache Form der Verneinung, die Zustände gegenüberstellt. Luhmann meint die sprachliche Negation.
    - **Vorschlag:** In `Limits` ändern.

- [ ] **W8** [[Closed systems rest on elements that precede them]] gegen [[Self-organisation builds structures, autopoiesis builds elements]] ^w8

    - Die Elemente entstehen auf einer tieferen Ebene (Löffler). Zu Elementen des Systems werden sie erst in ihm (Luhmann).
    - **Vorschlag:** In `Limits` ändern.

- [ ] **W12** [[Deciding agents cannot be explained away]] gegen [[Observing has no author]] ^w12

    - Tomasello redet über Erklärungen von Verhalten, Fuchs über die Operation des Beobachtens.
    - **Vorschlag:** In `Limits` ändern.

- [ ] **W31** [[Systems are sections cut out by observers]] gegen [[Analysts cannot freely choose system boundaries]] ^w31

    - Löffler beschränkt den Satz ausdrücklich auf das Informationszeitalter, Luhmann spricht allgemein.
    - **Vorschlag:** In `Limits` ändern. Die Frage dahinter ist [[Dossier 2 - Offene Fragen#F6 Werden Grenzen gefunden oder gezogen?|F6]].

- [ ] **W33** [[The direction of technology needs political decision]] gegen [[Function systems can steer only themselves]] ^w33

    - Löffler fordert eine politische Entscheidung. Luhmann beschreibt, was Politik erreichen kann.
    - **Vorschlag:** In `Limits` ändern.

- [ ] **W34** [[Thinking is a material relation]] gegen [[Bodies neither think nor experience]] ^w34

    - Löffler nennt Denken in einer Fußnote (S. 55) eine Materierelation. Vom Körper als Denkendem spricht er nicht.
    - **Vorschlag:** In `Limits` ändern.

- [ ] **W37** [[Understanding others starts from oneself]] gegen [[Self-knowledge runs through other minds]] ^w37

    - Der eine Satz gilt für Menschenaffen, der andere für Menschen.
    - **Vorschlag:** In `Limits` ändern. Als Entwicklungsfrage ist das Paar spannend: Kehrt sich die Richtung mit der Sprache um?

## Spannungen, die noch nicht im Netz stehen

18 Satzpaare, die einander begrenzen oder widersprechen und bisher keine Linie haben. Vorgeschlagen ist jeweils der Typ und die Richtung: „A `Limits` B“ heißt, dass die Zeile in der Datei von A steht.

### Steady State und Leben

- [ ] **S1** [[Adaptive regulation breaks steady states]] `Contradicts` [[Assuming systems show NESS]]. Wer sich anpasst, ändert die eigenen Parameter und bleibt deshalb nicht im stationären Zustand. Auf der Annahme ruhen mehr Sätze als auf jeder anderen ([[Dossier 1 - Gruppen und Muster|Dokument 1]]). ^s1
- [ ] **S2** [[Steady-state theory cannot delimit its own scope]] `Limits` [[Physical laws restate steady-state conditions]]. Friston leitet aus dem stationären Zustand allgemeine Gesetze ab. Di Paolo et al. halten dagegen, dass die Theorie nicht sagen kann, wann dieser Zustand vorliegt. ^s2
- [ ] **S3** [[Modern society stabilises itself through change]] `Limits` [[Organisations must remain within viable states]]. Luhmann sieht Bestand durch ständigen Umbau, Fox durch Beschränkung auf wenige Zustände. ^s3
- [ ] **S4** [[Environmental exchanges bypass Markov blankets]] `Contradicts` [[Things have Markov blankets]]. Di Paolo et al. nennen Austauschvorgänge, die innere Zustände direkt verändern. Friston spricht jedem Ding eine Markov-Decke zu. ^s4
- [ ] **S5** [[Environmental exchanges bypass Markov blankets]] `Limits` [[Markov Blanket Condition]]. Derselbe Einwand, hier gegen die Bedingung selbst. ^s5

### Gruppen als Akteure

- [ ] **S6** [[Living systems generally lack the required structure]] `Limits` [[Groups with Markov blankets can be agents]]. Wenn schon Lebewesen die nötige Struktur meist fehlt, muss sie für Gruppen erst recht gezeigt werden. ^s6
- [ ] **S7** [[Required statistical structure occupies narrow parameter space]] `Limits` [[Assuming groups maintain a Markov blanket]]. Die Annahme braucht eine Struktur, die nur in einem schmalen Parameterbereich auftritt. ^s7
- [ ] **S8** [[Synchronisation map does not depend on Markov blankets]] `Limits` [[Coupled active inference yields generalised synchrony]]. Synchronisation allein belegt keine Markov-Decke und damit auch keinen Gruppenakteur. ^s8
- [ ] **S9** [[Social systems cannot choose]] `Limits` [[Only organisations readily act as a whole]]. Fuchs spricht sozialen Systemen jede Wahl ab. Luhmann lässt Organisationen für sich entscheiden. ^s9

### Wahl, Selektion und Beobachtung sozialer Systeme

- [ ] **S10** [[Social systems cannot choose]] `Limits` [[Communication unites three selections]]. Kommunikation besteht aus Selektionen. Wenn soziale Systeme nicht wählen, braucht die Selektion einen anderen Träger oder gar keinen. ^s10
- [ ] **S11** [[Social systems cannot choose]] `Limits` [[Social systems are observers too]]. Beobachten heißt unterscheiden und eine Seite bezeichnen. Strittig ist, ob das schon eine Wahl ist. ^s11
- [ ] **S12** [[Conformity lets cues dominate policy selection]] `Limits` [[Norms bind by agreement, not authority]]. Constant et al. lassen Hinweisreize das Verhalten lenken, Tomasello Vereinbarungen. ^s12
- [ ] **S13** [[Cooperation can follow from surprise minimisation]] `Limits` [[Coordination needs expectations about expectations]]. Hartwig und Peters kommen ohne Erwartungen über Erwartungen aus, wenn Verträge durchsetzbar sind. ^s13

### Geschichte und Gegenwart

- [ ] **S14** [[The past is told with reservations]] `Contradicts` [[Whoever speaks of history presupposes real periods]]. Für Fuchs ist die Vergangenheit veränderliche Erzählung, für Löffler setzt jede Rede von Geschichte wirkliche Perioden voraus. ^s14
- [ ] **S15** [[Selection needs something beneath communication]] `Limits` [[Rejection drives social evolution]]. Löffler bindet soziale Evolution an das, was Physik, Chemie und Biologie bereithalten. Luhmann genügt die Ablehnung in der Kommunikation. ^s15
- [ ] **S16** [[Cybernetics is a passing phase]] `Limits` [[Agency is goal-directed feedback control]]. Löffler will die Kybernetik hinter sich lassen. Der Hinge beschreibt Handeln kybernetisch. ^s16
- [ ] **S17** [[Models of the mind copy current machines]] `Limits` [[Agency is goal-directed feedback control]]. Wenn jede Zeit den Geist nach ihrer Leitmaschine erklärt, gilt das auch für die Rückkopplung. Der Satz begrenzt bereits [[Generative models can formalise lived experience]]. ^s17
- [ ] **S18** [[Subsystems differentiate by what they produce]] `Limits` [[Forms of differentiation characterise societies]]. Löffler unterscheidet Teilsysteme nach ihren Erzeugnissen, Luhmann nach ihrem Verhältnis zueinander. ^s18
