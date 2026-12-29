/* Repères de La Cave à Sam. Prix = fourchette indicative en magasin/caviste pour une cuvée classique de 75 cl.
   Appellation | région | styles | cépages | prix bas | prix haut | fin de jeunesse | début d'apogée | fin d'apogée (en années) */
const STYLES={
 rp:{n:"Rouge puissant",c:"Rouge",t:"16 à 18 °C",k:"Carafe 1 à 2 h avant s'il est jeune."},
 rr:{n:"Rouge rond",c:"Rouge",t:"15 à 17 °C",k:"Ouvre-le 30 min avant."},
 rl:{n:"Rouge léger",c:"Rouge",t:"13 à 15 °C",k:"Un quart d'heure au frigo avant de servir."},
 bv:{n:"Blanc sec et vif",c:"Blanc",t:"8 à 10 °C",k:"Sors-le du frigo au dernier moment."},
 ba:{n:"Blanc ample",c:"Blanc",t:"11 à 13 °C",k:"Pas trop froid, sinon il se ferme."},
 bx:{n:"Blanc aromatique",c:"Blanc",t:"9 à 11 °C",k:"Un verre un peu large pour les arômes."},
 mo:{n:"Moelleux ou liquoreux",c:"Moelleux",t:"8 à 10 °C",k:"De petits verres suffisent."},
 ro:{n:"Rosé",c:"Rosé",t:"8 à 11 °C",k:"À boire dans ses deux ans, en général."},
 bu:{n:"Bulles",c:"Bulles",t:"7 à 9 °C",k:"Au seau à glace, pas au congélateur."},
 vd:{n:"Vin doux naturel",c:"Muté",t:"12 à 15 °C",k:"Se garde quelques semaines une fois ouvert."}};
const APPS=`Pécharmant|Sud-Ouest|rp|Merlot, Cabernet Sauvignon, Cabernet Franc, Malbec|9|18|2|5|10
Bergerac|Sud-Ouest|rr,bv,ro|Merlot, Cabernet Sauvignon, Cabernet Franc|5|11|1|2|5
Côtes de Bergerac|Sud-Ouest|rp,mo|Merlot, Cabernet Sauvignon, Cabernet Franc, Malbec|7|15|2|4|8
Monbazillac|Sud-Ouest|mo|Sémillon, Sauvignon, Muscadelle|9|20|2|6|20
Montravel|Sud-Ouest|bv,rp|Sémillon, Sauvignon, Merlot|7|14|1|3|7
Rosette|Sud-Ouest|mo|Sémillon, Sauvignon, Muscadelle|7|12|1|2|6
Saussignac|Sud-Ouest|mo|Sémillon, Sauvignon, Muscadelle|12|25|2|6|18
Cahors|Sud-Ouest|rp|Malbec, Merlot, Tannat|7|18|3|6|14
Madiran|Sud-Ouest|rp|Tannat, Cabernet Franc, Cabernet Sauvignon|8|20|4|7|16
Buzet|Sud-Ouest|rr,ro|Merlot, Cabernet Sauvignon, Cabernet Franc|6|12|1|3|7
Côtes de Duras|Sud-Ouest|rr,bv|Merlot, Cabernet Sauvignon, Sauvignon|5|10|1|2|5
Fronton|Sud-Ouest|rr,ro|Négrette, Syrah, Cabernet Franc|6|11|1|2|6
Gaillac|Sud-Ouest|rr,bv,mo,bu|Duras, Braucol, Syrah, Mauzac|6|13|1|3|6
Irouléguy|Sud-Ouest|rp,ba,ro|Tannat, Cabernet Franc, Cabernet Sauvignon|12|22|3|5|10
Jurançon|Sud-Ouest|mo|Petit Manseng, Gros Manseng|11|25|2|5|15
Jurançon sec|Sud-Ouest|ba|Gros Manseng, Petit Manseng|10|20|1|3|8
Pacherenc du Vic-Bilh|Sud-Ouest|mo,ba|Petit Manseng, Petit Courbu|10|20|2|4|12
Marcillac|Sud-Ouest|rl|Fer Servadou|8|14|1|2|5
Côtes de Gascogne|Sud-Ouest|bv,bx,ro|Colombard, Ugni Blanc, Gros Manseng|5|9|0|1|3
Bordeaux|Bordeaux|rr,bv,ro|Merlot, Cabernet Sauvignon, Cabernet Franc|5|10|1|2|5
Bordeaux Supérieur|Bordeaux|rr|Merlot, Cabernet Sauvignon, Cabernet Franc|6|13|2|3|7
Côtes de Bourg|Bordeaux|rr|Merlot, Cabernet Sauvignon, Malbec|7|15|2|4|9
Blaye - Côtes de Bordeaux|Bordeaux|rr,bv|Merlot, Cabernet Sauvignon|6|13|2|3|7
Castillon - Côtes de Bordeaux|Bordeaux|rr|Merlot, Cabernet Franc|8|16|2|4|9
Francs - Côtes de Bordeaux|Bordeaux|rr|Merlot, Cabernet Franc|8|15|2|4|8
Cadillac - Côtes de Bordeaux|Bordeaux|rr|Merlot, Cabernet Sauvignon|7|13|2|3|7
Fronsac|Bordeaux|rp|Merlot, Cabernet Franc|9|18|3|5|12
Canon-Fronsac|Bordeaux|rp|Merlot, Cabernet Franc|11|20|3|6|13
Saint-Émilion|Bordeaux|rp|Merlot, Cabernet Franc|14|28|3|6|12
Saint-Émilion Grand Cru|Bordeaux|rp|Merlot, Cabernet Franc|20|45|4|8|18
Lussac - Saint-Émilion|Bordeaux|rr|Merlot, Cabernet Franc, Cabernet Sauvignon|9|16|2|4|9
Montagne - Saint-Émilion|Bordeaux|rr|Merlot, Cabernet Franc, Cabernet Sauvignon|9|17|2|4|10
Puisseguin - Saint-Émilion|Bordeaux|rr|Merlot, Cabernet Franc|9|16|2|4|9
Saint-Georges - Saint-Émilion|Bordeaux|rr|Merlot, Cabernet Franc|10|18|2|5|10
Pomerol|Bordeaux|rp|Merlot, Cabernet Franc|30|65|4|8|20
Lalande-de-Pomerol|Bordeaux|rr|Merlot, Cabernet Franc|14|25|3|5|12
Médoc|Bordeaux|rp|Cabernet Sauvignon, Merlot|9|18|3|5|12
Haut-Médoc|Bordeaux|rp|Cabernet Sauvignon, Merlot|12|24|3|6|14
Moulis|Bordeaux|rp|Cabernet Sauvignon, Merlot|18|35|4|8|18
Listrac-Médoc|Bordeaux|rp|Merlot, Cabernet Sauvignon|14|26|4|7|15
Margaux|Bordeaux|rp|Cabernet Sauvignon, Merlot, Petit Verdot|28|60|5|10|22
Saint-Julien|Bordeaux|rp|Cabernet Sauvignon, Merlot|30|65|5|10|24
Pauillac|Bordeaux|rp|Cabernet Sauvignon, Merlot|32|75|6|12|28
Saint-Estèphe|Bordeaux|rp|Cabernet Sauvignon, Merlot|22|50|5|10|22
Graves|Bordeaux|rr,bv|Merlot, Cabernet Sauvignon, Sémillon|10|18|2|4|10
Pessac-Léognan|Bordeaux|rp,ba|Cabernet Sauvignon, Merlot, Sauvignon|22|48|4|8|18
Sauternes|Bordeaux|mo|Sémillon, Sauvignon|22|48|4|10|30
Barsac|Bordeaux|mo|Sémillon, Sauvignon|20|42|4|9|25
Loupiac|Bordeaux|mo|Sémillon, Sauvignon|10|18|2|5|15
Entre-deux-Mers|Bordeaux|bv|Sauvignon, Sémillon, Muscadelle|5|10|0|1|3
Bourgogne|Bourgogne|rl,ba|Pinot Noir, Chardonnay|13|24|1|3|6
Bourgogne Aligoté|Bourgogne|bv|Aligoté|9|18|0|1|4
Hautes-Côtes de Nuits|Bourgogne|rl,ba|Pinot Noir, Chardonnay|18|30|2|4|8
Hautes-Côtes de Beaune|Bourgogne|rl,ba|Pinot Noir, Chardonnay|17|28|2|3|7
Chablis|Bourgogne|bv|Chardonnay|15|27|1|3|7
Chablis Premier Cru|Bourgogne|ba|Chardonnay|24|42|3|5|11
Gevrey-Chambertin|Bourgogne|rp|Pinot Noir|45|85|4|8|17
Vosne-Romanée|Bourgogne|rr|Pinot Noir|60|130|5|9|18
Nuits-Saint-Georges|Bourgogne|rp|Pinot Noir|42|80|4|8|17
Chambolle-Musigny|Bourgogne|rr|Pinot Noir|55|110|4|8|16
Morey-Saint-Denis|Bourgogne|rr|Pinot Noir|45|85|4|8|16
Pommard|Bourgogne|rp|Pinot Noir|40|75|4|8|16
Volnay|Bourgogne|rr|Pinot Noir|40|75|4|7|15
Beaune|Bourgogne|rr,ba|Pinot Noir, Chardonnay|30|55|3|6|12
Aloxe-Corton|Bourgogne|rp|Pinot Noir|38|65|4|7|14
Savigny-lès-Beaune|Bourgogne|rl,ba|Pinot Noir, Chardonnay|26|45|3|5|10
Meursault|Bourgogne|ba|Chardonnay|45|90|3|5|12
Puligny-Montrachet|Bourgogne|ba|Chardonnay|55|110|3|6|13
Chassagne-Montrachet|Bourgogne|ba,rr|Chardonnay, Pinot Noir|48|95|3|6|12
Mercurey|Bourgogne|rr,ba|Pinot Noir, Chardonnay|20|36|2|5|10
Givry|Bourgogne|rr,ba|Pinot Noir, Chardonnay|20|34|2|4|9
Pouilly-Fuissé|Bourgogne|ba|Chardonnay|22|40|2|4|8
Saint-Véran|Bourgogne|ba|Chardonnay|14|24|1|2|5
Mâcon-Villages|Bourgogne|bv|Chardonnay|9|17|0|1|4
Crémant de Bourgogne|Bourgogne|bu|Chardonnay, Pinot Noir|9|16|0|1|4
Beaujolais|Beaujolais|rl|Gamay|6|12|0|1|3
Beaujolais-Villages|Beaujolais|rl|Gamay|7|13|0|1|4
Brouilly|Beaujolais|rl|Gamay|9|16|1|2|5
Fleurie|Beaujolais|rl|Gamay|12|20|1|3|7
Morgon|Beaujolais|rr|Gamay|12|21|2|4|9
Moulin-à-Vent|Beaujolais|rr|Gamay|13|25|2|5|11
Juliénas|Beaujolais|rl|Gamay|10|17|1|3|7
Saint-Amour|Beaujolais|rl|Gamay|11|18|1|2|6
Chiroubles|Beaujolais|rl|Gamay|10|16|1|2|5
Côtes du Rhône|Rhône|rr,bx,ro|Grenache, Syrah, Mourvèdre|6|13|1|2|6
Côtes du Rhône Villages|Rhône|rr|Grenache, Syrah, Mourvèdre|8|16|1|3|7
Châteauneuf-du-Pape|Rhône|rp,ba|Grenache, Syrah, Mourvèdre|28|60|4|8|18
Gigondas|Rhône|rp|Grenache, Syrah, Mourvèdre|17|32|3|6|14
Vacqueyras|Rhône|rp|Grenache, Syrah|13|24|2|5|11
Rasteau|Rhône|rp,vd|Grenache, Syrah, Mourvèdre|12|21|2|4|10
Cairanne|Rhône|rp|Grenache, Syrah, Mourvèdre|11|20|2|4|9
Lirac|Rhône|rp,bx|Grenache, Syrah, Mourvèdre|11|20|2|4|9
Tavel|Rhône|ro|Grenache, Cinsault|10|17|0|1|4
Ventoux|Rhône|rr,ro|Grenache, Syrah|6|12|1|2|5
Luberon|Rhône|rr,bx,ro|Grenache, Syrah|6|13|1|2|5
Crozes-Hermitage|Rhône|rr,ba|Syrah|15|26|2|4|9
Hermitage|Rhône|rp,ba|Syrah|60|130|6|12|28
Saint-Joseph|Rhône|rp,ba|Syrah|18|34|2|5|11
Cornas|Rhône|rp|Syrah|38|75|5|9|19
Côte-Rôtie|Rhône|rp|Syrah, Viognier|50|110|5|9|20
Condrieu|Rhône|bx|Viognier|38|70|1|2|6
Beaumes-de-Venise|Rhône|rp|Grenache, Syrah|11|19|2|4|9
Muscat de Beaumes-de-Venise|Rhône|vd|Muscat|12|20|0|1|5
Saumur|Loire|rl,bv,bu|Cabernet Franc, Chenin|7|14|1|2|6
Saumur-Champigny|Loire|rl|Cabernet Franc|8|16|1|3|7
Chinon|Loire|rr|Cabernet Franc|8|17|2|4|10
Bourgueil|Loire|rr|Cabernet Franc|8|16|2|4|10
Saint-Nicolas-de-Bourgueil|Loire|rl|Cabernet Franc|8|15|1|3|8
Anjou|Loire|rl,ba,ro|Cabernet Franc, Chenin|6|14|1|2|6
Coteaux du Layon|Loire|mo|Chenin|10|20|2|6|20
Savennières|Loire|ba|Chenin|18|34|3|6|14
Vouvray|Loire|ba,mo,bu|Chenin|9|20|2|5|14
Montlouis|Loire|ba,mo,bu|Chenin|11|22|2|4|11
Touraine|Loire|bv,rl|Sauvignon, Gamay|6|12|0|1|4
Sancerre|Loire|bv,rl|Sauvignon, Pinot Noir|16|30|1|2|6
Pouilly-Fumé|Loire|bv|Sauvignon|16|29|1|2|6
Menetou-Salon|Loire|bv,rl|Sauvignon, Pinot Noir|13|22|1|2|5
Quincy|Loire|bv|Sauvignon|12|19|0|1|4
Muscadet Sèvre-et-Maine|Loire|bv|Melon de Bourgogne|6|13|0|1|5
Cabernet d'Anjou|Loire|ro|Cabernet Franc, Cabernet Sauvignon|4|9|0|1|3
Crémant de Loire|Loire|bu|Chenin, Chardonnay, Cabernet Franc|8|14|0|1|4
Riesling d'Alsace|Alsace|bv|Riesling|9|20|1|3|10
Gewurztraminer d'Alsace|Alsace|bx|Gewurztraminer|10|20|1|2|8
Pinot Gris d'Alsace|Alsace|ba|Pinot Gris|9|19|1|3|8
Pinot Blanc d'Alsace|Alsace|bv|Pinot Blanc|7|12|0|1|4
Sylvaner d'Alsace|Alsace|bv|Sylvaner|6|12|0|1|4
Muscat d'Alsace|Alsace|bx|Muscat|9|16|0|1|4
Pinot Noir d'Alsace|Alsace|rl|Pinot Noir|9|22|1|2|6
Alsace Grand Cru|Alsace|ba|Riesling, Gewurztraminer, Pinot Gris|17|38|3|6|16
Crémant d'Alsace|Alsace|bu|Pinot Blanc, Chardonnay|8|15|0|1|3
Champagne|Champagne|bu|Pinot Noir, Meunier, Chardonnay|24|50|0|1|6
Corbières|Languedoc|rr,ro|Carignan, Grenache, Syrah|6|13|1|3|7
Minervois|Languedoc|rr|Syrah, Grenache, Carignan|7|14|1|3|7
Minervois-La Livinière|Languedoc|rp|Syrah, Grenache, Carignan|12|24|2|4|10
Fitou|Languedoc|rp|Carignan, Grenache, Syrah|7|15|2|4|9
Saint-Chinian|Languedoc|rr|Syrah, Grenache, Mourvèdre|7|15|1|3|7
Faugères|Languedoc|rp|Syrah, Grenache, Mourvèdre|9|18|2|4|9
Pic Saint-Loup|Languedoc|rp|Syrah, Grenache, Mourvèdre|12|24|2|4|10
Terrasses du Larzac|Languedoc|rp|Syrah, Grenache, Mourvèdre|14|28|2|5|11
La Clape|Languedoc|rp,ba|Syrah, Grenache, Bourboulenc|11|22|2|4|9
Languedoc|Languedoc|rr,bv,ro|Syrah, Grenache, Carignan|6|13|1|2|5
Picpoul de Pinet|Languedoc|bv|Piquepoul|6|11|0|1|3
Limoux|Languedoc|ba,rr|Chardonnay, Chenin, Merlot|9|17|1|2|6
Blanquette de Limoux|Languedoc|bu|Mauzac, Chardonnay|7|13|0|1|3
Pays d'Oc|Languedoc|rr,bv,ro|Merlot, Cabernet Sauvignon, Chardonnay|4|9|0|1|3
Côtes du Roussillon|Roussillon|rr,ro|Grenache, Syrah, Carignan|6|13|1|2|6
Côtes du Roussillon Villages|Roussillon|rp|Grenache, Syrah, Carignan|8|18|2|4|9
Collioure|Roussillon|rp,ba,ro|Grenache, Syrah, Mourvèdre|12|24|2|4|9
Banyuls|Roussillon|vd|Grenache|13|28|2|5|25
Maury|Roussillon|vd|Grenache|12|25|2|5|20
Rivesaltes|Roussillon|vd|Grenache, Macabeu|10|24|2|5|25
Muscat de Rivesaltes|Roussillon|vd|Muscat|9|15|0|1|4
Côtes de Provence|Provence|ro,rr,bv|Grenache, Cinsault, Syrah|8|18|0|1|3
Bandol|Provence|rp,ro|Mourvèdre, Grenache, Cinsault|18|38|5|8|18
Cassis|Provence|bv|Marsanne, Clairette|15|25|0|1|5
Coteaux d'Aix-en-Provence|Provence|ro,rr|Grenache, Syrah, Cinsault|7|16|0|1|4
Patrimonio|Corse|rp,bv,ro|Nielluccio, Vermentino|13|26|2|4|9
Ajaccio|Corse|rr,ro|Sciaccarello, Grenache|12|24|1|3|7
Vin de Corse|Corse|rr,bv,ro|Nielluccio, Sciaccarello, Vermentino|7|15|1|2|5
Arbois|Jura|rl,ba|Poulsard, Trousseau, Chardonnay|12|24|2|4|9
Côtes du Jura|Jura|ba,rl|Chardonnay, Savagnin|12|24|2|4|10
Château-Chalon|Jura|ba|Savagnin|42|70|3|10|40
Vin de Savoie|Savoie|bv,rl|Jacquère, Mondeuse|7|15|0|1|4
Chignin-Bergeron|Savoie|bx|Roussanne|13|22|1|2|6
Vin de France|France|rr,bv,ro|Assemblage|5|14|0|1|4
Rioja|Espagne|rp|Tempranillo, Garnacha|8|22|2|4|12
Ribera del Duero|Espagne|rp|Tempranillo|13|32|3|5|13
Priorat|Espagne|rp|Garnacha, Cariñena|20|45|3|6|14
Cava|Espagne|bu|Macabeo, Xarel-lo, Parellada|6|14|0|1|3
Chianti Classico|Italie|rr|Sangiovese|13|26|2|4|10
Barolo|Italie|rp|Nebbiolo|38|75|6|10|22
Brunello di Montalcino|Italie|rp|Sangiovese|38|70|5|9|20
Valpolicella|Italie|rl|Corvina, Rondinella|9|20|1|2|5
Amarone|Italie|rp|Corvina, Rondinella|35|65|5|8|20
Primitivo|Italie|rp|Primitivo|7|17|1|2|6
Prosecco|Italie|bu|Glera|7|14|0|0|2
Douro|Portugal|rp|Touriga Nacional, Touriga Franca|9|24|2|4|11
Porto|Portugal|vd|Touriga Nacional, Touriga Franca|11|28|2|5|25
Vinho Verde|Portugal|bv|Alvarinho, Loureiro|5|12|0|1|2
Mendoza|Argentine|rp|Malbec|8|20|1|3|8
Napa Valley|États-Unis|rp|Cabernet Sauvignon|40|90|3|6|15
Barossa Valley|Australie|rp|Shiraz|15|35|2|5|12
Marlborough|Nouvelle-Zélande|bv|Sauvignon|10|18|0|1|3
Autre|Autre|rr,rp,rl,bv,ba,bx,mo,ro,bu,vd||6|15|1|2|6`.split("\n").map(l=>{const[n,r,s,g,lo,hi,a,b,c]=l.split("|");return{n,r,s:s.split(","),g,lo:+lo,hi:+hi,a:+a,b:+b,c:+c}});
const PAYS={Espagne:1,Italie:1,Portugal:1,Argentine:1,"États-Unis":1,Australie:1,"Nouvelle-Zélande":1,Autre:1};
/* Qualité générale du millésime : 1 très bon, 0 correct, -1 difficile */
const MIL={
 Bordeaux:{2005:1,2006:0,2007:-1,2008:0,2009:1,2010:1,2011:0,2012:0,2013:-1,2014:0,2015:1,2016:1,2017:0,2018:1,2019:1,2020:1,2021:-1,2022:1,2023:0,2024:-1},
 Bourgogne:{2005:1,2006:0,2007:0,2008:0,2009:1,2010:1,2011:0,2012:1,2013:0,2014:0,2015:1,2016:0,2017:0,2018:1,2019:1,2020:1,2021:-1,2022:1,2023:0,2024:-1},
 "Rhône":{2005:1,2006:0,2007:1,2008:-1,2009:1,2010:1,2011:0,2012:0,2013:0,2014:-1,2015:1,2016:1,2017:0,2018:0,2019:1,2020:1,2021:-1,2022:0,2023:0,2024:0}};
