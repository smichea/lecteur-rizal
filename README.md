# Lecteur Rizal

[Ouvrir le lecteur](https://smichea.github.io/lecteur-rizal/)

Lire en espagnol *Mariang Maquiling (Leyenda Tagala)*, récit daté du 23 novembre 1890. Les traductions, les notices et les polices sont livrées avec le site. Le lecteur fonctionne dans un navigateur sans compte ni clé de traduction.

- Survolez un mot pour obtenir sa traduction. Un clic ou un toucher ouvre sa fiche.
- « Lire la traduction complète » affiche tous les paragraphes de la section en français ou en anglais. Le même bouton permet de revenir à l’espagnol.
- La fiche affiche la phrase espagnole et sa traduction, le lemme, les sens disponibles, l’étymologie documentée et la fonction du mot dans cette phrase.
- Choisissez Français ou English en haut de la page. Au clavier, Tab permet d’entrer dans le texte, les flèches gauche et droite de passer d’un mot à l’autre, Entrée d’ouvrir une fiche et Échap de la fermer.

## Sources

Le texte et la vignette proviennent de *Prosa por José Rizal*, Comisión Nacional del Centenario de José Rizal, Manille, 1961, p. 318–332. Les sections de navigation sont éditoriales. Les graphies anciennes sont conservées. La fin de ligne et les erreurs de reconnaissance les plus manifestes ont été corrigées. [Fac-similé sur Wikimedia Commons](https://commons.wikimedia.org/w/index.php?title=File:Prosa_por_Jos%C3%A9_Rizal_(JRNCC,_1961).pdf&page=328)

Les gloses et traductions des 208 phrases combinent traduction automatique et interventions éditoriales. Les lemmes, traits morphologiques et dépendances syntaxiques sont préparés avec le modèle espagnol es_core_news_sm de spaCy et ponctuellement corrigés. Un nom propre ou une forme ancienne peut donner lieu à une analyse incertaine. Les liens de dictionnaire permettent de poursuivre la vérification. [Modèle espagnol](https://spacy.io/models/es#es_core_news_sm)

Les définitions et étymologies de `data/dictionary.json` sont adaptées, abrégées et parfois traduites à partir des éditions française et anglaise du Wiktionnaire, via les extractions de Tatu Ylönen avec Wiktextract. Ces notices sont redistribuées sous CC BY-SA 4.0. Chaque fiche renvoie aux articles et à leurs historiques d’attribution. Une origine manquante est signalée. [Données françaises](https://kaikki.org/frwiktionary/Espagnol/) · [Données anglaises](https://kaikki.org/dictionary/Spanish/) · [Licence CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

La police Spectral (Production Type) est fournie en sous-ensemble latin sous SIL Open Font License 1.1. [Texte de la licence](assets/fonts/Spectral-OFL.txt)

## Exécution et corrections

Le site est statique. Lancer `python3 -m http.server 8000` à la racine et ouvrir `http://localhost:8000`. GitHub Pages sert directement la racine de la branche main.

Dans `data/reading.json`, les paragraphes regroupent les phrases. Chaque phrase contient le numéro de page imprimé où elle commence, les deux traductions et les mots dans leur ordre d’origine. Chaque mot indique sa forme, son espace suivant, sa clé lexicale, sa catégorie grammaticale, sa relation syntaxique, l’index de son gouverneur dans la phrase (à partir de zéro), ses traits morphologiques, puis ses gloses française et anglaise. Deux champs facultatifs donnent la traduction d’une expression. Les signes de ponctuation contiennent uniquement leur forme et leur espace suivant. Les entrées lexicales partagées sont dans `data/dictionary.json`.
