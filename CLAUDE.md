# La Cave à Sam : consignes pour Claude

Appli web en français, pour l'iPhone de Sam. Réponds en français, avec des mots simples : ni Sam ni Dylan ne sont développeurs.

## Comment c'est fait
- Tout est dans `index.html` (JavaScript sans framework, sans étape de fabrication) et `data.js`. Quand `data.js` ou `vins-france.json` change, augmente le numéro après `?` là où le fichier est chargé.
- Pages : `P.home`, `P.cave`, `P.food`, `P.news`, `P.stats`. Actions des boutons : objet `X`, déclenché par `data-a`.
- Tout texte venant de l'utilisateur ou d'internet passe par `esc()`. Seuls les liens https sont affichés.
- L'appli est publiée par GitHub Pages depuis la branche `main`. Un changement n'est visible qu'une fois fusionné dans `main`, puis après une minute ou deux. Sam doit fermer et rouvrir l'appli.

## À ne pas casser
- Les bouteilles de Sam sont dans Firebase, sous `cavesam/` (`vins`, `envies`, `histo`, `casier`, `avis`). Ne les efface pas, ne renomme pas ces champs, et n'écris jamais ailleurs que sous `cavesam/` : la même base sert à d'autres applis de la famille.
- Teste sans la vraie base (bloque Firebase), pour ne pas ajouter de fausses bouteilles.

## Goûts de Sam
- Fond blanc, titres et logos rouge bordeaux, pas de thème sombre.
- Barre de recherche de l'accueil : juste « Rechercher… » dedans, pas de noms de vins en dessous. Elle ne cherche que des vins français.
- Bouteilles mises en avant, en grand : cartes à faire défiler sur l'accueil (`bou`, bouteille devant un rond de couleur), cartes avec le goulot qui dépasse dans « Mes vins » (`carte`). Fond dégradé rouge, doré pour les blancs.
- Chaque bouteille doit avoir une valeur : `value` et `repere` estiment toujours, `fouille` complète la fiche à l'ajout, `prixIA` ouvre une recherche de prix dans Claude.
- Détourage : `decoupe` rend la photo et son contour (`ct`), `debout` les affiche. `det:3` = version actuelle.
- De vraies photos partout quand c'est possible.
- Remplissage automatique : il ne veut taper que l'année, le prix et le lieu d'achat.
- Les articles s'ouvrent directement, sans passer par Google.