MIL["Sud-Ouest"]=MIL.Bordeaux;MIL.Beaujolais=MIL.Bourgogne;
const NIV={c:["Classique",1],s:["Belle cuvée",1.5],g:["Haut de gamme",2.8]};
const FMT={"37,5 cl":.55,"50 cl":.72,"75 cl":1,"1,5 L":2.2,"3 L":4.8};
/* Plat | mots en plus | famille | styles du plus au moins adapté | appellations à viser | pourquoi */
const PLATS=`Entrecôte, côte de bœuf|steak entrecote faux filet bavette onglet grillade boeuf barbecue|Viande rouge|rp,rr|Pécharmant, Saint-Émilion, Cahors|Le gras et le grillé adoucissent les tanins.
Bœuf bourguignon|boeuf mijote daube joue|Viande rouge|rr,rp|Mercurey, Côtes de Bourg, Gigondas|Un rouge charnu tient tête à la sauce longue.
Pot-au-feu|boeuf bouillon legumes|Viande rouge|rl,rr|Saumur-Champigny, Morgon, Chinon|Plat doux : un rouge souple, pas trop tannique.
Tartare de bœuf|steak tartare cru carpaccio|Viande rouge|rl,ro|Brouilly, Saumur-Champigny, Tavel|Un rouge frais accompagne la viande crue sans l'écraser.
Burger|hamburger cheeseburger frites|Viande rouge|rr,rl|Côtes du Rhône, Bergerac, Mendoza|Un rouge fruité et franc, sans prise de tête.
Steak haché, frites|boeuf enfants|Viande rouge|rl,rr|Bordeaux, Beaujolais-Villages, Buzet|Simple et fruité.
Gigot d'agneau|agneau paques souris epaule|Viande rouge|rp,rr|Pauillac, Pécharmant, Bandol|L'accord classique : agneau et rouge structuré.
Tajine d'agneau|agneau pruneaux epices|Viande rouge|rr,rp|Côtes du Rhône Villages, Corbières, Rasteau|Les rouges du Sud aiment les épices douces.
Couscous|merguez semoule|Monde|rr,ro|Corbières, Côtes du Rhône, Tavel|Du soleil dans le verre pour les épices.
Chevreuil, sanglier|gibier biche cerf civet|Viande rouge|rp|Madiran, Châteauneuf-du-Pape, Cornas|Le gibier demande un vin de caractère, déjà un peu mûr.
Magret de canard|canard|Viande rouge|rp,rr|Pécharmant, Madiran, Cahors|L'accord du Périgord par excellence.
Confit de canard|canard cuisse pommes sarladaises|Viande rouge|rp,rr|Pécharmant, Cahors, Madiran|Les tanins coupent le gras du confit.
Cassoulet|haricots saucisse toulouse|Viande rouge|rp,rr|Cahors, Minervois, Madiran|Plat costaud, rouge costaud.
Foie gras|foie canard oie toast|Apéro et entrées|mo,ba|Monbazillac, Sauternes, Jurançon|Le sucre du vin répond au gras du foie gras.
Poulet rôti|volaille poulet dimanche chapon dinde|Viande blanche|rl,ba,rr|Saint-Véran, Saumur-Champigny, Fleurie|Rouge léger ou blanc rond, les deux marchent.
Chapon, dinde farcie|noel volaille marrons fete|Viande blanche|ba,rr|Meursault, Volnay, Pomerol|Volaille de fête : un grand blanc ou un rouge velouté.
Poulet à la crème, champignons|volaille morilles creme|Viande blanche|ba|Arbois, Meursault, Pouilly-Fuissé|Un blanc ample épouse la crème.
Poulet au curry|curry coco inde indien|Monde|bx,ro|Gewurztraminer d'Alsace, Condrieu, Tavel|Un blanc parfumé calme les épices.
Blanquette de veau|veau creme|Viande blanche|ba,rl|Saint-Véran, Pinot Gris d'Alsace, Givry|Sauce blanche, donc blanc ample.
Côte de veau|veau escalope|Viande blanche|rr,ba|Mercurey, Chinon, Pessac-Léognan|Viande délicate : évite les tanins trop durs.
Rôti de porc|porc filet mignon|Viande blanche|rl,ba|Morgon, Côtes du Rhône, Pinot Gris d'Alsace|Souple et fruité.
Travers de porc, barbecue|ribs saucisses grillades merguez chipolatas barbecue|Viande blanche|rr,ro|Côtes du Rhône Villages, Tavel, Fronton|Le fumé aime les rouges du Sud ou un rosé qui a du corps.
Lapin à la moutarde|lapin|Viande blanche|rl,ba|Chinon, Brouilly, Mâcon-Villages|Un rouge vif supporte bien la moutarde.
Choucroute|saucisse chou alsace|Viande blanche|bv|Riesling d'Alsace, Sylvaner d'Alsace, Pinot Blanc d'Alsace|La vivacité du blanc allège le plat.
Charcuterie|saucisson jambon planche pate rillettes apero|Apéro et entrées|rl,ro|Brouilly, Saumur-Champigny, Marcillac|Un rouge frais et gourmand.
Plateau de fruits de mer|huitres crevettes bulots crustaces|Poisson et mer|bv,bu|Muscadet Sèvre-et-Maine, Chablis, Picpoul de Pinet|Sec, vif et un peu salin.
Huîtres|coquillages fruits de mer noel|Poisson et mer|bv,bu|Muscadet Sèvre-et-Maine, Entre-deux-Mers, Chablis|Un blanc tranchant, jamais un rouge tannique.
Moules-frites|moules marinieres|Poisson et mer|bv|Muscadet Sèvre-et-Maine, Picpoul de Pinet, Entre-deux-Mers|Simple, sec, frais.
Coquilles Saint-Jacques|st jacques noix|Poisson et mer|ba,bv|Chablis Premier Cru, Meursault, Savennières|Un blanc fin et ample pour leur douceur.
Homard, langouste|crustace homard langoustine gambas|Poisson et mer|ba,bu|Puligny-Montrachet, Champagne, Pessac-Léognan|Plat noble, grand blanc.
Saumon grillé|poisson pave|Poisson et mer|ba,ro,rl|Saint-Véran, Tavel, Sancerre|Poisson gras : du volume, ou un rouge très léger.
Saumon fumé|toast blinis noel|Apéro et entrées|bv,bu|Chablis, Riesling d'Alsace, Champagne|L'acidité nettoie le gras et le fumé.
Poisson blanc au four|cabillaud bar dorade lieu colin sole|Poisson et mer|bv,ba|Picpoul de Pinet, Sancerre, Chablis|Un blanc net qui laisse parler le poisson.
Poisson en sauce, beurre blanc|sandre brochet creme|Poisson et mer|ba|Savennières, Vouvray, Pouilly-Fuissé|Le chenin adore le beurre blanc.
Thon rouge|thon grille mi cuit|Poisson et mer|rl,ro|Fleurie, Tavel, Saumur-Champigny|Presque une viande : un rouge léger passe très bien.
Sushi, sashimi|maki japonais poisson cru|Monde|bv,bu|Riesling d'Alsace, Chablis, Crémant de Loire|Pur et vif.
Cuisine asiatique sucrée-salée|chinois wok nouilles canard laque nems thai pad|Monde|bx,ro|Gewurztraminer d'Alsace, Pinot Gris d'Alsace, Vouvray|Un blanc parfumé pour le sucré-salé.
Tacos, fajitas|mexicain chili con carne epice|Monde|rr,ro|Mendoza, Côtes du Rhône, Tavel|Fruité et généreux.
Pizza|margherita reine quatre fromages|Pâtes et pizza|rl,rr,ro|Valpolicella, Chianti Classico, Côtes de Provence|La tomate demande un rouge vif et peu tannique.
Pâtes bolognaise|spaghetti sauce tomate viande|Pâtes et pizza|rr,rl|Chianti Classico, Côtes du Rhône, Bergerac|Rouge fruité avec un peu de fraîcheur.
Pâtes carbonara|spaghetti lardons creme|Pâtes et pizza|ba,bv|Mâcon-Villages, Pinot Blanc d'Alsace, Saint-Véran|Le blanc allège l'œuf et le lard.
Lasagnes|gratin tomate viande|Pâtes et pizza|rr|Chianti Classico, Lussac - Saint-Émilion, Saint-Chinian|Un rouge rond pour la sauce et le fromage.
Risotto aux champignons|cepes truffe riz|Pâtes et pizza|ba,rr|Pouilly-Fuissé, Mercurey, Pomerol|Le sous-bois aime les vins un peu évolués.
Omelette aux truffes ou aux cèpes|truffe cepe perigord oeuf|Légumes et œufs|rr,ba|Pomerol, Pécharmant, Meursault|La truffe appelle un vin mûr et velouté.
Quiche lorraine|tarte salee lardons|Légumes et œufs|bv,rl|Pinot Blanc d'Alsace, Sylvaner d'Alsace, Beaujolais|Un blanc sec tout simple.
Ratatouille, légumes grillés|courgette aubergine poivron vegetarien|Légumes et œufs|ro,rr|Côtes de Provence, Bandol, Ventoux|Le Sud avec le Sud.
Salade composée|cesar nicoise ete froid|Légumes et œufs|bv,ro|Côtes de Provence, Touraine, Côtes de Gascogne|Léger et frais ; la vinaigrette n'aime pas les tanins.
Asperges|legume vert printemps|Légumes et œufs|bx,bv|Muscat d'Alsace, Sylvaner d'Alsace, Sancerre|Le muscat sec est l'accord classique.
Soupe, velouté|potimaron potage|Légumes et œufs|ba,bv|Mâcon-Villages, Pinot Gris d'Alsace, Limoux|Un blanc rond, en petite quantité.
Raclette|fromage montagne hiver pommes de terre|Fromage|bv,rl|Vin de Savoie, Chignin-Bergeron, Chablis|Un blanc vif, bien plus digeste qu'un rouge.
Fondue savoyarde|fromage montagne|Fromage|bv|Vin de Savoie, Mâcon-Villages, Arbois|Le même blanc que dans le caquelon.
Tartiflette|reblochon montagne|Fromage|bv,ba|Chignin-Bergeron, Vin de Savoie, Pinot Gris d'Alsace|Du frais pour le reblochon.
Comté, beaufort|fromage pate dure cantal|Fromage|ba|Arbois, Côtes du Jura, Château-Chalon|Le Jura avec le Jura.
Chèvre, cabécou|fromage rocamadour crottin|Fromage|bv|Sancerre, Pouilly-Fumé, Touraine|Le sauvignon est fait pour lui.
Roquefort, bleu|fromage persille fourme|Fromage|mo,vd|Monbazillac, Sauternes, Banyuls|Le salé contre le sucré, imparable.
Camembert, brie|fromage croute fleurie|Fromage|rl,bu|Saumur-Champigny, Champagne, Fleurie|Souple, sinon l'amertume prend le dessus.
Plateau de fromages|fromages varies|Fromage|ba,bv,rl|Arbois, Savennières, Saumur-Champigny|Le blanc va avec plus de fromages que le rouge.
Fondant au chocolat|dessert gateau noir mousse|Dessert|vd|Banyuls, Maury, Porto|Les vins doux rouges sont les seuls à tenir le chocolat noir.
Tarte aux pommes, tatin|dessert fruit caramel|Dessert|mo|Coteaux du Layon, Jurançon, Monbazillac|La pomme caramélisée adore les vins doux.
Tarte aux fruits rouges|dessert fraise framboise|Dessert|bu,vd|Champagne, Muscat de Beaumes-de-Venise, Crémant de Loire|Des bulles ou un muscat bien frais.
Tarte au citron|dessert meringue|Dessert|mo|Jurançon, Vouvray, Pacherenc du Vic-Bilh|Il faut du sucre et de l'acidité.
Bûche, gâteau à la crème|dessert noel anniversaire|Dessert|bu,mo|Champagne, Crémant de Bourgogne, Monbazillac|Des bulles pour alléger.
Gâteau aux noix|dessert noix perigord|Dessert|vd,mo|Rivesaltes, Banyuls, Monbazillac|Les notes de noix se répondent.
Apéro entre potes|chips cacahuetes olives aperitif tapas|Apéro et entrées|bv,ro,bu|Côtes de Gascogne, Côtes de Provence, Crémant de Loire|Frais, facile, pas cher.`.split("\n").map(l=>{const[n,m,f,s,a,w]=l.split("|");return{n,m,f,s:s.split(","),a:a.split(", "),w}});
/* Idées à acheter : appellation | maison | cuvée | style | particularité. Des domaines connus, sans prix (il change selon la cuvée et le vendeur). */
const IDEES=`Pécharmant|Château de Tiregand||rp|Le sol de Pécharmant cache une couche d'argile et de fer, le « tran », qui donne des rouges solides et de garde.
Pécharmant|Domaine du Haut-Pécharmant||rp|Un Pécharmant classique de Bergerac, charpenté, qui gagne à attendre quelques années.
Bergerac|Château Tour des Gendres||rr|Un domaine en bio qui a beaucoup fait pour l'image de Bergerac. Fruité, facile à table.
Monbazillac|Château de Monbazillac||mo|Un vrai château au milieu des vignes. Liquoreux doré, au miel et aux fruits confits.
Monbazillac|Château Tirecul La Gravière||mo|L'une des grandes signatures de l'appellation, très concentré, fait pour vieillir longtemps.
Cahors|Château du Cèdre||rp|Le malbec dans toute sa puissance : couleur presque noire, fruits mûrs, épices.
Cahors|Clos Triguedina||rp|Une famille de Puy-l'Évêque, au malbec depuis des générations. Dense et de garde.
Madiran|Château Montus||rp|Le tannat, un des cépages les plus tanniques qui soient. Carafe obligatoire s'il est jeune.
Jurançon|Domaine Cauhapé||mo|Petit manseng vendangé tard : sucré, mais avec une acidité qui le garde frais.
Côtes de Gascogne|Domaine Tariquet|Classic|bv|Le blanc d'apéro par excellence : léger, sec, tout en agrumes, et petit prix.
Marcillac|Domaine du Cros||rl|Le fer servadou de l'Aveyron : poivré, frais, parfait avec une planche.
Côtes de Bourg|Château Falfas||rr|Un domaine en biodynamie depuis longtemps, sur les coteaux face au Médoc.
Castillon - Côtes de Bordeaux|Château d'Aiguilhe||rr|Le voisin de Saint-Émilion : même côté merlot velouté, souvent bien moins cher.
Fronsac|Château Dalem||rp|Des coteaux au-dessus de la Dordogne. Un merlot profond, longtemps sous-estimé.
Lussac - Saint-Émilion|Château Lyonnat||rr|L'un des plus grands domaines de Lussac. Rond, fruits rouges, prêt assez vite.
Saint-Émilion Grand Cru|Château Fombrauge||rp|Merlot et cabernet franc : une matière veloutée et des notes boisées.
Haut-Médoc|Château Sociando-Mallet||rp|Resté hors des classements, mais très suivi par les amateurs. Taillé pour la garde.
Moulis|Château Chasse-Spleen||rp|La plus petite appellation du Médoc. Élégant, et son nom fait toujours parler à table.
Pauillac|Château Pédesclaux||rp|Le cabernet sauvignon chez lui : cassis, cèdre, et une longue garde.
Pomerol|Château La Pointe||rp|Le merlot en version soyeuse. À garder pour une grande occasion.
Pessac-Léognan|Château Carbonnieux||ba|Un blanc de Bordeaux sérieux, frais et un peu fumé, qui vieillit très bien.
Sauternes|Château Guiraud||mo|Premier cru classé, en bio. Abricot, orange confite, une bouteille qui traverse les décennies.
Morgon|Marcel Lapierre||rr|Une figure du vin nature en Beaujolais. Du gamay juteux, loin du beaujolais nouveau.
Fleurie|Clos de la Roilette||rl|Un gamay plus corsé que ses voisins, à la limite de Moulin-à-Vent.
Brouilly|Château de la Chaize||rl|Un château du XVIIe siècle entouré de ses vignes. Léger, tout en fruits rouges.
Chablis|William Fèvre||bv|Un chardonnay tendu : l'ancien sol marin, plein de petites huîtres fossiles, lui donne son caractère.
Chablis Premier Cru|La Chablisienne||ba|La cave coopérative de Chablis, une valeur sûre pour découvrir les premiers crus.
Meursault|Château de Meursault||ba|Le blanc de Bourgogne ample : beurre, noisette, et une longue finale.
Pouilly-Fuissé|Château Fuissé||ba|Au pied de la roche de Solutré. Rond et généreux, plus accessible que Meursault.
Mercurey|Château de Chamirey||rr|Un pinot noir de la Côte Chalonnaise, pour goûter la Bourgogne sans se ruiner.
Côtes du Rhône|E. Guigal||rr|Une grande maison d'Ampuis. Son côtes-du-rhône est une des bonnes affaires les plus connues.
Gigondas|Château de Saint Cosme||rp|Au pied des Dentelles de Montmirail. Grenache puissant, épices et garrigue.
Châteauneuf-du-Pape|Domaine du Vieux Télégraphe||rp|Le plateau de La Crau et ses galets roulés, qui rendent la chaleur aux vignes la nuit.
Vacqueyras|Domaine Le Sang des Cailloux||rp|Un rouge du Sud chaleureux et sauvage, pour les viandes grillées.
Crozes-Hermitage|Alain Graillot||rr|La syrah du nord du Rhône : violette, poivre et olive noire.
Tavel|Château d'Aquéria||ro|Tavel ne fait que du rosé, et du costaud : un rosé de repas, pas de piscine.
Condrieu|E. Guigal||bx|Le viognier dans son berceau : abricot, fleurs blanches, texture presque grasse.
Saumur-Champigny|Domaine des Roches Neuves||rl|Cabernet franc en biodynamie, pur et croquant.
Chinon|Charles Joguet||rr|Un des premiers à séparer ses parcelles à Chinon. Framboise, graphite, belle garde.
Bourgueil|Catherine et Pierre Breton||rr|Du cabernet franc en bio, franc et digeste.
Savennières|Domaine du Closel||ba|Un chenin sec et profond, qui a besoin de temps et d'air.
Vouvray|Domaine Huet||ba|Le chenin sous toutes ses formes, du sec au moelleux. Regarde bien l'étiquette avant d'acheter.
Muscadet Sèvre-et-Maine|Domaine de la Pépière||bv|Élevé sur lie, salin, et souvent étonnant après quelques années.
Sancerre|Domaine Vacheron||bv|Un sauvignon net et minéral, l'ami du crottin de Chavignol.
Riesling d'Alsace|Trimbach||bv|Droit, sec et précis : le riesling sans sucre qui traîne.
Gewurztraminer d'Alsace|Hugel||bx|Rose, litchi, épices : on le reconnaît les yeux fermés.
Champagne|Drappier|Carte d'Or|bu|Une maison familiale de l'Aube, très portée sur le pinot noir. Vineux et gourmand.
Crémant de Loire|Langlois-Chateau||bu|Des bulles faites comme en Champagne, pour bien moins cher.
Picpoul de Pinet|Domaine Félines Jourdan||bv|Le blanc des huîtres de Bouzigues : citron et iode.
Pic Saint-Loup|Domaine de l'Hortus||rp|Des vignes entre deux falaises, des nuits fraîches : un Languedoc tout en finesse.
Faugères|Domaine Léon Barral||rp|Vignes sur schiste, travail très naturel. Du caractère.
Terrasses du Larzac|Mas Jullien||rp|Un des domaines qui ont lancé la réputation du coin. Profond et frais.
Bandol|Domaine Tempier||rp|La référence du mourvèdre : cuir, fruits noirs, et des années devant lui.
Côtes de Provence|Château Minuty||ro|Le rosé pâle de la presqu'île de Saint-Tropez.
Cassis|Clos Sainte Magdeleine||bv|Des vignes en terrasses au-dessus de la mer. Un blanc salin, idéal avec le poisson.
Banyuls|Domaine du Mas Blanc||vd|Un vin doux rouge des terrasses de la côte Vermeille. L'accord rêvé du chocolat.
Maury|Mas Amiel||vd|Une partie des vins vieillit dehors, au soleil, dans des bonbonnes de verre. Cacao et pruneau.
Arbois|Domaine Rolet||ba|Le Jura et ses blancs au goût de noix. Dépaysant, et parfait avec le comté.
Château-Chalon|Domaine Macle||ba|Le vin jaune : plus de six ans de fût, une bouteille de 62 cl et une garde immense.
Chignin-Bergeron|André et Michel Quenard||bx|La roussanne de Savoie : abricot et miel, pour les plats de montagne.
Patrimonio|Domaine Leccia||rp|Le nielluccio corse, cousin du sangiovese italien. Maquis et fruits rouges.
Ajaccio|Clos Capitoro||rr|Le sciaccarello, un cépage corse poivré et tout en finesse.`.split("\n").map(l=>{const[app,dom,cuv,sty,w]=l.split("|");return{app,dom,cuv,sty,w}});
/* L'histoire racontée quand on met une bouteille en cave : par appellation, sinon par région */
const HIST=Object.fromEntries(`Pécharmant|Un tout petit vignoble sur les collines au nord-est de Bergerac, uniquement en rouge. Son secret est sous terre : le « tran », une couche d'argile chargée de fer qui donne au vin sa charpente. On le présente souvent comme le plus grand rouge du Bergeracois.
Bergerac|Les vignes suivent la Dordogne, juste à l'est de Bordeaux, avec les mêmes cépages. Au Moyen Âge, ses vins descendaient déjà la rivière en gabare pour partir vers l'Angleterre, puis plus tard vers la Hollande.
Côtes de Bergerac|Le grand frère du bergerac : mêmes coteaux de Dordogne, mais des règles plus strictes et des vins plus concentrés, souvent élevés plus longtemps.
Monbazillac|Au sud de Bergerac, les brouillards d'automne de la Dordogne et du Gardonne réveillent un champignon, la pourriture noble. Il dessèche les raisins et concentre le sucre. Les Hollandais en raffolaient déjà au XVIIe siècle.
Cahors|Le berceau du malbec, planté dans les méandres du Lot. Au Moyen Âge, on parlait du « vin noir » de Cahors. Le gel de 1956 a presque tout détruit, et les vignerons ont tout reconstruit jusqu'à l'AOC de 1971.
Madiran|Au pied des Pyrénées, le royaume du tannat. Les pèlerins de Saint-Jacques en buvaient déjà, et des moines ont fait grandir le vignoble. Le cépage est si tannique que la technique de la micro-oxygénation y a été inventée pour l'assouplir.
Jurançon|Près de Pau, face aux Pyrénées. La légende raconte qu'on a frotté les lèvres du futur Henri IV avec de l'ail et du jurançon à son baptême. Les raisins restent tard sur la vigne et sèchent au vent chaud du sud.
Gaillac|L'un des plus vieux vignobles de France, déjà actif à l'époque romaine sur les bords du Tarn. On y trouve des cépages qui n'existent presque nulle part ailleurs, comme le mauzac, le duras ou le braucol.
Fronton|Entre Toulouse et Montauban, le pays de la négrette, un cépage presque unique au monde au parfum de violette. C'est le vin historique des Toulousains.
Marcillac|Un petit vignoble de l'Aveyron sur des terres rouge vif. Les moines de Conques y ont développé la vigne, et les mineurs de Decazeville ont longtemps été ses meilleurs clients.
Irouléguy|Le vignoble du Pays basque français, accroché en terrasses dans la montagne. Les moines de Roncevaux y cultivaient la vigne pour les pèlerins. Il a failli disparaître avant de renaître au XXe siècle.
Côtes de Bourg|Sur la rive droite de la Gironde, face au Médoc, dans un paysage si vallonné qu'on l'appelle la petite Suisse girondine. La vigne y est installée depuis les Romains, et le malbec y tient plus de place qu'ailleurs à Bordeaux.
Blaye - Côtes de Bordeaux|Des coteaux autour de la citadelle de Blaye, construite par Vauban et classée à l'UNESCO. Un vignoble ancien, longtemps resté dans l'ombre de ses voisins du Médoc, juste en face.
Bordeaux|La plus grande appellation du Bordelais. Tout a décollé en 1152, quand Aliénor d'Aquitaine a épousé le futur roi d'Angleterre : les Anglais sont devenus fous de ce vin qu'ils appellent le « claret ».
Bordeaux Supérieur|Les mêmes terres que le bordeaux, avec des règles plus strictes et un élevage plus long. Souvent le bon plan de la région pour un rouge qui se garde un peu.
Lussac - Saint-Émilion|L'un des quatre « satellites » de Saint-Émilion, juste au nord, de l'autre côté de la petite rivière Barbanne. Même merlot, sols proches, prix plus doux. Les moines cisterciens y cultivaient déjà la vigne au XIIe siècle.
Montagne - Saint-Émilion|Le plus grand des satellites de Saint-Émilion, avec ses moulins et ses églises romanes. Le merlot y règne sur des coteaux d'argile et de calcaire.
Puisseguin - Saint-Émilion|Un satellite de Saint-Émilion perché sur les hauteurs, aux sols d'argile et de calcaire. Des vins francs, pour la table plus que pour la vitrine.
Castillon - Côtes de Bordeaux|Là où s'est jouée en 1453 la bataille de Castillon, qui a mis fin à la guerre de Cent Ans. Les coteaux prolongent ceux de Saint-Émilion.
Fronsac|Des collines au-dessus de la Dordogne, où Charlemagne aurait fait bâtir une forteresse. Aux XVIIIe et XIXe siècles, ses vins étaient plus réputés que beaucoup de ses voisins aujourd'hui célèbres.
Saint-Émilion|Un village médiéval classé à l'UNESCO avec ses vignes, une première mondiale en 1999. Il doit son nom à un moine breton venu vivre ici en ermite au VIIIe siècle. Son église est creusée dans la roche.
Saint-Émilion Grand Cru|Les mêmes paysages classés à l'UNESCO que Saint-Émilion, mais des rendements plus bas et un élevage plus long. Ses meilleurs châteaux ont leur propre classement, revu régulièrement depuis 1955.
Pomerol|Un petit plateau sans village célèbre ni classement officiel, et pourtant certains des vins les plus chers du monde. Une argile bleue très particulière y donne des merlots incroyablement veloutés.
Lalande-de-Pomerol|De l'autre côté de la Barbanne, juste au nord de Pomerol. Les Hospitaliers y accueillaient les pèlerins de Compostelle. Le velours du merlot, sans le prix du voisin.
Médoc|Une presqu'île entre l'océan et la Gironde. C'était un marais, jusqu'à ce que des ingénieurs hollandais l'assèchent au XVIIe siècle et révèlent ses belles croupes de graviers.
Haut-Médoc|Le terroir qui entoure les villages les plus célèbres du Médoc. Ses graviers gardent la chaleur et font mûrir le cabernet sauvignon.
Margaux|La plus étendue des appellations communales du Médoc, sur des graviers très maigres. Ses vins sont connus pour leur finesse et leurs parfums plus que pour leur force.
Pauillac|Trois des cinq premiers crus classés de Bordeaux sont ici : Lafite, Latour et Mouton. Un petit port sur l'estuaire, des graviers profonds, et un cabernet sauvignon au goût de cassis et de cèdre.
Saint-Julien|La plus petite des quatre grandes communes du Médoc, mais la plus forte proportion de crus classés. Le juste milieu entre la puissance de Pauillac et la finesse de Margaux.
Saint-Estèphe|Tout au nord des grandes communes du Médoc. Ses sols plus argileux gardent la fraîcheur, un atout les années très chaudes.
Pessac-Léognan|Le berceau des grands vins de Bordeaux, aux portes de la ville. Haut-Brion y était déjà servi à Londres au XVIIe siècle. Certaines vignes sont aujourd'hui entourées de maisons.
Graves|Son nom vient des graviers déposés par la Garonne. C'est le plus ancien vignoble bordelais réputé, à l'aise en rouge comme en blanc.
Sauternes|Le Ciron, une petite rivière froide, rencontre la Garonne plus tiède : cela fait naître des brouillards et la pourriture noble. On vendange grain par grain, en plusieurs passages. Yquem a son rang à part depuis 1855.
Chablis|Il y a 150 millions d'années, il y avait la mer ici. Le sol est plein de petites huîtres fossiles, et on leur attribue volontiers le côté iodé du vin. Au printemps, on allume des bougies dans les vignes contre le gel.
Gevrey-Chambertin|Neuf grands crus dans une seule commune, un record en Bourgogne. Le chambertin était le vin préféré de Napoléon, qui le coupait d'eau.
Meursault|Un village de blancs, avec son hôtel de ville aux tuiles vernissées. Chaque novembre, la Paulée réunit les vignerons pour un immense repas où chacun apporte ses bouteilles.
Pommard|Un des noms les plus connus de Bourgogne. L'argile et le fer de ses sols donnent un pinot noir plus costaud que ses voisins.
Mercurey|Le village le plus réputé de la Côte Chalonnaise. Son nom viendrait d'un temple dédié au dieu Mercure.
Bourgogne|Ici, les moines de Cluny et de Cîteaux ont étudié la vigne parcelle par parcelle pendant des siècles. Ces petites parcelles, les « climats », sont classées à l'UNESCO depuis 2015.
Beaujolais|Le pays du gamay, chassé de Bourgogne en 1395 par le duc Philippe le Hardi, qui le trouvait indigne. Il a trouvé son bonheur sur les granites du Beaujolais.
Brouilly|Le plus grand des dix crus du Beaujolais, autour du mont Brouilly et de sa chapelle, où les vignerons montent chaque année.
Morgon|Un cru du Beaujolais qui vieillit si bien qu'on dit qu'il « morgonne » : avec l'âge, il se met à ressembler à un bourgogne. Sa colline vedette s'appelle la Côte du Py.
Fleurie|Un cru du Beaujolais au nom parfait, sur des granites roses. La chapelle de la Madone veille sur les vignes.
Moulin-à-Vent|Il porte le nom de son vieux moulin, pas d'un village. Le manganèse de son sol donne le cru le plus solide du Beaujolais.
Saint-Amour|Le cru le plus au nord du Beaujolais. Avec un nom pareil, une bonne partie des bouteilles se vend autour de la Saint-Valentin.
Côtes du Rhône|Les Romains plantaient déjà ici. Au XVIIIe siècle, les tonneaux du coin étaient marqués « CDR » pour éviter les fraudes, bien avant les appellations modernes.
Châteauneuf-du-Pape|Quand les papes vivaient à Avignon, au XIVe siècle, ils ont fait bâtir ici leur château d'été. En 1923, ses vignerons ont écrit des règles qui ont servi de modèle aux AOC françaises.
Gigondas|Au pied des Dentelles de Montmirail. Son nom viendrait du latin « jocunditas », la joie. Les vignes montent en altitude, ce qui garde de la fraîcheur.
Vacqueyras|Le voisin de Gigondas, village du troubadour Raimbaut de Vaqueiras. Il est passé cru en 1990.
Tavel|Uniquement du rosé, depuis toujours. Un rosé coloré et charnu, apprécié à la cour des rois de France.
Hermitage|La légende parle d'un chevalier revenu de croisade, Gaspard de Stérimberg, installé en ermite sur la colline. Au XIXe siècle, on s'en servait même pour renforcer certains bordeaux.
Côte-Rôtie|Des terrasses si raides que tout se fait à la main, face au soleil, d'où la côte « rôtie ». La syrah y est parfois mariée à un peu de viognier, un cépage blanc.
Saint-Joseph|Une longue bande de coteaux sur la rive droite du Rhône. Victor Hugo cite le vin de Mauves, un de ses villages, dans Les Misérables.
Crozes-Hermitage|La grande appellation du nord du Rhône, tout autour de la colline de l'Hermitage. La même syrah, plus facile et plus abordable.
Condrieu|Le viognier a failli disparaître : dans les années 1960, il ne restait que quelques hectares ici. Quelques vignerons têtus l'ont sauvé, et on en plante maintenant dans le monde entier.
Saumur-Champigny|Le tuffeau, cette pierre blanche des châteaux de la Loire, est sous les vignes. Les carrières dont on l'a tirée servent aujourd'hui de caves.
Chinon|Le vin de Rabelais, né tout près et grand amateur de la bouteille du pays. Les caves creusées dans le tuffeau, sous la forteresse, sont immenses.
Bourgueil|Le cabernet franc, qu'on appelle ici « breton », y serait arrivé par les moines de l'abbaye au Moyen Âge.
Saint-Nicolas-de-Bourgueil|Un seul village, voisin de Bourgueil, sur des graviers et des sables qui donnent un cabernet franc léger et croquant.
Vouvray|Des caves creusées dans la roche au bord de la Loire, et un seul cépage roi, le chenin. Selon l'année, il devient sec, moelleux ou pétillant.
Sancerre|Une colline au-dessus de la Loire, bien connue aujourd'hui pour son blanc. Pourtant, avant le phylloxéra, on y buvait surtout du rouge.
Pouilly-Fumé|Le « fumé » vient peut-être du voile gris sur les raisins mûrs, ou du goût de pierre à fusil que donne le silex.
Muscadet Sèvre-et-Maine|Après le terrible gel de 1709, on a replanté près de Nantes un cépage résistant venu de Bourgogne, le melon. Aujourd'hui, on l'élève « sur lie » pour lui donner du relief.
Riesling d'Alsace|Le cépage roi de l'Alsace, à l'abri des Vosges qui arrêtent la pluie. Colmar est l'une des villes les plus sèches de France.
Gewurztraminer d'Alsace|« Gewürz » veut dire épice en allemand. C'est un cousin très parfumé du traminer, avec des raisins roses.
Champagne|Dom Pérignon n'a pas inventé les bulles : ce moine a surtout perfectionné l'art des assemblages. La veuve Clicquot, elle, a trouvé comment rendre le vin limpide. Les caves de craie sont classées à l'UNESCO.
Picpoul de Pinet|Face à l'étang de Thau et à ses parcs à huîtres. « Piquepoul » voudrait dire « pique-lèvre », à cause de sa fraîcheur.
Corbières|Un immense vignoble de garrigue, sous les châteaux cathares. Le carignan de vieilles vignes y fait des merveilles.
Minervois|Il porte le nom de Minerve, une cité cathare assiégée en 1210. Les vignes descendent en gradins de la Montagne Noire.
Fitou|La plus ancienne AOC de rouge du Languedoc, reconnue en 1948, entre la mer et les Corbières.
Pic Saint-Loup|Au nord de Montpellier, sous une grande falaise. Il tombe plus de pluie qu'ailleurs en Languedoc et les nuits sont fraîches, ce qui donne des rouges fins.
Blanquette de Limoux|D'après la tradition, des moines de Saint-Hilaire auraient découvert les bulles ici en 1531, bien avant la Champagne.
Bandol|Les bateaux partaient du port de Bandol avec des tonneaux marqués d'un « B ». Le mourvèdre veut voir la mer, dit-on ici, et les rouges passent au moins 18 mois sous bois.
Côtes de Provence|Le plus vieux vignoble de France : les Grecs ont planté la vigne à Marseille il y a 2 600 ans. Les premiers vins étaient sans doute déjà de couleur claire.
Banyuls|Des terrasses de schiste qui tombent dans la Méditerranée. On ajoute de l'alcool pendant la fermentation pour garder le sucre du raisin, une méthode mise au point à Montpellier au XIIIe siècle.
Maury|Au pied du château cathare de Quéribus, sur des schistes noirs. Le grenache y donne des vins doux au goût de cacao et de pruneau.
Arbois|La ville où Louis Pasteur a grandi. C'est ici qu'il a fait des expériences sur la fermentation du vin. En 1936, Arbois a été l'une des toutes premières AOC de France.
Château-Chalon|Le royaume du vin jaune : au moins six ans et trois mois en fût, sous un voile de levures. La bouteille, le clavelin, fait 62 cl, ce qui resterait d'un litre après tout ce temps.
Ajaccio|Le vignoble de la ville natale de Napoléon, sur des coteaux de granite. Son cépage, le sciaccarello, veut dire « croquant ».
Patrimonio|Au nord de la Corse, à l'entrée du cap. C'est la première AOC de l'île, reconnue en 1968.
Rioja|Au XIXe siècle, des négociants bordelais chassés par les maladies de la vigne sont venus ici avec leurs barriques. L'élevage long en fût est resté la marque de la maison.
Chianti Classico|Entre Florence et Sienne. Le coq noir sur le goulot rappelle une légende : les deux villes auraient fixé leur frontière grâce à une course de cavaliers partis au chant du coq.
Barolo|« Le roi des vins, le vin des rois », dit-on dans le Piémont. Le nebbiolo tirerait son nom de la nebbia, le brouillard d'automne.
Prosecco|Des collines du nord-est de l'Italie. Ses bulles naissent en cuve et non en bouteille, pour garder le fruit tout frais.
Porto|Des Anglais privés de bordeaux par les guerres se sont tournés vers le Portugal. On ajoutait de l'eau-de-vie pour que le vin supporte le voyage. La vallée du Douro est délimitée depuis 1756.
Mendoza|Le malbec, venu du Sud-Ouest de la France au XIXe siècle, a trouvé une deuxième vie au pied des Andes, à plus de 800 mètres d'altitude.`.split("\n").map(l=>{const i=l.indexOf("|");return[l.slice(0,i),l.slice(i+1)]}));
const HREG={
"Sud-Ouest":"Le Sud-Ouest, c'est une mosaïque de petits vignobles entre Dordogne et Pyrénées, avec des cépages qu'on ne trouve presque nulle part ailleurs. Pendant des siècles, Bordeaux gardait la priorité sur ses propres vins et freinait ceux du « haut pays ».",
Bordeaux:"Bordeaux exporte ses vins depuis le Moyen Âge, grâce à son port et à ses clients anglais. Sa force, c'est l'assemblage : plusieurs cépages mariés pour équilibrer le vin chaque année.",
Bourgogne:"En Bourgogne, tout est une histoire de parcelles. Les moines les ont observées pendant des siècles, et ces « climats » sont classés à l'UNESCO depuis 2015. Un rouge, c'est du pinot noir ; un blanc, presque toujours du chardonnay.",
Beaujolais:"Le Beaujolais, c'est le gamay sur le granite. On met les grappes entières en cuve, ce qui donne ces vins juteux et fruités. Ses dix crus n'ont rien à voir avec le beaujolais nouveau.",
"Rhône":"La vallée du Rhône est une route du vin depuis les Romains. Au nord, la syrah s'accroche à des pentes raides ; au sud, le grenache profite du soleil et du mistral.",
Loire:"Le plus long fleuve de France, et l'un de ses vignobles les plus variés. Les rois y ont bâti leurs châteaux et bu les vins du coin. Le style est frais, digeste, tout en finesse.",
Alsace:"Entre les Vosges et le Rhin, l'Alsace a changé plusieurs fois de pays et gardé les deux cultures. C'est l'une des rares régions de France où le nom du cépage est en grand sur l'étiquette.",
Champagne:"Un climat froid, des sols de craie et une deuxième fermentation en bouteille : c'est ce qui fait naître les bulles.",
Languedoc:"Longtemps l'usine à vin de la France, le Languedoc a misé sur la qualité. Garrigue, vieux carignans et vignerons audacieux en font aujourd'hui un beau terrain de bons plans.",
Roussillon:"Au pied des Pyrénées, en pays catalan, avec énormément de soleil et de vent. Des vieilles vignes de grenache, et une grande tradition de vins doux.",
Provence:"Les Grecs ont apporté la vigne à Marseille il y a 2 600 ans : c'est le plus vieux vignoble de France. Aujourd'hui, le rosé y est roi.",
Corse:"Une montagne dans la mer, avec des cépages bien à elle comme le nielluccio et le sciaccarello. Le maquis se retrouve dans le verre.",
Jura:"Un petit vignoble au goût unique, entre Bourgogne et Suisse. Le savagnin élevé sous voile lui donne ses arômes de noix.",
Savoie:"Des vignes au pied des Alpes, sur des pentes parfois très raides, avec des cépages de montagne comme la jacquère ou la mondeuse.",
Espagne:"L'Espagne a la plus grande surface de vignes au monde. Elle aime laisser vieillir ses rouges : « crianza », « reserva » et « gran reserva » indiquent ce temps d'élevage.",
Italie:"Les Grecs appelaient déjà le sud de l'Italie « Œnotria », la terre du vin. Le pays compte des centaines de cépages, presque un par vallée.",
Portugal:"Le Portugal garde précieusement ses propres cépages, plus de 200. Et c'est le pays du liège : une bonne partie des bouchons du monde vient de là.",
Argentine:"La vigne pousse en altitude, au pied des Andes, arrosée par la fonte des neiges.",
"États-Unis":"En 1976, à Paris, des dégustateurs français ont placé à l'aveugle des vins californiens devant de grands crus français. Le monde du vin ne s'en est jamais remis.",
Australie:"Des vignes de syrah parmi les plus vieilles du monde, plantées au XIXe siècle et épargnées par le phylloxéra.",
"Nouvelle-Zélande":"Un vignoble tout jeune : les premiers sauvignons de Marlborough datent des années 1970, et ils ont conquis la planète.",
France:"Un vin sans région précise : le vigneron est libre de ses cépages et de ses mélanges. On y trouve du très simple comme de vraies pépites."};
const CEP={Merlot:"rondeur et fruits noirs","Cabernet Sauvignon":"cassis et structure","Cabernet Franc":"framboise et fraîcheur",Malbec:"mûre et couleur profonde",Tannat:"puissance et tanins",Syrah:"poivre et violette",Shiraz:"épices et fruits mûrs",Grenache:"fruits rouges mûrs et chaleur",Mourvèdre:"cuir et fruits noirs",Carignan:"garrigue et caractère",Cinsault:"légèreté et fruits rouges","Pinot Noir":"cerise et finesse",Gamay:"fruits rouges croquants",Négrette:"violette et réglisse","Fer Servadou":"poivre et cassis",Chardonnay:"fleurs blanches et beurre",Sauvignon:"agrumes et vivacité",Sémillon:"miel et rondeur",Muscadelle:"parfum de fleurs",Chenin:"coing et belle acidité",Riesling:"citron et droiture",Gewurztraminer:"rose et litchi",Viognier:"abricot et fleurs","Petit Manseng":"fruits confits et fraîcheur","Gros Manseng":"agrumes et fruits exotiques","Melon de Bourgogne":"citron et sel",Muscat:"raisin frais",Savagnin:"noix et épices",Nielluccio:"maquis et fruits rouges",Sciaccarello:"poivre et finesse",Tempranillo:"cerise et cuir",Sangiovese:"cerise acidulée",Nebbiolo:"rose et tanins fermes",Meunier:"fruit et souplesse"};
/* Vins avec leur vraie photo : appellation | maison | cuvée | style | photo. Photos : contributeurs Open Food Facts, licence CC BY-SA 3.0 */
`Bergerac|La Cave d'Augustin Florent||rr|3245414914704-d
Côtes de Bergerac|Roc de Breyssac|Moelleux|mo|3256220653091-d
Monbazillac|Château Haut-Marsalet||mo|3423290185450
Cahors|Clos des Batuts||rp|3540803257524-d
Buzet|L'Intact|sans sulfites|rr|08811712
Côtes de Duras|Berticot|BB de Berticot|bv|3259869654917
Gaillac|Domaine de Labarthe||rr|3565461115405
Jurançon|Viguerie Royale|Cuvée du Baptême|mo|3300943335076
Côtes de Gascogne|Domaine Tariquet|Rosé de Pressée|ro|3359880100247
Côtes de Gascogne|Domaine de Joÿ|Saint-André|bx|3760174330637
Bordeaux|Baron de Lestac||rr|3211203433220-d
Bordeaux|Mouton Cadet||rr|3262151637376
Bordeaux Supérieur|Léo by Léo||rr|3662312014297
Côtes de Bourg|Château Relais de la Poste||rr|3455882015029
Blaye - Côtes de Bordeaux|Château Haut Lalande||rr|3480520300489
Lussac - Saint-Émilion|Vieux Château Chambeau||rr|3507050002185
Montagne - Saint-Émilion|La Cave d'Augustin Florent||rr|3245414538757-d
Médoc|Chevalier de Landérac||rp|3256220367523-d
Haut-Médoc|Château Barreyres||rp|3211209133452
Haut-Médoc|Les Hauts de Trintaudon||rp|3286170807121
Saint-Julien|Château du Glana||rp|3760150610159-d
Graves|Château Les Queyrats||rr|20466961
Sauternes|La Cave d'Augustin Florent||mo|3245414984219-d
Bourgogne|Couvent des Visitandines|Pinot Noir|rl|3040072714631
Aloxe-Corton|Émile Chandesais||rp|3267681356827
Givry|Vignerons de Buxy|Buissonnier|rr|3330540102221
Crémant de Bourgogne|Veuve Ambal|Grande Cuvée|bu|3299641100010
Beaujolais|Domaine du Perchoir||rl|3760011901068-d
Morgon|Arnaud Aucœur|Côte du Py|rr|3760014286209
Brouilly|Expert Club||rl|3250390290544
Moulin-à-Vent|Arnaud Aucœur||rr|3760014287466
Saint-Amour|Domaine des Préaux||rl|3264380081326-d
Côtes du Rhône|E. Guigal||rr|3536650501002
Côtes du Rhône|Les Combes de Saint-Sauveur||rr|3211203421852
Côtes du Rhône Villages|Cellier des Dauphins||rr|14001475
Rasteau|Ortas||rp|3271923133015
Cairanne|Famille Perrin|Peyre Blanche|rp|3296180000696
Ventoux|Caroline Bonnefoy|Les 3 Terres|rr|3700412103005
Luberon|Marrenon|Petula|ro|3256811113911
Crozes-Hermitage|Cave de Tain|Les 3 Lys|rr|3234783143433
Saint-Joseph|M. Chapoutier||rp|3222473272303
Muscat de Beaumes-de-Venise|SCA Rhônes||vd|3280790000054
Saumur-Champigny|Domaine d'Aunis||rl|3149070028587
Saumur-Champigny|Domaine de la Roberdière||rl|3660989119758
Bourgueil|La Cave d'Augustin Florent||rr|3245414712102
Saint-Nicolas-de-Bourgueil|La Cave d'Augustin Florent||rl|3245415839044
Anjou|Baron de la Varière||rl|3464670001519
Coteaux du Layon|Expert Club||mo|3250390423881-d
Vouvray|C. Greffe|Brut|bu|3215190002780
Touraine|Secrets de Chai|Sauvignon|bv|3215190002513-d
Menetou-Salon|Domaine de Jesmet||bv|3463310025243-d
Quincy|Domaine Philippe Portier||bv|3544980009914
Cabernet d'Anjou|Château de Mauny||ro|3507110014653
Crémant de Loire|Marque U|Brut|bu|3256221981773-d
Riesling d'Alsace|Cave de Beblenheim||bv|3267980900042
Pinot Gris d'Alsace|Wolfberger||ba|3221249450341
Sylvaner d'Alsace|Rosenhof||bv|3256220653381-d
Crémant d'Alsace|Wolfberger|Rosé|bu|3221240002952
Champagne|Nicolas Feuillatte|Grande Réserve|bu|3282946015837
Champagne|G.H. Mumm|Cordon Rouge|bu|3043700103715
Champagne|Veuve Clicquot|Brut|bu|3049610004104-d
Champagne|Deutz|Brut|bu|3359952005005
Champagne|Tsarine|Cuvée Premium|bu|3416181017169
Corbières|Château Vaugelas||rr|3443660001760
Minervois|Artix||rr|3700956501954
Fitou|Réserve des Tamaris||rp|3660989255869-d
Saint-Chinian|Col de la Serre||rr|3379431111713
Faugères|Mas Olivier||rp|3270871036034-d
Picpoul de Pinet|Ormarine||bv|3186127761219
Pays d'Oc|Roche Mazet|Merlot|rr|3175520018655
Banyuls|Itinéraire de nos Régions|Traditionnel|vd|3250390030959-d
Muscat de Rivesaltes|Château de Caladroy||vd|3576781030675
Côtes de Provence|Au Bonheur des Dames||ro|3770010350002
Côtes de Provence|Haussmann|Sélection|ro|3438910871217
Bandol|La Cave d'Augustin Florent|Rosé|ro|3245415830959
Vin de Savoie|Domaine Charles Gonnet|Chignin|bv|3416890000100
Rioja|Marqués de Cáceres||rp|8410406311006-d
Prosecco|Riccadonna||bu|8000368202605-d
Porto|Sandeman|Ruby|vd|5601083001585-d
Chablis|Famille Brocard|Sainte Céline|bv|3436804103413
Tavel|Château d'Aquéria||ro|3481661065756-d
Saumur|Terre de Brézé|Chenin|bv|3760188290514
Pécharmant|Domaine des Costes|Cuvée Tradition|rp|3502680000020-d
Pécharmant|Château Corbiac||rp|3760025600087
Pécharmant|Château Le Charmeil||rp|3392320680725-d
Madiran|Clos de l'Église||rp|3760079840064
Madiran|Domaine Moutha||rp|3270250384657
Meursault|Guy Bocard|Charmes Premier Cru|ba|2000000001497
Saint-Véran|Domaine Clos de Chevigne||ba|3760165608868
Mâcon-Villages|Clos de Pize||bv|3443200820189
Sancerre|Florian Mollet||bv|3285640110525-d
Sancerre|Domaine Pierre Martin|Chavignol|bv|3770002602065
Arbois|Fruitière Vinicole d'Arbois|Savagnin|ba|3305490003546-d
Pomerol|Château du Tailhas||rp|3660989153066
Pomerol|Le Carillon de Rouget||rp|3258691587646
Mercurey|Albert Bichot||rr|3296311134009-d
Pouilly-Fuissé|Clos Reyssier||ba|3490870262016
Chinon|Domaine de la Morandière||rr|3512673118755
Chinon|Prince de la Devinière||rr|3172250000134
Savennières|Moulin de Chauvigné||ba|3570550000432-d
Muscadet Sèvre-et-Maine|Château de la Métairie||bv|3586260205111
Muscadet Sèvre-et-Maine|Domaine Gadais|Tradition|bv|3541740001263-d
Pinot Blanc d'Alsace|Jean-Victor Schutz||bv|3760039905215
Chianti Classico|Valiano||rr|8007674005074-d
Saint-Émilion|Château Grand Bigaroux||rp|3192371104214-d
Saint-Émilion|Léo de la Gaffelière||rp|3662312016949-d
Pessac-Léognan|Château Olivier||rp|3760072792513
Entre-deux-Mers|La Cave d'Augustin Florent||bv|3245415566780-d
Fleurie|Domaine de la Madone||rl|3760067610013
Gewurztraminer d'Alsace|Cave de Turckheim||bx|3274550822260-d
Chignin-Bergeron|Jean-François Quénard|Au Pied des Tours|bx|2000000069136
Mendoza|Morador|Malbec|rp|01558098-d
Fronton|Château Saint-Louis||rr|3760081153046
Pacherenc du Vic-Bilh|Chênaie du Tilh||mo|3270040270139
Marcillac|Les Burons||rl|3373380000210
Pauillac|La Tourelle de Croizet-Bages||rp|3450301123408-d
Chablis Premier Cru|Olivier Tricon|Montée de Tonnerre|ba|3506124250118
Volnay|Hospices de Beaune|Santenots, Cuvée Gauvain|rr|3296311160015
Puligny-Montrachet|Jean Féry et Fils|Les Nosroyes|ba|2000000069109
Beaujolais-Villages|Baronne du Chatelard|Vieilles Vignes|rl|3760050613090
Châteauneuf-du-Pape|Clos de la Font du Pape||rp|3760145709202-d
Gigondas|Le Forlancier||rp|3453169173288
Cornas|Cave de Tain|Grand Classique|rp|3234787103907-d
Condrieu|Roland Grangier|Les Terrasses|bx|3760164011454-d
Beaumes-de-Venise|Rhonéa|Terres du Trias|rp|3280790011531
Pouilly-Fumé|Domaine Moreux||bv|3453555800057
Muscat d'Alsace|Wolfberger||bx|3221249550348
Limoux|Château Villelongue|Chardonnay|ba|3500610112157
Maury|Reflets de France|Grenat|vd|3245390159090-d
Rivesaltes|Vabé||vd|3013010005412
Côtes du Jura|Marcel Cabelier|Chardonnay|ba|3570590109355-d
Château-Chalon|Marcel Cabelier||ba|3570590109379
Valpolicella|Brigaldara||rl|8032610361020-d
Montravel|Château Pique-Sègue||bv|3245390244611-d
Saussignac|Époque||mo|3700898214066
Irouléguy|Domaine Mourguy||rp|3489720000434
Castillon - Côtes de Bordeaux|Château d'Aiguilhe||rr|3258691444741
Castillon - Côtes de Bordeaux|Château La Rose Beauséjour||rr|3230711726020-d
Fronsac|Château La Venelle||rp|3433330059733
Canon-Fronsac|Château Caillou||rp|3433330061873
Saint-Émilion Grand Cru|Château La Grâce Dieu Les Menuts||rp|3760196260141
Puisseguin - Saint-Émilion|Château Fongaban||rr|3770009106023
Lalande-de-Pomerol|Château Vieille Dynastie||rr|3760172290223
Moulis|Château Poujeaux||rp|3441941111108
Listrac-Médoc|Château La Bécade||rp|3326801192049-d
Margaux|Château du Tertre||rp|3277034723404
Saint-Estèphe|Tour des Termes|Préface|rp|3466661401902
Loupiac|Château Pontac||mo|3760237477484
Bourgogne Aligoté|Albert Bichot||bv|0087113111205
Hautes-Côtes de Nuits|Hudelot-Bajard||rl|3463640045805
Hautes-Côtes de Beaune|Albert Bichot||rl|3296311170007
Gevrey-Chambertin|Domaine Trapet||rp|3494967200004
Pommard|Bouchard Père et Fils||rp|3337694099278
Beaune|Henri de Villamont||rr|3760004143635
Chassagne-Montrachet|Louis Latour||ba|3566921151216
Juliénas|Mommessin||rl|3264380082835
Chiroubles|Domaine du Pressoir Fleuri|Vieilles Vignes|rl|3760011909606
Vacqueyras|Rhonéa|Fontimple|rp|3338692320418
Lirac|Château de Montfaucon||rp|3760007340024
Côte-Rôtie|E. Guigal|Brune et Blonde|rp|3536650102001
Montlouis|Domaine de la Taille aux Loups|Rémus|ba|2000000111628-d
Alsace Grand Cru|Wolfberger|Steinert|ba|3221249863158
Minervois-La Livinière|Domaine des Garennes||rp|3245390248329-d
Pic Saint-Loup|Mazet|Cuvée Réserve|rp|3186128028366
Languedoc|Mythique||rr|3308440039435
Côtes du Roussillon Villages|Gérard Bertrand|La Combe du Roy|rp|3514120106650
Côtes du Roussillon|Domaine Cazes|John Wine|rr|3248847750208-d
Collioure|Domaine de la Rectorie|L'Argile|ba|3346040034429
Coteaux d'Aix-en-Provence|Le Cellier de Saint-Louis||ro|3269210254611
Patrimonio|Domaine Leccia||rp|3354720000015-d
Vin de Corse|L'Âme du Terroir||rr|3257981174849`.split("\n").forEach(l=>{const[app,dom,cuv,sty,ph]=l.split("|"),x=IDEES.find(x=>x.dom===dom&&x.app===app&&!x.ph&&!x.cuv===!cuv);if(x)Object.assign(x,{ph,sty,cuv});else IDEES.push({app,dom,cuv,sty,ph,w:""})});
/* contours des bouteilles détourées de ph/ : largeur|hauteur|tracé */
const CTR={"01558098-d":"194|639|M75.6 6L71.8 7L70.4 8L69.4 9L68 11L66.9 14L66.5 17L66.5 28L66 36L66 49L65.7 54L64.1 56L61 59L47.1 71L35.8 82L32.3 86L29.1 90L23.9 98L21.7 103L20.3 107L17.7 117L16.4 126L15.2 143L14.1 171L13.8 196L13.9 232L14.9 271L15 298L14.4 334L12.3 411L11.3 466L10.2 507L10.7 570L11.4 584L11.4 593L12.4 594L12.4 598L13.4 599L13.4 601L16.4 604L16.4 605L17.4 606L17.4 608L18.4 609L18.4 611L19.4 612L19.4 614L21.4 616L21.4 617L22.4 618L23.3 623L24.6 626L27.1 629L29.8 631L32 632L37.6 633Q97 637.8 156.4 633L162 632L164.2 631L166.9 629L169.4 626L170.7 623L171.6 618L172.6 617L172.6 616L174.6 614L174.6 612L175.6 611L175.6 609L176.6 608L176.6 606L177.6 605L177.6 604L180.6 601L180.6 599L181.6 598L181.6 594L182.6 593L182.6 584L183.3 570L183.8 507L182.7 466L181.7 411L179.6 334L179 298L179.1 271L180.1 232L180.2 196L179.9 171L178.8 143L177.6 126L176.3 117L173.7 107L172.3 103L170.1 98L164.9 90L161.7 86L158.2 82L146.9 71L133 59L129.9 56L128.3 54L128 49L128 36L127.5 28L127.5 17L127.1 14L126 11L124.6 9L123.6 8L122.2 7L118.4 6Z","2000000111628-d":"196|680|M76.8 5.1L73.3 5.9L72 6.7L71 7.6L69.5 9.3L68.5 11L67.9 12.7L67.4 15.2L66.8 36.3L67.7 64.1L67.8 78.5L66.9 151.9L66.4 162.8L65.4 174.6L63.1 192.4L61.2 203.3L59 213.4L56.7 222.7L52.9 235.4L46.7 253.9L36.1 281.8L30.7 297L26.2 311.3L21.5 328.2L17.9 344.2L15.4 359.4L13.2 376.3L10.9 399.9L10.3 425.2L11.8 498.6L11.7 509.6L12 540L13.6 586.4L14.3 626.8L14.9 627.7L14.9 640.3L15.4 646.3L15.7 647.1L15.7 654.7L16.6 655.5L16.6 658.1L17.4 658.9L17.4 661.4L18.4 662.3L18.7 664L19.7 664.8L20.1 665.7L21.3 666.5L21.7 667.3L23 668.2L23.7 669L25.2 669.9L26 670.7L30 673.3L32 674.1L37.2 674.9Q97.9 679.9 158.5 674.9L163.7 674.1L165.7 673.3L169.7 670.7L170.6 669.9L172.1 669L172.7 668.2L174 667.3L174.5 666.5L175.7 665.7L176 664.8L177.1 664L177.4 662.3L178.3 661.4L178.3 658.9L179.1 658.1L179.1 655.5L180 654.7L180 647.1L180.3 646.3L180.8 640.3L180.8 627.7L181.4 626.8L182.2 586.4L183.8 540L184 509.6L183.9 498.6L185.4 425.2L184.8 399.9L182.5 376.3L180.4 359.4L177.8 344.2L174.3 328.2L169.6 311.3L165.1 297L159.6 281.8L149 253.9L142.8 235.4L139.1 222.7L136.7 213.4L134.6 203.3L132.6 192.4L130.3 174.6L129.4 162.8L128.9 151.9L127.9 78.5L128 64.1L129 36.3L128.4 15.2L127.9 12.7L127.2 11L126.2 9.3L124.8 7.6L123.8 6.7L122.4 5.9L118.9 5.1Z","3049610004104-d":"202|680|M79.1 5.3L75.4 6.2L74 7.1L73 8L71.6 9.8L70.6 11.5L69.7 15.1L69.6 28.4L69.1 32.8L69.1 36.3L69.8 47L70.2 49.6L71 68.3L71.7 74.5L71.7 83.3L70 118.8L68.4 135.6L66.4 149.8L64.5 159.6L59.4 181.7L53.5 211L50.7 223.4L44.8 245.6L32.1 290.8L26.6 311.2L21.1 333.4L19.3 342.2L17.5 352.9L14.6 376.8L14.5 391L13 411.4L13 417.6L11 470.8L10.8 485L11.2 524.9L11.2 604.6L12 627.7L13 628.6L13 635.7L13.9 636.6L13.9 640.1L14.7 641L14.7 642.8L15.6 643.7L15.6 644.5L17.4 646.3L17.4 647.2L20.1 649.9L20.1 650.7L22.7 653.4L23.1 661.4L23.8 664L24.6 665.8L25.7 667.6L27.3 669.4L29.5 671.1L31.1 672L33.2 672.9L38.6 673.8Q101.1 678.9 163.6 673.8L169 672.9L171.1 672L172.6 671.1L174.8 669.4L176.4 667.6L177.5 665.8L178.3 664L179 661.4L179.4 653.4L182.1 650.7L182.1 649.9L184.7 647.2L184.7 646.3L186.5 644.5L186.5 643.7L187.4 642.8L187.4 641L188.3 640.1L188.3 636.6L189.2 635.7L189.2 628.6L190.1 627.7L191 604.6L191 524.9L191.4 485L191.1 470.8L189.1 417.6L189.2 411.4L187.7 391L187.5 376.8L184.7 352.9L182.9 342.2L181 333.4L175.5 311.2L170.1 290.8L157.3 245.6L151.4 223.4L148.7 211L142.8 181.7L137.6 159.6L135.7 149.8L133.8 135.6L132.2 118.8L130.4 83.3L130.5 74.5L131.1 68.3L132 49.6L132.4 47L133 36.3L133 32.8L132.5 28.4L132.4 15.1L131.5 11.5L130.6 9.8L129.2 8L128.2 7.1L126.7 6.2L123.1 5.3Z","3192371104214-d":"183|680|M71.8 5.1L68.4 5.9L67.1 6.8L65.4 8.5L64.2 10.2L63.5 11.9L62.7 16.1L62.2 39.9L62.7 67.9L61.4 106.1L61.6 166.4L61.3 171.5L60.6 175.7L59.2 180L57.3 184.2L54.6 188.5L51 193.6L44.2 201.2L31.6 213.9L26.8 219L22.6 224.1L19.7 228.4L16.4 234.3L14.2 240.2L12.7 247L12 254.7L11.1 282.7L10.7 331.1L10.7 662.2L11.1 664.7L12.2 667.3L14.1 669.8L16 671.5L17.3 672.4L21.9 674.1L27.5 674.9Q91.7 679.5 155.8 674.9L161.5 674.1L166 672.4L167.3 671.5L169.3 669.8L171.2 667.3L172.3 664.7L172.7 662.2L172.7 331.1L172.2 282.7L171.4 254.7L170.6 247L169.2 240.2L166.9 234.3L163.7 228.4L160.8 224.1L156.6 219L151.8 213.9L139.1 201.2L132.4 193.6L128.7 188.5L126.1 184.2L124.1 180L122.8 175.7L122.1 171.5L121.7 166.4L122 106.1L120.7 67.9L121.2 39.9L120.7 16.1L119.9 11.9L119.1 10.2L118 8.5L116.3 6.8L114.9 5.9L111.6 5.1Z","3211203433220-d":"169|680|M63 5.1L59.5 6L58.1 6.8L56.4 8.5L55.3 10.2L54.6 11.9L54 15.3L53.9 24.7L54.9 40L55.8 66.4L53.9 161.7L53.5 166.8L52.8 171.1L51.6 175.3L49.9 179.6L47.2 184.7L44 189.8L36.9 199.1L22 217L18.8 221.3L15.6 226.4L13.3 230.6L11.7 234.9L10.6 239.1L10.2 243.4L10.1 345.5L10.6 387.2L10.3 434.9L10.6 468.1L10.6 622.1L10.8 642.6L11.4 643.4L11.5 649.4L14.2 650.2L17.1 652.8L17.3 653.6L19.5 655.3L19.8 656.2L21.7 657.9L23.9 662.1L25.8 664.7L27.4 666.4L30.6 668.9L33.6 670.6L35.9 671.5L41.5 672.3Q84.3 681.3 127 672.3L132.6 671.5L134.9 670.6L138 668.9L141.1 666.4L142.7 664.7L144.6 662.1L146.8 657.9L148.7 656.2L149 655.3L151.2 653.6L151.4 652.8L154.3 650.2L157 649.4L157.1 643.4L157.7 642.6L158 622.1L158 468.1L158.2 434.9L158 387.2L158.4 345.5L158.3 243.4L157.9 239.1L156.9 234.9L155.2 230.6L153 226.4L149.7 221.3L146.5 217L131.6 199.1L124.5 189.8L121.3 184.7L118.7 179.6L116.9 175.3L115.7 171.1L115 166.8L114.6 161.7L112.7 66.4L113.6 40L114.6 24.7L114.5 15.3L113.9 11.9L113.2 10.2L112.2 8.5L110.4 6.8L109.1 6L105.6 5.1Z","3215190002513-d":"188|680|M75.1 5.1L71.8 6L70.5 6.8L69.6 7.7L68.3 9.4L67.5 11.1L66.8 14.5L66.9 27.3L66.6 38.4L66.9 58L66.6 87.9L65.9 110.9L63.8 143.3L61.6 163L59 180.9L53.7 210.7L50.7 225.2L47 240.6L40.3 265.3L25.8 314L22.7 325.9L20.2 337L16.5 357.5L14.8 370.3L11.9 407L11.1 426.6L10.3 476.1L9.2 507.7L7.9 523L7.7 531.5L5.8 555.4L4.8 564.8L3.5 573.4L2.3 590.4L1.9 599.8L2.1 627.1L2.6 628L2.6 629.7L3.5 630.5L3.5 633.1L4.3 633.9L6 634.8L6 646.7L7.7 647.6L8.6 648.4L8.6 650.1L9.5 651L9.5 651.8L10.3 652.7L10.4 662.9L11.1 665.5L12.5 668.1L14.8 670.6L17.2 672.3L25.8 673.2L35.8 674.9Q93.9 679.6 151.9 674.9L161.9 673.2L170.5 672.3L172.9 670.6L175.2 668.1L176.6 665.5L177.3 662.9L177.4 652.7L178.3 651.8L178.3 651L179.1 650.1L179.1 648.4L180 647.6L181.7 646.7L181.7 634.8L183.4 633.9L184.2 633.1L184.2 630.5L185.1 629.7L185.1 628L185.6 627.1L185.8 599.8L185.4 590.4L184.2 573.4L182.9 564.8L181.9 555.4L180 531.5L179.8 523L178.5 507.7L177.4 476.1L176.6 426.6L175.8 407L172.9 370.3L171.2 357.5L167.5 337L165.1 325.9L161.9 314L147.4 265.3L140.7 240.6L137 225.2L134 210.7L128.7 180.9L126.1 163L123.9 143.3L121.8 110.9L121.1 87.9L120.8 58L121.1 38.4L120.8 27.3L120.9 14.5L120.2 11.1L119.4 9.4L118.1 7.7L117.2 6.8L115.9 6L112.6 5.1Z","3230711726020-d":"173|680|M66.7 5L63.4 5.9L62.1 6.7L60.4 8.4L58.6 11.7L57.7 15.9L56.9 40.2L57.1 65.4L56 104.8L56.6 182.8L55.5 184.5L52.5 187.8L38.5 201.2L29.6 210.5L24.7 216.3L19.9 223L15.9 230.6L12.8 239L11.1 246.5L10.2 255.7L10.6 285.1L9.7 325.3L10.3 362.2L9.7 403.3L9.9 454.5L9.3 551.7L10 569.3L10.1 586.9L10.4 595.3L10.1 610.4L10.8 621.3L10.8 627.2L11.3 628L11.3 629.7L12.1 630.5L12.1 633.9L13 634.7L13 640.6L13.8 641.4L13.8 645.6L14.6 646.5L14.6 648.1L15.5 649L15.5 649.8L16.3 650.7L16.3 651.5L18 653.2L18 654L19.7 655.7L19.8 664.1L20.8 667.4L21.7 669.1L23 670.8L25 672.5L26.3 673.3L28.2 674.1L33 675Q86.4 679.3 139.7 675L144.5 674.1L146.4 673.3L147.7 672.5L149.7 670.8L151 669.1L152 667.4L152.9 664.1L153 655.7L154.7 654L154.7 653.2L156.4 651.5L156.4 650.7L157.2 649.8L157.2 649L158.1 648.1L158.1 646.5L158.9 645.6L158.9 641.4L159.8 640.6L159.8 634.7L160.6 633.9L160.6 630.5L161.4 629.7L161.4 628L161.9 627.2L161.9 621.3L162.6 610.4L162.3 595.3L162.6 586.9L162.7 569.3L163.4 551.7L162.8 454.5L163.1 403.3L162.4 362.2L163 325.3L162.2 285.1L162.5 255.7L161.6 246.5L159.9 239L156.9 230.6L152.8 223L148.1 216.3L143.1 210.5L134.2 201.2L120.2 187.8L117.2 184.5L116.1 182.8L116.7 104.8L115.7 65.4L115.8 40.2L115 15.9L114.2 11.7L112.3 8.4L110.6 6.7L109.3 5.9L106 5Z","3234787103907-d":"236|680|M99 5.2L95.8 6.1L94.5 7L93.6 7.9L91.8 10.5L90.9 14L90.8 54.2L89.1 89.2L87.1 104.9L85.3 114.5L82.7 125.9L78.5 139.8L73.2 153.8L51.2 203.7L40.7 229.9L37.2 240.4L34 250.8L29.5 269.2L26.7 284.1L24.6 299.8L22 330.4L21.1 347.9L16.4 390.7L15.8 401.2L14.6 435.3L12.8 468.5L9.6 521.8L6.8 553.3L6.1 569L5.9 579.5L6.2 623.2L6.4 626.7L7.8 627.6L7.8 635.4L8.7 636.3L8.7 652.9L9.6 653.8L9.6 654.7L13.1 658.1L16 660.8L21.7 662.5L25.5 663.4L27.3 664.3L28.8 666.9L30.2 668.6L32 670.4L34.5 672.1L36.2 673L38.5 673.9L44.3 674.8Q118 680.7 191.7 674.8L197.5 673.9L199.8 673L201.5 672.1L204 670.4L205.8 668.6L207.2 666.9L208.7 664.3L210.5 663.4L214.3 662.5L220 660.8L222.9 658.1L226.4 654.7L226.4 653.8L227.3 652.9L227.3 636.3L228.2 635.4L228.2 627.6L229.6 626.7L229.8 623.2L230.1 579.5L229.9 569L229.1 553.3L226.4 521.8L223.1 468.5L221.4 435.3L220.2 401.2L219.5 390.7L214.9 347.9L214 330.4L211.4 299.8L209.3 284.1L206.5 269.2L202 250.8L198.8 240.4L195.3 229.9L184.8 203.7L162.8 153.8L157.5 139.8L153.3 125.9L150.7 114.5L148.9 104.9L146.9 89.2L145.2 54.2L145.1 14L144.2 10.5L142.4 7.9L141.5 7L140.2 6.1L136.9 5.2Z","3245390159090-d":"185|680|M71.4 5.1L68 5.9L66.7 6.7L65 8.4L63.2 11.8L62.2 16L61.7 32.9L61.5 52.2L62 75L61.6 134L60.9 158.4L59.9 172.7L60.2 188.7L59.8 189.6L48.7 198.9L40.7 206.4L29.9 218.2L23.8 225.8L19 233.4L15 241.8L12.7 248.6L11.5 255.3L11.1 279.8L11.6 316.8L11.1 358.1L10.8 472.7L11.4 517.4L11.4 584.8L10.7 624.4L10.7 626.9L11 627.8L11.1 635.3L11.7 642.1L11.9 648.8L12.7 649.7L12.7 653L13.5 653.9L13.5 656.4L14.4 657.2L14.4 659.8L15.2 660.6L15.2 662.3L16.2 663.1L16.5 664.8L17.6 665.7L18.4 667.4L22.6 669.9L23.4 670.7L26.9 672.4L28.3 673.3L30.3 674.1L35.3 674.9Q92.7 679.6 150.1 674.9L155.1 674.1L157.1 673.3L158.5 672.4L162 670.7L162.8 669.9L167 667.4L167.8 665.7L168.9 664.8L169.2 663.1L170.1 662.3L170.1 660.6L171 659.8L171 657.2L171.8 656.4L171.8 653.9L172.7 653L172.7 649.7L173.5 648.8L173.7 642.1L174.3 635.3L174.4 627.8L174.7 626.9L174.7 624.4L173.9 584.8L173.9 517.4L174.6 472.7L174.3 358.1L173.7 316.8L174.3 279.8L173.9 255.3L172.7 248.6L170.4 241.8L166.4 233.4L161.6 225.8L155.5 218.2L144.7 206.4L136.7 198.9L125.5 189.6L125.1 188.7L125.5 172.7L124.5 158.4L123.8 134L123.4 75L123.8 52.2L123.7 32.9L123.1 16L122.2 11.8L120.4 8.4L118.7 6.7L117.4 5.9L114 5.1Z","3245390244611-d":"185|680|M72.6 5L69.3 5.9L68 6.7L67 7.6L65.6 9.2L64.6 10.9L63.6 14.3L63.3 20.2L63.3 41.2L64.2 61.4L63.7 71.4L61.6 81.5L58.9 92.5L52 116L44.3 157.2L41 168.1L35.1 184.9L31.9 192.5L28.9 198.4L16.6 226.9L12.5 237.9L10.2 245.4L10.7 262.2L10.1 307.6L10.2 397.6L10.6 461.5L10.2 502.6L10.1 572.4L9.7 622L9.8 627L10.6 627.9L10.8 648.9L11.4 649.7L11.4 653.9L12.3 654.8L12.3 657.3L13.1 658.1L13.1 659.8L13.9 660.7L14 662.3L14.9 663.2L15 664L16.1 664.9L16.4 665.7L20.1 668.2L24.5 670.8L26.5 672.4L27.9 673.3L29.9 674.1L34.9 675Q92.5 679.6 150 675L155 674.1L157 673.3L158.4 672.4L160.5 670.8L164.8 668.2L168.6 665.7L168.8 664.9L169.9 664L170 663.2L171 662.3L171 660.7L171.8 659.8L171.8 658.1L172.7 657.3L172.7 654.8L173.5 653.9L173.5 649.7L174.2 648.9L174.3 627.9L175.1 627L175.2 622L174.8 572.4L174.8 502.6L174.3 461.5L174.8 397.6L174.8 307.6L174.2 262.2L174.7 245.4L172.4 237.9L168.3 226.9L156 198.4L153 192.5L149.8 184.9L143.9 168.1L140.6 157.2L132.9 116L126.1 92.5L123.3 81.5L121.2 71.4L120.8 61.4L121.6 41.2L121.6 20.2L121.3 14.3L120.3 10.9L119.3 9.2L117.9 7.6L117 6.7L115.6 5.9L112.3 5Z","3245390248329-d":"179|680|M69.7 5L66.3 5.9L65 6.7L64.1 7.5L62.7 9.2L61.8 10.9L60.8 14.3L60.7 38.6L61.6 62L61.2 79.7L60.9 86.4L59.5 98.1L57.5 111.5L44.6 177.8L40.1 192L37.5 198.7L33.6 207.1L27.1 218.8L17.1 239L12.2 250.7L11.1 254.1L10.6 256.6L10.6 267.5L9.7 295.1L10.1 378.2L10.9 463.7L9.9 519L9.7 571L9.8 624.7L9.8 627.2L10.1 628L10.3 649L10.9 649.8L10.9 657.4L11.8 658.2L11.8 659L14.3 661.6L14.3 662.4L15.2 663.2L15.3 664.1L17.4 665.7L17.7 666.6L19.7 667.4L22.4 669.1L25 671.6L27.5 673.3L29.4 674.1L34.4 675Q89.7 679.5 145.1 675L150 674.1L151.9 673.3L154.4 671.6L157.1 669.1L159.7 667.4L161.7 666.6L162.1 665.7L164.1 664.1L164.3 663.2L165.2 662.4L165.2 661.6L167.7 659L167.7 658.2L168.5 657.4L168.5 649.8L169.1 649L169.3 628L169.6 627.2L169.7 624.7L169.8 571L169.6 519L168.5 463.7L169.3 378.2L169.7 295.1L168.8 267.5L168.9 256.6L168.4 254.1L167.3 250.7L162.3 239L152.4 218.8L145.8 207.1L141.9 198.7L139.4 192L134.8 177.8L122 111.5L119.9 98.1L118.6 86.4L118.2 79.7L117.9 62L118.7 38.6L118.7 14.3L117.7 10.9L116.7 9.2L115.4 7.5L114.4 6.7L113.1 5.9L109.8 5Z","3245414538757-d":"190|680|M74.6 5L71.2 5.9L69.8 6.7L68.1 8.4L66.9 10.1L66.1 11.8L65.2 16L65.3 40.3L66.4 64.7L64.9 111L64.1 156.3L64.3 171.5L63.6 177.4L62.4 181.6L60.8 184.9L58.3 189.1L55.3 193.3L48.8 200.9L31.4 218.5L26.5 224.4L23.1 229.5L20.1 235.4L17.7 242.1L16.5 248L15.7 256.4L14.9 277.4L14.9 321.1L13.1 400.1L10.4 448L10.2 521.1L10.5 562.3L10.2 627L10.6 627.9L10.6 632.1L11.4 632.9L11.4 647.2L12.3 648.1L12.3 655.6L13.1 656.5L13.1 659L17.3 659.8L19 661.5L19 662.3L22 664.9L23.2 667.4L24.9 669.9L26.6 671.6L27.8 672.4L29.2 673.3L31.2 674.1L36.3 675Q95 679.7 153.7 675L158.7 674.1L160.7 673.3L162.2 672.4L163.3 671.6L165.1 669.9L166.8 667.4L167.9 664.9L170.9 662.3L171 661.5L172.6 659.8L176.8 659L176.8 656.5L177.7 655.6L177.7 648.1L178.5 647.2L178.5 632.9L179.4 632.1L179.4 627.9L179.8 627L179.5 562.3L179.8 521.1L179.6 448L176.9 400.1L175.1 321.1L175.1 277.4L174.3 256.4L173.5 248L172.3 242.1L169.9 235.4L166.8 229.5L163.5 224.4L158.6 218.5L141.2 200.9L134.6 193.3L131.6 189.1L129.1 184.9L127.6 181.6L126.3 177.4L125.6 171.5L125.8 156.3L125.1 111L123.6 64.7L124.7 40.3L124.8 16L123.9 11.8L123 10.1L121.9 8.4L120.1 6.7L118.8 5.9L115.4 5Z","3245414914704-d":"179|680|M70.2 5L66.8 5.9L65.4 6.7L63.7 8.4L62.6 10.1L61.8 11.7L61.2 15.1L60.8 37.7L61.5 62.9L60.2 112.4L59.7 161L59.8 170.2L60.7 182.8L59.6 184.5L56.8 187.8L40.1 204.6L31.1 214.6L25.7 221.4L21.4 228.1L19.2 232.3L17 237.3L13.9 247.3L11.9 258.2L10.9 270L10.5 282.6L10.2 335.4L10.9 474.6L10.1 571.8L10.1 624.7L10.6 644.8L10.9 645.6L10.9 654.8L11.8 655.7L11.8 657.4L12.6 658.2L12.6 659L13.4 659.9L13.4 660.7L14.3 661.6L14.3 662.4L16.1 664.1L16.3 664.9L17.4 665.7L17.7 666.6L19.7 667.4L22.4 669.1L25 671.6L27.5 673.3L29.4 674.1L34.4 675Q89.7 679.5 145.1 675L150 674.1L151.9 673.3L154.4 671.6L157.1 669.1L159.7 667.4L161.7 666.6L162.1 665.7L163.1 664.9L163.3 664.1L165.2 662.4L165.2 661.6L166 660.7L166 659.9L166.8 659L166.8 658.2L167.7 657.4L167.7 655.7L168.5 654.8L168.5 645.6L168.8 644.8L169.3 624.7L169.3 571.8L168.5 474.6L169.2 335.4L168.9 282.6L168.5 270L167.5 258.2L165.5 247.3L162.4 237.3L160.2 232.3L158.1 228.1L153.7 221.4L148.4 214.6L139.4 204.6L122.6 187.8L119.8 184.5L118.8 182.8L119.6 170.2L119.8 161L119.3 112.4L117.9 62.9L118.6 37.7L118.2 15.1L117.6 11.7L116.9 10.1L115.7 8.4L114 6.7L112.7 5.9L109.3 5Z","3245414984219-d":"181|680|M69.6 5.4L66 6.3L64.6 7.2L62.8 9L61.6 10.8L60.8 12.6L60.1 16.3L60.2 39.7L60.8 61.4L58.8 127.3L58.9 162.5L58.6 167.1L57.9 171.6L56.9 175.2L55.1 179.7L52.6 184.2L50.1 187.8L43.2 196L29 210.4L24 215.8L19 222.2L15.7 227.6L13.2 233.9L11.7 240.2L10.9 247.4L9.8 263.7L9.7 275.4L10.8 330.5L10.8 414.5L11.2 465.1L10.3 524.7L9.6 552.7L9.2 592.4L8.5 626.7L10.8 627.6L10.9 646.6L11.8 647.5L12.7 652L13.9 652.9L14.9 655.6L16.2 656.5L17.1 658.3L18.5 659.2L19 660.1L23.5 662.8L30.1 666.5L32.4 668.3L33.9 669.2L35.8 670.1L38.2 671L44.2 671.9Q90.3 681.5 136.4 671.9L142.4 671L144.9 670.1L146.7 669.2L148.2 668.3L150.5 666.5L157.1 662.8L161.6 660.1L162.1 659.2L163.5 658.3L164.4 656.5L165.7 655.6L166.7 652.9L167.9 652L168.8 647.5L169.7 646.6L169.8 627.6L172.1 626.7L171.4 592.4L171 552.7L170.3 524.7L169.4 465.1L169.8 414.5L169.8 330.5L170.9 275.4L170.8 263.7L169.7 247.4L168.9 240.2L167.4 233.9L164.9 227.6L161.6 222.2L156.6 215.8L151.6 210.4L137.4 196L130.5 187.8L128 184.2L125.5 179.7L123.7 175.2L122.8 171.6L122.1 167.1L121.7 162.5L121.8 127.3L119.8 61.4L120.5 39.7L120.5 16.3L119.8 12.6L119 10.8L117.8 9L116 7.2L114.6 6.3L111 5.4Z","3245415566780-d":"185|680|M72 5L68.6 5.9L67.3 6.7L66.3 7.6L64.9 9.2L64 10.9L63.3 12.6L62.8 15.1L62.8 37L63.7 57.2L63.7 63L61.2 139.5L60.8 162.2L60.2 169.8L58.9 176.5L57.6 180.7L55.7 184.9L52.7 190L49.7 194.2L43.3 201.7L25.1 221.1L20.5 226.9L17.9 231.1L15.1 237L13.4 242.9L12.6 248.8L11.8 261.4L11.1 284.9L11.3 345.5L11 377.4L11 476.6L10.6 529.5L11 570.7L11.1 620.3L11.5 632.9L11.8 634.6L11.8 640.5L12.7 641.3L12.7 643.9L13.5 644.7L13.5 646.4L14.4 647.2L14.4 648.9L15.2 649.7L15.2 653.1L16 653.9L16 654.8L16.9 655.6L16.9 656.5L20.9 660.7L21.3 664.9L22.3 667.4L23.3 669.1L25.7 671.6L28.3 673.3L30.2 674.1L35.2 675Q92.5 679.6 149.7 675L154.7 674.1L156.7 673.3L159.2 671.6L161.6 669.1L162.6 667.4L163.6 664.9L164 660.7L168 656.5L168 655.6L168.9 654.8L168.9 653.9L169.7 653.1L169.7 649.7L170.6 648.9L170.6 647.2L171.4 646.4L171.4 644.7L172.2 643.9L172.2 641.3L173.1 640.5L173.1 634.6L173.4 632.9L173.9 620.3L173.9 570.7L174.3 529.5L174 476.6L173.9 377.4L173.6 345.5L173.8 284.9L173.1 261.4L172.3 248.8L171.5 242.9L169.8 237L167 231.1L164.4 226.9L159.8 221.1L141.6 201.7L135.2 194.2L132.3 190L129.3 184.9L127.3 180.7L126 176.5L124.8 169.8L124.1 162.2L123.7 139.5L121.3 63L121.3 57.2L122.1 37L122.1 15.1L121.6 12.6L121 10.9L120 9.2L118.6 7.6L117.6 6.7L116.3 5.9L112.9 5Z","3248847750208-d":"217|680|M88.3 4.7L85.1 5.5L82.9 7L81.7 8.6L80.8 10.2L79.7 14.1L79.6 57.8L78.7 118.8L77.6 132.9L75.5 145.4L70.8 164.9L63.6 189.9L59.7 202.4L53.6 218.9L43 243.9L37.7 257.1L32 273.6L27.1 290L22.3 309.5L19.4 325.9L15.2 358L13.7 373.6L13.2 384.6L13.2 399.4L12.3 458.8L9.6 572.1L9.9 596.4L11 615.1L10.4 630.8L13.3 631.5L13.3 632.3L14.1 633.1L14.1 633.9L14.9 634.7L14.9 635.4L15.6 636.2L15.6 637L17.2 638.6L17.2 639.4L18 640.1L18 640.9L19.6 642.5L19.6 643.3L21.9 645.6L21.9 646.4L23.5 648L23.8 661.2L24.7 664.4L26.4 667.5L27.7 669.1L29.4 670.6L31.6 672.2L33.2 673L35.3 673.7L40.6 674.5Q108.6 680 176.7 674.5L182 673.7L184.1 673L185.6 672.2L187.9 670.6L189.6 669.1L190.9 667.5L192.6 664.4L193.5 661.2L193.8 648L195.4 646.4L195.4 645.6L197.7 643.3L197.7 642.5L199.3 640.9L199.3 640.1L200.1 639.4L200.1 638.6L201.6 637L201.6 636.2L202.4 635.4L202.4 634.7L203.2 633.9L203.2 633.1L204 632.3L204 631.5L206.9 630.8L206.3 615.1L207.4 596.4L207.7 572.1L205 458.8L204.1 399.4L204.1 384.6L203.6 373.6L202.1 358L197.9 325.9L194.9 309.5L190.2 290L185.3 273.6L179.6 257.1L174.3 243.9L163.7 218.9L157.6 202.4L153.6 189.9L146.5 164.9L141.7 145.4L139.7 132.9L138.6 118.8L137.6 57.8L137.6 14.1L136.5 10.2L135.6 8.6L134.3 7L132.2 5.5L128.9 4.7Z","3250390030959-d":"184|680|M70.7 5.1L67.3 6L66 6.8L64.3 8.5L62.4 11.9L61.4 16.2L60 53.7L60.1 132.1L59.4 154.2L59.8 169.6L59.4 170.4L57.9 172.1L44.4 186.6L35.3 197.7L27.6 207.9L21.9 217.3L17.7 226.7L14.4 236.9L12.6 246.3L11.8 258.2L11.1 302.5L11 340.9L9.9 382.6L9.8 403.9L9 444.8L9.4 486.6L9.4 530.9L10.3 553L10.6 572.6L10 627.2L10.3 639.9L10.7 640.8L10.8 646.8L11.7 647.6L11.9 648.5L12.8 649.3L13 650.2L14 651L14.8 653.6L15.9 654.4L16.6 656.1L17.8 657L18.2 657.8L19.5 658.7L20 659.5L22.7 661.3L23.3 662.1L26.2 663.8L27 664.7L29 665.5L30.9 667.2L33.3 668.9L36.6 670.6L39 671.5L44.9 672.3Q92 682.2 139.2 672.3L145.1 671.5L147.5 670.6L150.8 668.9L153.1 667.2L155 665.5L157.1 664.7L157.8 663.8L160.8 662.1L161.4 661.3L164.1 659.5L164.6 658.7L165.8 657.8L166.2 657L167.5 656.1L168.1 654.4L169.3 653.6L170 651L171 650.2L171.2 649.3L172.2 648.5L172.3 647.6L173.3 646.8L173.4 640.8L173.8 639.9L174 627.2L173.4 572.6L173.7 553L174.7 530.9L174.6 486.6L175.1 444.8L174.2 403.9L174.1 382.6L173 340.9L172.9 302.5L172.3 258.2L171.4 246.3L169.7 236.9L166.4 226.7L162.1 217.3L156.5 207.9L148.8 197.7L139.7 186.6L126.1 172.1L124.7 170.4L124.3 169.6L124.7 154.2L123.9 132.1L124 53.7L122.7 16.2L121.7 11.9L119.8 8.5L118.1 6.8L116.8 6L113.3 5.1Z","3250390423881-d":"199|680|M79 5.3L75.6 6.1L74.2 7L73.2 7.9L71.8 9.7L70.9 11.4L70.1 14.9L70.5 26.4L70.4 36L71.2 56.2L70 94.9L69.8 107.2L70.1 121.2L69.8 133.5L68.9 149.4L66.6 172.2L64.7 188L62.9 199.4L58.7 223.2L53.3 246L47 268L32.4 314.5L26.9 335.6L21.3 362L15.1 395.3L11.7 416.4L10.6 428.7L10.1 447.2L10.2 627.3L11.5 628.2L11.5 642.2L11.8 645.7L12.9 651L14.7 655.4L17.4 659.8L19.5 662.4L21.3 664.2L23.4 665.9L25.9 667.7L29.2 669.5L31.4 670.3L34.2 671.2L41.4 672.1Q99.3 682.7 157.2 672.1L164.3 671.2L167.2 670.3L169.4 669.5L172.7 667.7L175.2 665.9L177.3 664.2L179 662.4L181.2 659.8L183.8 655.4L185.6 651L186.8 645.7L187 642.2L187 628.2L188.3 627.3L188.4 447.2L188 428.7L186.9 416.4L183.5 395.3L177.3 362L171.7 335.6L166.1 314.5L151.6 268L145.2 246L139.9 223.2L135.6 199.4L133.9 188L132 172.2L129.6 149.4L128.8 133.5L128.5 121.2L128.7 107.2L128.5 94.9L127.3 56.2L128.2 36L128.1 26.4L128.5 14.9L127.6 11.4L126.7 9.7L125.3 7.9L124.4 7L123 6.1L119.5 5.3Z","3256220367523-d":"187|680|M72 5.1L68.5 6L67.1 6.8L65.3 8.5L64.1 10.2L63.3 11.9L62.3 16.1L62.5 28.1L62.4 39.1L63 61.2L61.3 105.4L60.5 156.4L60 169.2L60.5 185.3L57.9 187.8L46.2 198L39.3 204.8L32.6 212.5L29.2 216.8L26 221L22.8 226.1L18.9 233.8L16.8 238.8L15.3 243.9L13.4 253.3L11.9 267.8L10.7 305.1L10.7 345.1L9.8 427.6L10.1 490.4L11.5 584.8L10.9 625.6L10.9 627.3L11.5 628.1L11.5 652.8L12.4 653.6L12.4 655.4L13.2 656.2L13.2 657L14.1 657.9L14.1 658.8L14.9 659.6L14.9 660.4L15.8 661.3L15.8 662.1L17.7 663.9L19.6 664.7L21.8 666.4L23.3 668.9L24.7 670.6L26.8 672.4L28.3 673.2L30.3 674L35.3 674.9Q93.5 679.6 151.7 674.9L156.7 674L158.7 673.2L160.2 672.4L162.3 670.6L163.7 668.9L165.2 666.4L167.4 664.7L169.3 663.9L171.2 662.1L171.2 661.3L172.1 660.4L172.1 659.6L172.9 658.8L172.9 657.9L173.8 657L173.8 656.2L174.6 655.4L174.6 653.6L175.5 652.8L175.5 628.1L176.1 627.3L176.1 625.6L175.5 584.8L176.9 490.4L177.2 427.6L176.3 345.1L176.3 305.1L175.1 267.8L173.6 253.3L171.7 243.9L170.2 238.8L168.1 233.8L164.2 226.1L161 221L157.8 216.8L154.4 212.5L147.7 204.8L140.8 198L129.1 187.8L126.5 185.3L127 169.2L126.5 156.4L125.7 105.4L124 61.2L124.6 39.1L124.5 28.1L124.7 16.1L123.7 11.9L122.9 10.2L121.7 8.5L119.9 6.8L118.5 6L115 5.1Z","3256220653091-d":"189|680|M74.4 5L71.1 5.9L69.8 6.7L68 8.4L66.1 11.7L65.2 15.9L64.9 41.9L65.2 65.4L63.8 109L63.1 156.8L63.4 170.2L62.7 176.1L61.6 180.3L59.7 185.3L56.6 192L53.9 197L48.4 205.4L36.4 222.2L31.3 229.7L26.7 237.3L22.8 244.8L19 254.1L16.6 262.4L14.8 271.7L13.7 281.7L12.9 309.4L12.5 343.8L10.9 384.9L10.2 441L10.2 518.2L11 594.5L11 624.7L11 627.2L11.8 628L11.8 644.8L12.7 645.6L12.7 648.1L13.5 649L13.5 651.5L14.4 652.3L14.4 654.8L15.2 655.7L15.2 658.2L16.9 659L16.9 659.9L17.7 660.7L17.8 662.4L18.7 663.2L18.9 664.1L19.9 664.9L21 667.4L22.1 669.1L23.6 670.8L27.3 672.5L28.7 673.3L30.8 674.1L35.9 675Q94.7 679.7 153.6 675L158.7 674.1L160.8 673.3L162.2 672.5L165.9 670.8L167.4 669.1L168.5 667.4L169.6 664.9L170.6 664.1L170.8 663.2L171.7 662.4L171.8 660.7L172.6 659.9L172.6 659L174.3 658.2L174.3 655.7L175.1 654.8L175.1 652.3L176 651.5L176 649L176.8 648.1L176.8 645.6L177.7 644.8L177.7 628L178.5 627.2L178.5 624.7L178.5 594.5L179.3 518.2L179.3 441L178.6 384.9L177 343.8L176.6 309.4L175.7 281.7L174.7 271.7L172.9 262.4L170.5 254.1L166.7 244.8L162.8 237.3L158.2 229.7L153.1 222.2L141 205.4L135.6 197L132.9 192L129.8 185.3L127.9 180.3L126.8 176.1L126.1 170.2L126.4 156.8L125.7 109L124.2 65.4L124.6 41.9L124.3 15.9L123.4 11.7L121.5 8.4L119.7 6.7L118.4 5.9L115.1 5Z","3256220653381-d":"183|680|M72 5.1L68.6 5.9L67.3 6.8L65.6 8.5L63.8 11.9L63 15.3L62.7 39.1L63.1 62L61.6 106.1L61.4 126.5L60.4 138.4L58.2 156.2L55.4 173.2L50.8 197L31.4 286.9L23.1 324.3L21.1 335.3L17.6 359.1L12.4 410L11.5 421.9L10.6 444.8L10.1 483.9L9 539.1L9 627.4L9.4 628.2L9.4 643.5L10.2 644.3L10.2 652.8L11.1 653.7L11.1 654.5L11.9 655.4L11.9 656.2L12.8 657.1L12.8 657.9L14.5 658.8L16.2 660.5L16.2 661.3L17.9 663L18.1 663.9L22.2 667.3L23.9 669.8L25.6 671.5L28.1 673.2L30 674.1L35.1 674.9Q91.7 679.5 148.3 674.9L153.3 674.1L155.3 673.2L157.8 671.5L159.5 669.8L161.2 667.3L165.3 663.9L165.4 663L167.2 661.3L167.2 660.5L168.9 658.8L170.6 657.9L170.6 657.1L171.4 656.2L171.4 655.4L172.3 654.5L172.3 653.7L173.1 652.8L173.1 644.3L174 643.5L174 628.2L174.4 627.4L174.4 539.1L173.3 483.9L172.8 444.8L171.9 421.9L170.9 410L165.8 359.1L162.3 335.3L160.2 324.3L151.9 286.9L132.6 197L127.9 173.2L125.2 156.2L123 138.4L122 126.5L121.8 106.1L120.3 62L120.7 39.1L120.3 15.3L119.6 11.9L117.7 8.5L116 6.8L114.7 5.9L111.4 5.1Z","3256221981773-d":"196|680|M76.8 5L73.3 5.9L72 6.7L70.2 8.4L68.2 11.8L67.2 16L66.5 30.2L65.7 38.6L65 49.5L64.6 62.1L65.3 73.9L68.8 103.3L69.1 111.7L69 120.9L67.2 157.8L65.9 169.6L63.5 186.4L61.4 198.1L58.8 210.7L53.8 230.9L46.1 257.7L29.9 310.6L24.8 329.1L21 344.2L17.5 361L14.6 379.5L12.7 397.1L11.5 413.9L10.8 429.8L10.7 442.4L11.6 483.6L11.2 520.5L11.3 546.5L10.8 588.5L11.6 644.7L12.3 645.6L12.3 651.5L13.2 652.3L13.2 654L14 654.8L14 656.5L15.7 658.2L15.7 659L16.5 659.9L16.5 660.7L19.3 663.2L23.4 666.6L25.6 669.9L27.4 671.6L28.6 672.4L30.1 673.3L32.1 674.1L37.3 675Q98.2 679.9 159.2 675L164.3 674.1L166.4 673.3L167.8 672.4L169 671.6L170.8 669.9L173.1 666.6L177.2 663.2L179.9 660.7L179.9 659.9L180.8 659L180.8 658.2L182.4 656.5L182.4 654.8L183.3 654L183.3 652.3L184.1 651.5L184.1 645.6L184.8 644.7L185.7 588.5L185.1 546.5L185.2 520.5L184.8 483.6L185.8 442.4L185.6 429.8L185 413.9L183.7 397.1L181.9 379.5L178.9 361L175.4 344.2L171.7 329.1L166.5 310.6L150.3 257.7L142.6 230.9L137.7 210.7L135.1 198.1L133 186.4L130.5 169.6L129.2 157.8L127.5 120.9L127.3 111.7L127.6 103.3L131.1 73.9L131.8 62.1L131.5 49.5L130.8 38.6L129.9 30.2L129.3 16L128.3 11.8L126.3 8.4L124.5 6.7L123.1 5.9L119.6 5Z","3264380081326-d":"247|680|M93.7 4.7L89.7 5.5L88.1 6.3L86.9 7.1L85.2 8.7L83.9 10.3L82.5 12.7L81.7 15L81.1 17.4L80.9 20.6L80.9 92.6L62.7 130.6L53.5 152.8L31.3 220.9L27.8 232.7L25 243.8L21.9 257.3L18.2 276.3L14.4 298.4L12.4 317.4L11.3 334.9L10.8 349.1L10.9 388.7L12.3 471.8L14 611.9L14.5 630.1L14.9 630.9L15.7 631.7L15.7 649.9L16.4 650.7L16.5 657.8L17.4 661.8L18.1 663.4L19.3 664.2L19.8 665L21.1 665.8L22.3 667.3L23.8 668.1L24.7 668.9L28.1 670.5L34.5 671.3L37.5 672.9L39.8 673.7L45.5 674.5Q123.5 680.8 201.5 674.5L207.2 673.7L209.4 672.9L212.5 671.3L218.8 670.5L222.3 668.9L223.2 668.1L224.6 667.3L225.9 665.8L227.2 665L227.7 664.2L228.9 663.4L229.6 661.8L230.5 657.8L230.5 650.7L231.3 649.9L231.3 631.7L232.1 630.9L232.5 630.1L233 611.9L234.7 471.8L236.1 388.7L236.2 349.1L235.7 334.9L234.6 317.4L232.6 298.4L228.8 276.3L225 257.3L222 243.8L219.2 232.7L215.7 220.9L193.5 152.8L184.3 130.6L166.1 92.6L166.1 20.6L165.9 17.4L165.3 15L164.4 12.7L163.1 10.3L161.8 8.7L160.1 7.1L158.9 6.3L157.3 5.5L153.3 4.7Z","3270871036034-d":"183|680|M70.6 5.1L67.1 5.9L65.7 6.8L63.8 8.5L62.6 10.2L61.7 11.9L60.7 16.1L59.9 40.7L61.1 75.6L59.7 148.6L58.3 177.4L56.7 192.7L55 204.6L51 225.8L48.4 236.9L45.5 247.9L41.1 262.3L27 303.9L21 324.3L17.7 337L14.9 349.8L12.7 362.5L11.2 375.2L10.3 386.3L9.9 399L9.7 421.1L10.5 494.9L11.9 583.2L12.7 602.7L13.5 612.1L13.6 627.4L15.7 628.2L15.7 629.9L16.6 630.8L16.6 632.5L17.4 633.3L17.4 635L18.3 635.9L18.3 636.7L19.1 637.6L19.1 638.4L20 639.3L20 640.1L20.5 640.9L20.5 662.2L20.9 664.7L21.5 666.4L23.5 669.8L25.2 671.5L26.4 672.4L27.8 673.2L29.7 674.1L34.8 674.9Q91.7 679.5 148.6 674.9L153.6 674.1L155.6 673.2L157 672.4L158.1 671.5L159.8 669.8L161.9 666.4L162.5 664.7L162.8 662.2L162.8 640.9L163.4 640.1L163.4 639.3L164.2 638.4L164.2 637.6L165.1 636.7L165.1 635.9L165.9 635L165.9 633.3L166.8 632.5L166.8 630.8L167.6 629.9L167.6 628.2L169.8 627.4L169.8 612.1L170.6 602.7L171.4 583.2L172.8 494.9L173.6 421.1L173.5 399L173 386.3L172.2 375.2L170.7 362.5L168.5 349.8L165.6 337L162.4 324.3L156.4 303.9L142.3 262.3L137.9 247.9L135 236.9L132.4 225.8L128.3 204.6L126.6 192.7L125 177.4L123.6 148.6L122.3 75.6L123.5 40.7L122.7 16.1L121.6 11.9L120.8 10.2L119.5 8.5L117.7 6.8L116.3 5.9L112.8 5.1Z","3274550822260-d":"156|680|M57.9 5.2L54.5 6.1L53.2 6.9L52.2 7.8L50.9 9.5L50 11.2L49.1 14.7L48.7 42.4L48.9 71.8L47.6 129.8L46.9 141.9L45 163.5L42.2 186L39.2 205L19.6 313.2L16.1 334.8L14.2 349.5L11.9 370.3L10.5 387.6L8.8 418.7L8.4 433.4L8.5 451.6L9.5 492.3L11 583.1L11.5 606.5L12.7 626.4L12.9 635L13.6 635.9L13.6 640.2L14.5 641.1L14.5 643.7L15.4 644.5L15.4 646.3L16.2 647.1L16.2 648L17.1 648.9L17.1 649.7L18 650.6L18 651.5L18.4 652.3L18.5 664.4L19.3 667.9L20.9 670.5L22.7 672.2L23.9 673.1L25.7 673.9L30.3 674.8Q77.9 678.7 125.4 674.8L130 673.9L131.8 673.1L133.1 672.2L134.8 670.5L136.4 667.9L137.3 664.4L137.3 652.3L137.8 651.5L137.8 650.6L138.6 649.7L138.6 648.9L139.5 648L139.5 647.1L140.3 646.3L140.3 644.5L141.2 643.7L141.2 641.1L142.1 640.2L142.1 635.9L142.9 635L143 626.4L144.2 606.5L144.8 583.1L146.3 492.3L147.2 451.6L147.3 433.4L146.9 418.7L145.3 387.6L143.8 370.3L141.5 349.5L139.6 334.8L136.1 313.2L116.6 205L113.6 186L110.8 163.5L108.9 141.9L108.1 129.8L106.9 71.8L107 42.4L106.6 14.7L105.7 11.2L104.8 9.5L103.5 7.8L102.5 6.9L101.2 6.1L97.9 5.2Z","3285640110525-d":"200|680|M80.3 5L77.1 5.8L74.9 7.4L73.7 9.1L72.8 10.7L71.9 14.9L71.8 19.8L70.9 35.5L71.1 43.8L70.8 57L71.5 78.5L69.9 121.5L69.7 156.2L68.8 169.4L66.4 185.1L64.8 193.3L62.2 204.1L59.3 214.8L55.6 226.4L49.1 243.7L38.5 268.5L33.2 281.7L28.4 295L23.5 310.7L18.7 328.8L16.1 341.2L13.6 356.9L12.1 372.6L11 394.9L10.6 418.1L10.5 461.9L9 596.5L9.3 622.2L9.6 627.9L10.1 628.8L10.1 642L10.9 642.8L10.9 646.1L11.8 647L11.8 649.4L12.6 650.3L12.6 651.9L13.4 652.7L13.4 653.6L14.3 654.4L14.3 655.2L15.9 656.9L15.9 657.7L19.3 661L22.3 663.5L23.3 666L24.9 668.4L27.5 670.9L30.2 672.6L32.2 673.4L37.4 674.2Q100 679.3 162.5 674.2L167.7 673.4L169.8 672.6L172.5 670.9L175 668.4L176.6 666L177.6 663.5L180.7 661L184 657.7L184 656.9L185.7 655.2L185.7 654.4L186.5 653.6L186.5 652.7L187.3 651.9L187.3 650.3L188.2 649.4L188.2 647L189 646.1L189 642.8L189.8 642L189.8 628.8L190.3 627.9L190.6 622.2L191 596.5L189.4 461.9L189.3 418.1L188.9 394.9L187.9 372.6L186.3 356.9L183.9 341.2L181.2 328.8L176.4 310.7L171.5 295L166.8 281.7L161.4 268.5L150.9 243.7L144.4 226.4L140.7 214.8L137.7 204.1L135.2 193.3L133.5 185.1L131.2 169.4L130.2 156.2L130 121.5L128.5 78.5L129.1 57L128.8 43.8L129 35.5L128.1 19.8L128.1 14.9L127.1 10.7L126.3 9.1L125 7.4L122.9 5.8L119.7 5Z","3296311134009-d":"256|680|M97.9 4.7L94 5.5L92.5 6.3L90.4 7.9L89 9.4L87.5 11.8L85.6 16.5L85 21.2L85 47.1L83.8 64.4L81.3 81.7L80 93.4L73.3 117L69 131.1L60.2 157.8L45.5 201L37.3 226.9L31.6 246.6L26 269.3L21.9 289L18.9 307L16.8 325.1L15.2 347.1L13.9 384.8L12.1 420.1L11.9 447.6L10.8 490L9.9 629.7L10.9 630.5L10.9 656.4L11.6 660.4L13 663.5L15.3 666.7L17.8 669L21.4 671.4L23 672.1L25 672.9L27.6 673.7L34.3 674.5Q128 681.1 221.7 674.5L228.4 673.7L231 672.9L233 672.1L234.6 671.4L238.2 669L240.7 666.7L243 663.5L244.3 660.4L245.1 656.4L245.1 630.5L246.1 629.7L245.2 490L244.1 447.6L243.9 420.1L242 384.8L240.8 347.1L239.2 325.1L237.1 307L234.1 289L230 269.3L224.3 246.6L218.6 226.9L210.4 201L195.7 157.8L187 131.1L182.7 117L176 93.4L174.6 81.7L172.2 64.4L171 47.1L171 21.2L170.4 16.5L168.5 11.8L167 9.4L165.5 7.9L163.5 6.3L162 5.5L158.1 4.7Z","3305490003546-d":"199|680|M80.4 5.2L77.1 6.1L75.9 7L74.2 8.7L72.4 12.2L71.7 15.7L70.1 47.9L70.7 75.8L70.5 101.1L69.6 138.6L68.7 152.6L67.5 163.9L65.7 176.1L63.7 186.6L57 216.2L54.4 225.8L51.7 234.5L48.2 244.1L43.9 254.6L24.8 296.4L19.8 308.6L16.6 318.2L13.4 329.5L12.1 335.6L11.2 342.6L10.8 358.3L9 396.7L9 422.8L8 483.8L6.7 524.8L5.7 626.8L10.1 627.7L10.1 647.7L11 648.6L11.1 661.7L11.6 664.3L12.4 666.1L13.5 667.8L15 669.5L17.1 671.3L18.5 672.2L20.2 673L22.6 673.9L28.7 674.8Q99.4 679.7 170.1 674.8L176.2 673.9L178.6 673L180.3 672.2L181.7 671.3L183.8 669.5L185.3 667.8L186.4 666.1L187.1 664.3L187.7 661.7L187.8 648.6L188.6 647.7L188.6 627.7L193 626.8L192.1 524.8L190.8 483.8L189.8 422.8L189.8 396.7L187.9 358.3L187.6 342.6L186.7 335.6L185.4 329.5L182.2 318.2L178.9 308.6L174 296.4L154.9 254.6L150.6 244.1L147.1 234.5L144.3 225.8L141.7 216.2L135.1 186.6L133.1 176.1L131.2 163.9L130.1 152.6L129.2 138.6L128.3 101.1L128.1 75.8L128.6 47.9L127 15.7L126.4 12.2L124.6 8.7L122.9 7L121.6 6.1L118.3 5.2Z","3326801192049-d":"184|680|M73.2 5.1L70 6L68.7 6.8L67 8.5L65.9 10.2L65.2 11.9L64.5 15.3L64 40.1L64.7 67.3L62.5 138.9L63.4 158.5L60.6 161.1L46.9 172.1L41.2 177.2L31 187.5L27.5 191.7L24.4 196L22 200.3L19.9 204.5L16.5 213.9L14.1 225L12.8 237.7L10.8 305.1L11 388.6L10.7 421L10.6 591.4L10.7 627.2L11.5 628L11.6 662.1L12 664.7L13 667.2L13.6 668.1L15 668.9L16.6 670.6L25.3 671.5L27.9 673.2L29.9 674L34.9 674.9Q92 679.5 149.2 674.9L154.2 674L156.2 673.2L158.7 671.5L167.4 670.6L169 668.9L170.5 668.1L171 667.2L172.1 664.7L172.5 662.1L172.5 628L173.4 627.2L173.5 591.4L173.4 421L173 388.6L173.2 305.1L171.3 237.7L170 225L167.6 213.9L164.1 204.5L162.1 200.3L159.6 196L156.6 191.7L153 187.5L142.9 177.2L137.1 172.1L123.4 161.1L120.7 158.5L121.6 138.9L119.4 67.3L120 40.1L119.5 15.3L118.9 11.9L118.2 10.2L117.1 8.5L115.4 6.8L114.1 6L110.8 5.1Z","3354720000015-d":"201|680|M78.9 4.9L75.5 5.8L74.1 6.6L73.2 7.4L71.8 9.1L70.9 10.7L69.8 14.8L69.9 61.7L68.6 101.3L67.6 149L65.7 177L62.9 197.6L60.8 208.3L58.1 219.8L52.8 238.7L47.3 254.4L37.5 279.1L31.6 295.5L26.9 310.4L20.8 332.6L16.8 351.5L14.9 363.9L12.4 386.9L11.1 408.3L10.3 456.1L10.8 494.8L10.5 526.9L11.7 585.3L11.8 620.7L12.3 629.8L12.3 639.7L13 640.5L13 642.1L13.8 643L13.9 643.8L15.6 645.4L15.7 646.2L16.7 647.1L16.8 647.9L19.8 650.4L20.1 651.2L24.4 654.5L28 661.1L30 663.5L32.4 666L35.5 668.5L38.4 670.1L40.2 670.9L42.7 671.8L48.8 672.6Q100.4 683.4 152.1 672.6L158.2 671.8L160.7 670.9L162.5 670.1L165.4 668.5L168.5 666L170.9 663.5L172.8 661.1L176.5 654.5L180.8 651.2L181 650.4L184 647.9L184.2 647.1L185.1 646.2L185.2 645.4L187 643.8L187.1 643L187.9 642.1L187.9 640.5L188.5 639.7L188.6 629.8L189.1 620.7L189.2 585.3L190.3 526.9L190.1 494.8L190.6 456.1L189.8 408.3L188.5 386.9L186 363.9L184.1 351.5L180 332.6L174 310.4L169.3 295.5L163.3 279.1L153.6 254.4L148.1 238.7L142.8 219.8L140.1 208.3L138 197.6L135.2 177L133.3 149L132.3 101.3L131 61.7L131.1 14.8L130 10.7L129 9.1L127.7 7.4L126.7 6.6L125.4 5.8L122 4.9Z","3392320680725-d":"284|680|M115.3 5.8L111.2 6.7L109.7 7.7L107.6 9.6L106.1 11.5L105 13.4L103.5 18.2L100.5 61.5L100.9 72L100.3 81.6L99.4 82.6L90.5 89.3L82.2 96L62.8 113.3L59.2 117.2L53.6 123.9L47.2 132.5L42.4 140.2L39.2 146L36.1 152.7L34 158.5L31.9 165.2L30.3 171.9L28.7 180.6L27.8 188.2L25.6 234.4L21.4 288.1L19.9 339L18.6 367.9L15.1 427.4L14.6 461L13.8 478.3L8 578.2L5.4 626.2L5.9 627.2L6.2 632L7 636.8L8.4 641.6L10 645.4L12.1 649.3L14.7 653.1L18 656.9L21 659.8L24.7 662.7L27.6 664.6L31.2 666.6L35.8 668.5L39.4 669.4L44 670.4L56 671.4Q142.1 686.8 228.3 671.4L240.3 670.4L244.9 669.4L248.5 668.5L253.1 666.6L256.6 664.6L259.6 662.7L263.3 659.8L266.3 656.9L269.6 653.1L272.2 649.3L274.3 645.4L275.9 641.6L277.3 636.8L278.1 632L278.4 627.2L278.8 626.2L276.3 578.2L270.4 478.3L269.7 461L269.2 427.4L265.7 367.9L264.4 339L262.9 288.1L258.7 234.4L256.5 188.2L255.6 180.6L254 171.9L252.4 165.2L250.3 158.5L248.2 152.7L245.1 146L241.9 140.2L237.1 132.5L230.7 123.9L225.1 117.2L221.5 113.3L202.1 96L193.8 89.3L184.9 82.6L184 81.6L183.4 72L183.8 61.5L180.8 18.2L179.3 13.4L178.2 11.5L176.7 9.6L174.6 7.7L173 6.7L169 5.8Z","3450301123408-d":"178|680|M68.3 5.1L64.9 5.9L63.6 6.8L61.9 8.5L59.9 11.9L58.9 16.1L58.5 25.4L58.8 34.8L58.5 45.8L59.3 71.2L57.2 159.4L57.8 176.4L57.6 177.2L56.5 178.9L53.1 183.1L38.3 198.4L26.6 211.1L22.6 216.2L19.2 221.3L17.3 224.7L14.9 229.8L12.2 237.4L10.4 245.9L9.5 256.1L9.3 302.7L10.2 368.8L10 414.6L10.6 456.2L11.2 543.5L11.1 574.9L12.1 620.6L12.4 627.4L12.7 628.3L12.7 641L13.6 641.8L13.6 643.5L14.4 644.4L14.4 646.9L15.3 647.8L15.3 650.3L16.1 651.2L16.1 652L17 652.9L17 653.7L17.8 654.6L17.8 655.4L18.6 656.3L18.6 657.1L20.3 658.8L20.8 664.7L21.7 667.3L22.6 669L24.9 671.5L27.4 673.2L29.3 674.1L34.2 674.9Q89 679.4 143.8 674.9L148.7 674.1L150.7 673.2L153.1 671.5L155.4 669L156.4 667.3L157.3 664.7L157.7 658.8L159.4 657.1L159.4 656.3L160.3 655.4L160.3 654.6L161.1 653.7L161.1 652.9L161.9 652L161.9 651.2L162.8 650.3L162.8 647.8L163.6 646.9L163.6 644.4L164.5 643.5L164.5 641.8L165.3 641L165.3 628.3L165.6 627.4L166 620.6L167 574.9L166.9 543.5L167.5 456.2L168 414.6L167.8 368.8L168.7 302.7L168.6 256.1L167.6 245.9L165.8 237.4L163.1 229.8L160.8 224.7L158.9 221.3L155.5 216.2L151.5 211.1L139.8 198.4L125 183.1L121.5 178.9L120.5 177.2L120.3 176.4L120.9 159.4L118.7 71.2L119.5 45.8L119.3 34.8L119.5 25.4L119.1 16.1L118.1 11.9L116.2 8.5L114.4 6.8L113.1 5.9L109.7 5.1Z","3463310025243-d":"202|680|M81.4 5.2L78.1 6L76.8 6.9L75.9 7.8L74.6 9.5L73.4 12.1L72.5 15.5L71.2 44L72.1 71.5L72.2 90.5L71.9 105.1L71.1 125.8L70.2 140.5L69 155.1L67.8 163.8L65.6 176.7L63 189.6L60 202.5L56.6 215.5L52 231L46.5 247.4L29 295.6L24.5 309.4L21.2 320.6L18.4 331.8L16.1 343.9L14.1 358.5L13.2 370.6L12.7 388.7L12.5 433.5L11.2 488.7L10 511.9L7.7 542.1L7.2 558.5L7 627.4L7.5 628.3L7.7 644.7L8.7 649.8L10.3 654.1L12.8 658.5L16.3 662.8L18.7 663.6L23.5 664.5L26.7 665.3L28.5 666.2L31.1 667.1L35.2 668.8L36.8 669.7L39.4 670.5L42.6 671.4L48.9 672.2Q100.8 683 152.8 672.2L159.1 671.4L162.3 670.5L164.9 669.7L166.5 668.8L170.6 667.1L173.2 666.2L174.9 665.3L178.2 664.5L182.9 663.6L185.4 662.8L188.9 658.5L191.4 654.1L193 649.8L194 644.7L194.2 628.3L194.6 627.4L194.5 558.5L194 542.1L191.6 511.9L190.5 488.7L189.2 433.5L189 388.7L188.5 370.6L187.5 358.5L185.6 343.9L183.2 331.8L180.4 320.6L177.2 309.4L172.6 295.6L155.2 247.4L149.7 231L145.1 215.5L141.7 202.5L138.7 189.6L136.1 176.7L133.9 163.8L132.7 155.1L131.4 140.5L130.6 125.8L129.8 105.1L129.5 90.5L129.5 71.5L130.4 44L129.1 15.5L128.3 12.1L127 9.5L125.8 7.8L124.9 6.9L123.6 6L120.3 5.2Z","3481661065756-d":"182|680|M71.1 5.9L67.6 6.8L66.2 7.8L65.2 8.8L63.4 11.7L62.4 15.7L61.8 35.2L61.6 74.4L60.9 103.7L61.1 119.4L59.6 135L57.8 148.7L56.1 158.5L54.1 167.3L51.4 177.1L46 193.7L43.5 202.5L40.2 216.2L36.7 232.9L30.7 255.4L27.5 270L23.7 293.5L18.2 323.9L16.7 333.6L11.1 395.3L11.2 436.4L9.1 505.8L9.9 525.4L11.1 546L11.7 564.5L12 594.9L12 631.1L12.6 646.7L13.3 647.7L13.8 650.6L15.1 651.6L16.1 654.6L17.4 655.5L17.9 656.5L25.5 661.4L27.9 662.4L30.6 665.3L33.1 667.3L34.6 668.3L36.5 669.2L39 670.2L45.2 671.2Q91 680.7 136.7 671.2L143 670.2L145.5 669.2L147.4 668.3L148.9 667.3L151.4 665.3L154.1 662.4L156.5 661.4L164.1 656.5L164.5 655.5L165.9 654.6L166.9 651.6L168.1 650.6L168.7 647.7L169.4 646.7L169.9 631.1L169.9 594.9L170.3 564.5L170.8 546L172.1 525.4L172.9 505.8L170.8 436.4L170.9 395.3L165.3 333.6L163.8 323.9L158.3 293.5L154.5 270L151.3 255.4L145.3 232.9L141.8 216.2L138.5 202.5L136 193.7L130.6 177.1L127.9 167.3L125.9 158.5L124.2 148.7L122.3 135L120.9 119.4L121.1 103.7L120.4 74.4L120.2 35.2L119.6 15.7L118.6 11.7L116.8 8.8L115.8 7.8L114.4 6.8L110.9 5.9Z","3502680000020-d":"194|680|M69.6 5.2L65.5 6.1L63.9 7L61.8 8.7L60.4 10.5L59.4 12.2L58.4 14.8L57.8 17.5L57.6 38.4L57.7 89.9L57.2 103L57.6 119.6L44.6 130.9L38.3 137L25.3 151L18.9 158.9L16.5 162.4L13.2 167.6L8.4 177.2L5.1 185.9L4.2 189.4L3.7 192.9L4 218.2L7.5 287.2L8.2 309.9L10.3 404.2L11.3 472.2L15.7 599.7L17 618L17.2 626.8L18.4 627.6L18.4 631.1L19.3 632L19.3 633.7L20.2 634.6L20.2 636.4L21 637.2L21 639L21.9 639.8L22 646L23.2 652.1L24.8 656.4L27.3 660.8L29.3 663.4L31.8 666L34 667.8L36.9 669.5L38.7 670.4L41.2 671.3L47.4 672.1Q96.9 682.5 146.4 672.1L152.6 671.3L155.1 670.4L156.9 669.5L159.8 667.8L162 666L164.5 663.4L166.5 660.8L169 656.4L170.6 652.1L171.8 646L171.9 639.8L172.8 639L172.8 637.2L173.6 636.4L173.6 634.6L174.5 633.7L174.5 632L175.4 631.1L175.4 627.6L176.6 626.8L176.7 618L178.1 599.7L182.4 472.2L183.5 404.2L185.6 309.9L186.3 287.2L189.7 218.2L190.1 192.9L189.6 189.4L188.7 185.9L185.4 177.2L180.5 167.6L177.3 162.4L174.9 158.9L168.5 151L155.5 137L149.2 130.9L136.2 119.6L136.6 103L136.1 89.9L136.2 38.4L136 17.5L135.4 14.8L134.4 12.2L133.4 10.5L132 8.7L129.9 7L128.3 6.1L124.2 5.2Z","3540803257524-d":"176|680|M68.1 5.1L64.7 6L63.4 6.8L62.5 7.7L61.2 9.4L60.3 11.1L59.7 12.8L59.3 15.4L59.1 24.8L59.4 34.2L59.2 43.6L59.5 69.3L58.4 101.8L57.9 142L57.4 159.1L57.5 165.9L58.3 175.3L56.6 179.6L53 185.6L43.7 198.4L28.2 218.1L23.7 225L19.9 231.8L16.3 240.4L13.4 249.8L11.7 259.2L10.6 271.1L9.8 311.3L9.8 363.5L9.5 396.9L10.2 469.6L10.2 523.5L9.4 569.7L9.4 605.6L9.7 620.1L10.3 631.2L10.7 632.1L10.7 638.9L11.5 639.8L11.5 642.4L12.4 643.2L12.4 644.9L14.1 646.6L14.1 647.5L14.9 648.4L14.9 649.2L15.8 650.1L15.8 650.9L17.5 652.6L17.5 653.5L20.1 656.1L20.2 663.7L20.8 666.3L22.1 668.9L24.4 671.4L26.9 673.2L28.8 674L33.7 674.9Q88.1 679.3 142.5 674.9L147.4 674L149.3 673.2L151.8 671.4L154.1 668.9L155.4 666.3L156 663.7L156.1 656.1L158.7 653.5L158.7 652.6L160.4 650.9L160.4 650.1L161.3 649.2L161.3 648.4L162.1 647.5L162.1 646.6L163.8 644.9L163.8 643.2L164.7 642.4L164.7 639.8L165.5 638.9L165.5 632.1L165.9 631.2L166.5 620.1L166.8 605.6L166.8 569.7L166 523.5L166 469.6L166.7 396.9L166.4 363.5L166.4 311.3L165.6 271.1L164.5 259.2L162.8 249.8L159.9 240.4L156.3 231.8L152.5 225L148 218.1L132.5 198.4L123.2 185.6L119.6 179.6L117.9 175.3L118.7 165.9L118.8 159.1L118.3 142L117.8 101.8L116.7 69.3L117 43.6L116.8 34.2L117.1 24.8L116.9 15.4L116.5 12.8L115.9 11.1L115 9.4L113.7 7.7L112.8 6.8L111.5 6L108.1 5.1Z","3541740001263-d":"169|680|M63.7 5.4L60.2 6.3L58.8 7.2L57 9L55.8 10.8L55.1 12.6L54.3 16.1L53.6 42.2L54.3 70L54.1 93.3L52.5 189.3L51.4 217.1L50.6 227.9L49.6 236.8L47.7 248.5L44.4 264.6L12.8 401.9L10.1 417.2L8.9 429.7L10.6 527.5L12.3 602L12.7 610.9L13.4 619L13.5 627.1L14.2 628L14.2 630.7L15.1 631.6L15.1 634.2L16 635.1L16 636.9L16.9 637.8L16.9 638.7L17.8 639.6L17.8 641.4L18.7 642.3L18.7 644.1L19.6 645L19.9 650.4L20.8 654.9L22.2 658.5L23.6 661.2L25.5 663.9L27.1 665.6L29.1 667.4L31.8 669.2L33.5 670.1L35.8 671L41.6 671.9Q84.3 680.8 127 671.9L132.8 671L135.2 670.1L136.9 669.2L139.5 667.4L141.5 665.6L143.1 663.9L145 661.2L146.4 658.5L147.8 654.9L148.8 650.4L149.1 645L150 644.1L150 642.3L150.9 641.4L150.9 639.6L151.8 638.7L151.8 637.8L152.7 636.9L152.7 635.1L153.6 634.2L153.6 631.6L154.4 630.7L154.4 628L155.2 627.1L155.3 619L156 610.9L156.4 602L158 527.5L159.7 429.7L158.5 417.2L155.9 401.9L124.2 264.6L120.9 248.5L119.1 236.8L118.1 227.9L117.2 217.1L116.1 189.3L114.5 93.3L114.3 70L115.1 42.2L114.4 16.1L113.6 12.6L112.8 10.8L111.6 9L109.8 7.2L108.5 6.3L105 5.4Z","3570550000432-d":"178|680|M68 5.6L64.3 6.5L62.9 7.4L61.9 8.4L61.2 9.3L60.2 11.1L59.6 13L59.2 15.8L58.8 30.7L57.5 59.5L57.9 72.5L59.4 98.5L59.6 112.4L59.4 128.2L57.8 155.1L56.5 189.5L55.3 205.3L52.9 225.7L49.4 249L45.4 269.4L36.1 309.3L24.9 354.9L19.4 379.9L15.8 402.2L14.2 413.4L12.4 431L11.6 445L9.7 536.9L10.6 598.3L11.5 627L12.4 628L12.4 632.6L13.3 633.6L13.3 639.1L14.3 640.1L14.3 642.8L15.2 643.8L15.2 645.6L16.2 646.6L16.4 648.4L17.4 649.3L17.8 651.2L18.9 652.1L19.2 653.1L22.8 655.8L24.8 659.6L26.6 662.3L29 665.1L31.1 667L33.9 668.9L35.7 669.8L38.1 670.7L44.2 671.6Q89.2 681 134.2 671.6L140.3 670.7L142.7 669.8L144.5 668.9L147.2 667L149.3 665.1L151.8 662.3L153.6 659.6L155.5 655.8L159.2 653.1L159.5 652.1L160.6 651.2L160.9 649.3L162 648.4L162.2 646.6L163.2 645.6L163.2 643.8L164.1 642.8L164.1 640.1L165 639.1L165 633.6L165.9 632.6L165.9 628L166.9 627L167.7 598.3L168.7 536.9L166.8 445L166 431L164.1 413.4L162.6 402.2L159 379.9L153.5 354.9L142.3 309.3L133 269.4L128.9 249L125.4 225.7L123 205.3L121.8 189.5L120.5 155.1L118.9 128.2L118.7 112.4L119 98.5L120.5 72.5L120.8 59.5L119.5 30.7L119.2 15.8L118.7 13L118.1 11.1L117.2 9.3L116.4 8.4L115.5 7.4L114.1 6.5L110.4 5.6Z","3570590109355-d":"186|680|M70.3 5.2L66.5 6.1L65.1 6.9L63.1 8.7L61.9 10.4L61 12.2L60.4 13.9L60 16.5L59.9 35.6L61.1 64.3L60.2 139.8L59.3 157.2L57.9 173.7L55.4 195.4L52.9 211L49.6 227.5L46.4 240.6L41.8 257.1L37.5 270.1L32.7 283.1L27.3 296.1L18.7 315.2L10.9 330.9L10.1 333.5L10.1 359.5L10.9 371.7L10.9 418.6L9.7 434.2L9 459.4L12.2 497.6L13.8 520.2L13.2 532.4L10.9 561L10.9 627L20.4 627.9L20.4 631.4L20.9 632.2L20.9 645.3L21.4 649.6L22.2 653.1L23.5 656.6L25.3 660L27 662.6L29.3 665.2L31.2 667L33.6 668.7L35.1 669.6L36.9 670.4L39.4 671.3L45.4 672.2Q92.9 682.1 140.5 672.2L146.5 671.3L148.9 670.4L150.7 669.6L152.2 668.7L154.6 667L156.5 665.2L158.8 662.6L160.6 660L162.4 656.6L163.6 653.1L164.4 649.6L164.9 645.3L165 632.2L165.4 631.4L165.4 627.9L175 627L175 561L172.6 532.4L172 520.2L173.6 497.6L176.8 459.4L176.1 434.2L175 418.6L175 371.7L175.7 359.5L175.8 333.5L175 330.9L167.1 315.2L158.5 296.1L153.1 283.1L148.3 270.1L144.1 257.1L139.5 240.6L136.2 227.5L133 211L130.5 195.4L127.9 173.7L126.5 157.2L125.7 139.8L124.7 64.3L126 35.6L125.8 16.5L125.4 13.9L124.8 12.2L124 10.4L122.7 8.7L120.8 6.9L119.3 6.1L115.6 5.2Z","3660989255869-d":"201|680|M72.7 4.9L68.8 5.7L67.2 6.5L65.2 8.1L63.8 9.7L62.3 12.2L61.4 14.6L60.9 17L60.7 32.5L61.1 116L60.7 117.7L59.5 120.1L57.8 122.5L53 128.2L46.5 134.7L31.6 148.5L23.8 156.6L17.7 163.9L12.7 171.2L10.3 175.3L7.9 180.1L5.5 186.6L3.7 192.3L1.1 203.7L-0.3 215.8L-0.4 227.2L0.1 249.9L4 338.4L8.6 417.9L11.2 471.5L14.1 511.2L15.9 551L19.1 607.8L20.5 628.1L21.3 628.9L21.3 632.9L22.1 633.7L22.1 639.4L22.4 640.2L22.4 651.6L23 660.5L23.5 663L24.5 665.4L25.9 667.8L28.1 670.3L30.3 671.9L31.7 672.7L33.8 673.5L38.9 674.3Q100.6 679.4 162.4 674.3L167.5 673.5L169.5 672.7L171 671.9L173.1 670.3L175.3 667.8L176.8 665.4L177.7 663L178.2 660.5L178.8 651.6L178.8 640.2L179.1 639.4L179.1 633.7L179.9 632.9L179.9 628.9L180.7 628.1L182.2 607.8L185.4 551L187.2 511.2L190 471.5L192.6 417.9L197.2 338.4L201.1 249.9L201.7 227.2L201.5 215.8L200.2 203.7L197.5 192.3L195.8 186.6L193.3 180.1L190.9 175.3L188.6 171.2L183.5 163.9L177.5 156.6L169.6 148.5L154.8 134.7L148.2 128.2L143.4 122.5L141.8 120.1L140.6 117.7L140.2 116L140.5 32.5L140.3 17L139.8 14.6L138.9 12.2L137.5 9.7L136.1 8.1L134 6.5L132.5 5.7L128.5 4.9Z","3662312016949-d":"182|680|M68.8 5.2L65.2 6.1L63.8 6.9L61.9 8.7L60.7 10.4L59.8 12.1L58.9 14.7L58.3 20.8L57.7 33.8L57.7 41.6L59.4 77.2L57.8 140.5L57.7 188.2L57.1 205.6L57.1 220.3L55.3 222.9L52.9 225.5L38.3 239.4L25.9 252.4L20.8 258.5L15.4 266.3L13 270.6L10.9 274.9L8.9 280.2L7.5 284.5L5.5 294L4.5 306.2L4.7 319.2L6.1 347.8L7.4 382.5L8.2 411.1L8.4 431.1L9.2 451.9L10.2 465.8L16 627.1L20.6 628L20.6 645.3L20.9 648.8L22.4 654.8L23.8 658.3L25.3 660.9L27.2 663.5L29.6 666.1L31.7 667.9L34.4 669.6L36.2 670.5L38.6 671.3L44.6 672.2Q91.1 681.9 137.6 672.2L143.5 671.3L145.9 670.5L147.7 669.6L150.4 667.9L152.5 666.1L155 663.5L156.8 660.9L158.3 658.3L159.8 654.8L161.2 648.8L161.5 645.3L161.5 628L166.1 627.1L171.9 465.8L172.9 451.9L173.8 431.1L174 411.1L174.8 382.5L176.1 347.8L177.5 319.2L177.7 306.2L176.6 294L174.6 284.5L173.3 280.2L171.2 274.9L169.2 270.6L166.7 266.3L161.3 258.5L156.3 252.4L143.8 239.4L129.2 225.5L126.9 222.9L125 220.3L125 205.6L124.5 188.2L124.3 140.5L122.7 77.2L124.5 41.6L124.4 33.8L123.8 20.8L123.2 14.7L122.4 12.1L121.5 10.4L120.2 8.7L118.4 6.9L117 6.1L113.4 5.2Z","3760011901068-d":"201|680|M80.8 5.1L77.5 6L75.2 7.6L73.9 9.3L72.9 11L72.3 12.8L71.8 15.3L71.5 23.8L71.6 29.8L71.1 39.9L71.4 65.5L70.9 90.1L71.2 101.1L70.7 116.5L69.7 131.8L67.8 148.8L66.3 159.8L63.7 175.1L61.3 187L58.2 199.8L52.1 221L43.5 245.7L27.7 287.3L22.4 304.3L18.8 319.6L15.4 338.3L13.9 349.3L13 360.4L12.7 368.9L12.9 398.6L12.5 443.7L10.1 485.3L9.9 497.3L10 620.5L10.3 627.3L11.6 628.1L11.7 644.3L12.7 645.1L13.1 647.7L14.1 648.5L14.5 650.3L15.6 651.1L15.9 651.9L17 652.8L17.3 653.6L18.5 654.5L18.9 655.4L20.1 656.2L22.2 657L22.6 657.9L26.9 659.6L28 660.4L30.6 663.9L34.3 667.3L36.8 668.9L40.2 670.6L42.7 671.5L48.9 672.4Q100.3 683.1 151.7 672.4L157.9 671.5L160.4 670.6L163.8 668.9L166.3 667.3L170 663.9L172.6 660.4L173.7 659.6L178 657.9L178.4 657L180.5 656.2L181.7 655.4L182.1 654.5L183.3 653.6L183.6 652.8L184.7 651.9L185 651.1L186.1 650.3L186.5 648.5L187.5 647.7L187.9 645.1L188.9 644.3L189 628.1L190.3 627.3L190.6 620.5L190.7 497.3L190.5 485.3L188.1 443.7L187.7 398.6L187.9 368.9L187.6 360.4L186.7 349.3L185.2 338.3L181.8 319.6L178.2 304.3L172.9 287.3L157.1 245.7L148.5 221L142.4 199.8L139.3 187L136.9 175.1L134.3 159.8L132.8 148.8L130.9 131.8L129.9 116.5L129.4 101.1L129.7 90.1L129.2 65.5L129.5 39.9L129 29.8L129.1 23.8L128.8 15.3L128.3 12.8L127.7 11L126.7 9.3L125.4 7.6L123.1 6L119.8 5.1Z","3760145709202-d":"215|680|M87 5.2L83.5 6L82.1 6.9L80.3 8.6L79.1 10.3L78.2 12.1L77.3 16.4L76.6 38.8L77.8 66.4L77.4 88.8L76.5 112L76.4 126.7L76 136.2L75.1 146.5L73.2 159.4L70.7 172.4L68.1 183.6L65.3 193.9L62.2 204.3L55.8 222.4L43.3 253.4L37.5 268.9L32.5 284.4L28.2 299.9L24.5 317.2L21.3 337L18.3 367.1L15.9 387L13.7 408.5L12.7 429.2L12.3 447.3L12.4 660.2L12.9 662.8L13.5 664.5L15.6 667.9L22.1 668.8L26.2 669.7L27.1 670.5L29 671.4L31.5 672.2L33 673.1L35.2 674L40.7 674.8Q107.7 680.3 174.7 674.8L180.3 674L182.4 673.1L184 672.2L186.5 671.4L188.4 670.5L189.3 669.7L193.4 668.8L199.8 667.9L201.9 664.5L202.6 662.8L203 660.2L203.2 447.3L202.8 429.2L201.8 408.5L199.6 387L197.1 367.1L194.1 337L191 317.2L187.2 299.9L183 284.4L178 268.9L172.2 253.4L159.7 222.4L153.3 204.3L150.1 193.9L147.4 183.6L144.8 172.4L142.2 159.4L140.4 146.5L139.5 136.2L139 126.7L138.9 112L138 88.8L137.7 66.4L138.9 38.8L138.2 16.4L137.2 12.1L136.4 10.3L135.2 8.6L133.3 6.9L131.9 6L128.5 5.2Z","3760150610159-d":"182|680|M70.9 5.1L67.6 5.9L66.3 6.7L64.6 8.4L62.7 11.8L61.9 15.2L61.7 25.3L62 33.7L61.7 43.9L62.1 72.6L60.6 133.3L59.7 153.5L60.1 169.6L58.8 171.3L45.9 183.1L39.3 189.8L28.7 202.5L25.6 206.7L22.4 211.8L20.1 216L17.8 221L14.4 231.2L12 242.1L10.9 253.9L10.7 264.9L10.8 293.6L9.3 329.9L8.9 352.7L9.1 467.4L9.4 484.3L11.7 523.9L13.8 575.4L15.5 621.8L15.4 626.8L16.1 627.7L16.1 631.1L16.9 631.9L16.9 634.4L17.8 635.3L17.8 639.5L18.6 640.3L18.6 642L19.4 642.9L19.4 644.6L20.3 645.4L20.3 646.3L20.8 647.1L20.8 662.3L21.1 664.8L21.7 666.5L23.7 669.9L25.4 671.6L26.5 672.4L27.9 673.3L29.9 674.1L34.8 674.9Q91.1 679.5 147.4 674.9L152.4 674.1L154.3 673.3L155.7 672.4L156.8 671.6L158.5 669.9L160.6 666.5L161.1 664.8L161.5 662.3L161.5 647.1L161.9 646.3L161.9 645.4L162.8 644.6L162.8 642.9L163.6 642L163.6 640.3L164.5 639.5L164.5 635.3L165.3 634.4L165.3 631.9L166.2 631.1L166.2 627.7L166.8 626.8L166.7 621.8L168.4 575.4L170.5 523.9L172.8 484.3L173.2 467.4L173.4 352.7L173 329.9L171.4 293.6L171.6 264.9L171.3 253.9L170.2 242.1L167.8 231.2L164.4 221L162.1 216L159.8 211.8L156.6 206.7L153.6 202.5L142.9 189.8L136.3 183.1L123.5 171.3L122.2 169.6L122.5 153.5L121.6 133.3L120.1 72.6L120.5 43.9L120.3 33.7L120.5 25.3L120.3 15.2L119.5 11.8L117.7 8.4L116 6.7L114.7 5.9L111.3 5.1Z","3760164011454-d":"169|680|M66.6 5.1L63.4 5.9L61.4 7.6L59.8 10.1L59 13.5L59 39.6L60.2 80.9L59.7 118.8L58.9 140.7L57.7 153.4L55.7 168.5L51.6 192.1L44.7 223.3L39.8 241.8L32.7 264.6L28.5 279.8L20.2 315.1L17.4 330.3L15.2 344.6L13.4 360.6L12.3 375L10.6 425.5L7.2 580.6L6.9 610.9L7.2 631.1L7.9 632L7.9 638.7L8.8 639.6L8.8 642.1L9.6 642.9L9.6 645.5L10.5 646.3L10.5 648L11.3 648.8L11.3 650.5L12.2 651.4L12.2 652.2L14.7 654.7L14.7 655.6L17.2 658.1L19.5 658.9L19.6 664.8L20.8 668.2L22.6 670.7L24.5 672.4L25.8 673.3L27.7 674.1L32.4 674.9Q84.3 679.1 136.1 674.9L140.9 674.1L142.7 673.3L144.1 672.4L146 670.7L147.7 668.2L148.9 664.8L149.1 658.9L151.3 658.1L153.8 655.6L153.8 654.7L156.4 652.2L156.4 651.4L157.2 650.5L157.2 648.8L158.1 648L158.1 646.3L158.9 645.5L158.9 642.9L159.7 642.1L159.7 639.6L160.6 638.7L160.6 632L161.3 631.1L161.6 610.9L161.3 580.6L157.9 425.5L156.3 375L155.2 360.6L153.3 344.6L151.1 330.3L148.3 315.1L140 279.8L135.8 264.6L128.8 241.8L123.9 223.3L116.9 192.1L112.8 168.5L110.8 153.4L109.6 140.7L108.8 118.8L108.3 80.9L109.5 39.6L109.5 13.5L108.7 10.1L107.2 7.6L105.1 5.9L102 5.1Z","5601083001585-d":"201|680|M80 5.4L76.6 6.3L75.2 7.2L74.3 8.1L72.9 9.9L72.1 11.7L71.5 13.5L71.1 16.2L71.1 116.9L70 135.8L69.4 140.3L68.4 151.1L68.1 160.1L69.7 194.3L69.6 231.2L68.5 257.2L67.8 268L66.6 299.5L66 307.6L65.3 313L64 318.4L62.4 322.9L59.5 328.3L55.6 333.7L50.9 339.1L46.5 343.6L32.5 356.2L26 362.5L21.1 367.9L17.1 373.3L14.5 377.8L12.4 383.2L11.4 388.6L11 394.9L10.9 405.7L11.5 429.9L11.3 475.8L11.8 510.9L12 619.7L12.3 631.4L13 641.3L13.6 642.2L13.8 644.9L14.8 645.8L15.3 648.5L16.5 649.4L18 653.9L19.3 654.8L20.7 657.5L22.1 658.4L22.7 659.3L24.1 660.2L24.8 661.1L26.4 662L29.6 662.9L31.2 663.8L34.2 666.5L36.7 668.3L38.3 669.2L40.2 670.1L42.8 671L49.2 671.9Q100.7 682.7 152.3 671.9L158.7 671L161.2 670.1L163.2 669.2L164.8 668.3L167.3 666.5L170.2 663.8L171.9 662.9L175.1 662L176.7 661.1L177.4 660.2L178.8 659.3L179.4 658.4L180.8 657.5L182.2 654.8L183.5 653.9L185 649.4L186.1 648.5L186.7 645.8L187.7 644.9L187.9 642.2L188.5 641.3L189.2 631.4L189.5 619.7L189.7 510.9L190.1 475.8L190 429.9L190.6 405.7L190.5 394.9L190.1 388.6L189.1 383.2L187 377.8L184.4 373.3L180.4 367.9L175.5 362.5L169 356.2L155 343.6L150.6 339.1L145.9 333.7L142 328.3L139.1 322.9L137.4 318.4L136.2 313L135.5 307.6L134.8 299.5L133.7 268L133 257.2L131.9 231.2L131.7 194.3L133.4 160.1L133 151.1L132.1 140.3L131.5 135.8L130.4 116.9L130.4 16.2L130 13.5L129.4 11.7L128.5 9.9L127.2 8.1L126.3 7.2L124.9 6.3L121.5 5.4Z","8000368202605-d":"201|680|M79.5 4.7L76.2 5.4L74.9 6.2L73.3 7.8L71.4 10.9L70.6 14.8L70.6 58.3L70.1 65.3L69.8 80L68.8 94.8L69.5 113.5L69.5 121.2L70.7 132.9L71.4 151.5L71.9 157.8L71.8 181.1L71 209.1L70.2 223L68.6 244L66.7 263.5L65.5 272L64.1 280.5L61.8 290.7L56.4 308.5L47.8 332.6L28.8 381.6L24.4 394L21.1 404.1L18.1 415L15.1 428.2L13.2 440.6L11.9 453.9L11.4 464L11.2 488L11.1 604.6L10.7 630.3L11.2 631L11.2 661.3L11.7 663.7L12.8 664.5L14.5 667.6L15.8 668.3L17.4 669.9L20.8 671.5L25.1 673L27.9 673.8L33.3 674.6Q100.3 679.6 167.2 674.6L172.6 673.8L175.4 673L179.7 671.5L183.1 669.9L184.7 668.3L186 667.6L187.7 664.5L188.8 663.7L189.3 661.3L189.3 631L189.8 630.3L189.4 604.6L189.3 488L189.1 464L188.6 453.9L187.3 440.6L185.4 428.2L182.4 415L179.4 404.1L176.1 394L171.7 381.6L152.7 332.6L144.1 308.5L138.7 290.7L136.4 280.5L135 272L133.8 263.5L131.9 244L130.3 223L129.5 209.1L128.7 181.1L128.6 157.8L129.2 151.5L129.8 132.9L131 121.2L131 113.5L131.7 94.8L130.7 80L130.4 65.3L129.9 58.3L129.9 14.8L129.1 10.9L127.2 7.8L125.6 6.2L124.3 5.4L121 4.7Z","8007674005074-d":"187|680|M70.3 5.3L66.5 6.2L65 7.1L63.1 8.8L61.8 10.6L60.5 13.2L59.7 17.7L59.1 36.2L60.1 70.6L60.7 110.4L61.4 171.3L61.5 189L61.2 196.1L60.7 197.8L59.7 199.6L55.5 204.9L51.3 209.3L33 227L27.3 233.1L22 240.2L18.5 246.4L16.4 250.8L14 257L12.8 261.4L11.4 267.6L9.5 282.6L8.6 300.3L8.3 317.9L8.7 351.5L9.7 385.9L10 418.6L11.3 483.1L11.9 492.8L12.6 524.6L12.3 533.4L12.5 573.1L13.1 598.8L14.2 627L15 627.9L15 629.7L15.9 630.5L15.9 634.1L16.8 635L16.8 636.7L17.7 637.6L17.7 639.4L18.6 640.3L18.6 641.1L19.4 642L19.4 643.8L20.3 644.7L20.4 645.6L21.3 646.4L22.5 651.7L23.6 655.3L25.3 658.8L26.9 661.5L29 664.1L30.7 665.9L32.9 667.6L35.7 669.4L37.5 670.3L40 671.2L46 672.1Q93.6 682 141.2 672.1L147.3 671.2L149.7 670.3L151.5 669.4L154.3 667.6L156.5 665.9L158.2 664.1L160.3 661.5L161.9 658.8L163.6 655.3L164.7 651.7L165.9 646.4L166.8 645.6L166.9 644.7L167.8 643.8L167.8 642L168.7 641.1L168.7 640.3L169.5 639.4L169.5 637.6L170.4 636.7L170.4 635L171.3 634.1L171.3 630.5L172.2 629.7L172.2 627.9L173 627L174.1 598.8L174.7 573.1L174.9 533.4L174.6 524.6L175.4 492.8L175.9 483.1L177.2 418.6L177.5 385.9L178.5 351.5L178.9 317.9L178.6 300.3L177.7 282.6L175.8 267.6L174.5 261.4L173.2 257L170.8 250.8L168.8 246.4L165.2 240.2L159.9 233.1L154.2 227L135.9 209.3L131.7 204.9L127.5 199.6L126.6 197.8L126 196.1L125.7 189L125.8 171.3L126.6 110.4L127.1 70.6L128.1 36.2L127.5 17.7L126.7 13.2L125.5 10.6L124.2 8.8L122.2 7.1L120.7 6.2L116.9 5.3Z","8032610361020-d":"187|680|M76.4 5.3L73.2 6.2L72 7.1L71.2 8L69.7 10.6L69 13.3L68.9 114.1L68.3 125.6L66.3 139.7L64.7 145L61.8 153L60.1 156.5L56.9 161.8L49.9 171.5L42.1 180.4L28.8 196.3L24.5 202.5L21.4 207.8L17.7 215.8L15.4 222.8L14 229.9L13.4 237L12.4 283.8L10.4 317.5L9.8 331.6L10.2 413.8L8.8 498.7L9.1 540.3L8.8 626.9L14.2 627.8L15 628.7L15 640.2L15.9 641.1L15.9 644.6L16.9 645.5L17.1 648.2L18.2 649.1L18.5 650.8L19.6 651.7L20.2 653.5L21.3 654.4L21.7 655.2L24.1 657L28.3 663.2L30.8 665.9L32.9 667.6L35.7 669.4L37.6 670.3L40 671.2L46.1 672Q93.7 682 141.4 672L147.5 671.2L149.9 670.3L151.7 669.4L154.5 667.6L156.7 665.9L159.2 663.2L163.3 657L165.8 655.2L166.1 654.4L167.3 653.5L167.8 651.7L168.9 650.8L169.3 649.1L170.3 648.2L170.6 645.5L171.5 644.6L171.5 641.1L172.4 640.2L172.4 628.7L173.3 627.8L178.6 626.9L178.3 540.3L178.7 498.7L177.3 413.8L177.6 331.6L177.1 317.5L175 283.8L174.1 237L173.4 229.9L172 222.8L169.7 215.8L166.1 207.8L162.9 202.5L158.6 196.3L145.4 180.4L137.6 171.5L130.6 161.8L127.4 156.5L125.7 153L122.8 145L121.2 139.7L119.2 125.6L118.6 114.1L118.4 13.3L117.8 10.6L116.3 8L115.4 7.1L114.2 6.2L111.1 5.3Z","8410406311006-d":"176|680|M68.2 5.1L64.8 6L63.5 6.8L61.8 8.6L60.6 10.3L59.9 12L59.2 15.4L58.8 41.1L60 71.8L58.5 118.9L58.1 175.3L51.7 180.5L46.7 184.8L41.2 189.9L37.1 194.2L31.1 201L26.4 207L22.9 212.1L19.4 218.1L16.5 224.1L13.9 230.9L10.2 243.8L8.7 250.6L7.8 256.6L6.3 273.7L5.6 342.1L6.3 363.5L7.4 383.2L8.3 411.4L9.2 501.2L11.3 570.5L10.6 602.2L10.9 614.1L12.4 627.8L12.4 631.2L13.2 632.1L13.2 633L14.1 633.8L14.1 635.5L14.9 636.4L14.9 639.8L15.8 640.7L15.8 642.4L16.7 643.2L16.7 644.1L17.5 644.9L17.5 646.6L18.4 647.5L18.4 648.4L19.2 649.2L19.2 650.9L20.1 651.8L20.1 662.9L20.8 666.3L21.6 668L22.8 669.7L24.4 671.4L25.5 672.3L26.9 673.2L28.8 674L33.7 674.9Q88.1 679.3 142.5 674.9L147.4 674L149.3 673.2L150.7 672.3L151.8 671.4L153.4 669.7L154.6 668L155.4 666.3L156.1 662.9L156.1 651.8L157 650.9L157 649.2L157.8 648.4L157.8 647.5L158.7 646.6L158.7 644.9L159.5 644.1L159.5 643.2L160.4 642.4L160.4 640.7L161.3 639.8L161.3 636.4L162.1 635.5L162.1 633.8L163 633L163 632.1L163.8 631.2L163.8 627.8L165.3 614.1L165.6 602.2L164.9 570.5L167 501.2L167.9 411.4L168.8 383.2L169.9 363.5L170.6 342.1L169.9 273.7L168.4 256.6L167.5 250.6L166 243.8L162.3 230.9L159.7 224.1L156.8 218.1L153.3 212.1L149.8 207L145.1 201L139.1 194.2L135 189.9L129.5 184.8L124.5 180.5L118.1 175.3L117.7 118.9L116.3 71.8L117.4 41.1L117 15.4L116.3 12L115.6 10.3L114.4 8.6L112.7 6.8L111.4 6L108 5.1Z"};
