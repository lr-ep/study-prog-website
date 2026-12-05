/* ============================================================
   Données des quiz — Révision examen « Introduction à la
   programmation » (EPFL, examen semestriel + corrigé).
   Chaque explication précise la réponse attendue à l'examen
   et l'erreur classique correspondante.
   ============================================================ */
var EXAMEN_POO_QUIZZES = [
  {
    id: "e1q1",
    title: "Exercice 1 · Q1 — Feu de signalisation & intersection",
    description: "Modélisation de TrafficLight et Intersection (12 points).",
    questions: [
      {
        question: "Dans la solution attendue, quel type représente l'état du feu de signalisation ?",
        options: [
          "Un enum imbriqué <code>Color {RED, GREEN, UNKNOWN}</code>",
          "Un booléen <code>isRed</code> utilisé comme attribut d'état",
          "Une String \"vert\" / \"rouge\"",
          "Un int (0 = vert, 1 = rouge)"
        ],
        correct: 0,
        explanation: "Réponse attendue : un enum <code>Color {RED, GREEN, UNKNOWN}</code> interne à TrafficLight. Un enum rend les états explicites, sûrs et facilement extensibles. Erreur classique : un simple booléen ou une String, moins lisibles et sans contrôle des valeurs possibles."
      },
      {
        question: "Quel est l'état initial du feu de signalisation ?",
        options: [
          "Vert",
          "Rouge",
          "UNKNOWN, jusqu'au premier update",
          "Choisi aléatoirement"
        ],
        correct: 0,
        explanation: "L'énoncé l'impose : « Il est initialisé dans l'état «vert » ». Le constructeur fait donc <code>state = Color.GREEN</code>. Erreur classique : oublier d'initialiser l'état dans le constructeur."
      },
      {
        question: "Quelles méthodes le feu doit-il offrir, d'après l'énoncé ?",
        options: [
          "De quoi savoir s'il est rouge (<code>isRed()</code>) et de quoi changer d'état (<code>switchState()</code>)",
          "<code>getColor()</code> et <code>setColor()</code>, pour laisser les autres composants piloter l'état",
          "<code>update()</code> et <code>afficher()</code>",
          "Uniquement <code>isRed()</code>"
        ],
        correct: 0,
        explanation: "Énoncé : « Il doit être possible de changer son état et de savoir s'il est dans l'état rouge ou pas. » L'interface se limite donc à <code>isRed()</code> et <code>switchState()</code> — c'est l'intersection qui pilote l'évolution. Erreur classique : exposer un setter d'état à tout le monde (mauvaise encapsulation)."
      },
      {
        question: "Une Intersection est caractérisée par…",
        options: [
          "Deux <code>Location</code> (une par route) et un <code>TrafficLight</code>",
          "Une liste de véhicules et un feu",
          "Deux <code>Road</code> complètes et quatre feux",
          "Un seul <code>Vec2d</code> et un feu"
        ],
        correct: 0,
        explanation: "Énoncé : l'intersection est le croisement de deux routes, elle appartient aux deux, donc deux localisations (ex. {{roadName1,pos},{roadName2,pos}}) — stockées dans un <code>Location[2]</code> dans le corrigé — plus son feu. Erreur classique : faire porter à l'intersection la liste des véhicules (c'est le rôle des routes)."
      },
      {
        question: "Lors de son update(), l'intersection met à jour son feu…",
        options: [
          "En fonction du nombre de véhicules sur les routes impliquées, via <code>City.getTraffic(...)</code>",
          "En fonction des véhicules physiquement situés sur l'intersection",
          "Toutes les 3 itérations, sans information extérieure",
          "Aléatoirement"
        ],
        correct: 0,
        explanation: "Corrigé : <code>Intersection.update(dt, city)</code> utilise <code>City.getTraffic(String)</code> pour chaque route et <code>TrafficLight.switchState()</code>. Erreur classique : donner à l'intersection un accès direct aux listes de véhicules des routes."
      },
      {
        question: "Pourquoi <code>hasLocationAndIsRed(Location)</code> est-elle placée dans Intersection plutôt que dans City ?",
        options: [
          "Par séparation des soucis : c'est l'intersection qui possède à la fois ses localisations et l'état de son feu ; City se contente d'itérer sur ses intersections",
          "Parce que City n'a pas le droit d'accéder aux intersections",
          "Parce que Location est une sous-classe d'Intersection",
          "Pour éviter d'écrire un constructeur"
        ],
        correct: 0,
        explanation: "Corrigé : <code>City.isRedAt(position)</code> « returns true if one of the intersections has position as location and if the traffic light is RED — calls Intersection::hasLocationAndIsRed ». Chaque composant gère ses propres données : c'est ce que le correcteur valorise (conception bien modularisée)."
      }
    ]
  },
  {
    id: "e1q2",
    title: "Exercice 1 · Q2 — Routes, véhicules & ville",
    description: "Road, Vehicle, Car, Bus, City et les interfaces de « vue » (34,5 points).",
    questions: [
      {
        question: "Pourquoi le corrigé définit-il les interfaces <code>CityRoadView</code> et <code>CityVehicleView</code> ?",
        options: [
          "Pour restreindre la vue de chaque composant sur City : une route n'accède qu'à <code>addVehicle</code>, un véhicule n'accède qu'à des informations en lecture seule",
          "Parce que Java impose une interface pour toute simulation",
          "Pour éviter d'écrire la classe City",
          "Pour accélérer la compilation"
        ],
        correct: 0,
        explanation: "Contraintes de l'énoncé : « Une route ne devrait pouvoir utiliser du réseau que la méthode addVehicle » et « Un véhicule ne doit pouvoir invoquer aucune des fonctionnalités externes permettant de modifier d'autres composants ». Les interfaces réalisent exactement ces contrats (relation « se comporte comme », leçon 20). Erreur classique : passer directement <code>City</code> à Road et Vehicle."
      },
      {
        question: "Que contient l'interface <code>CityVehicleView</code> dans le corrigé ?",
        options: [
          "<code>boolean isRedAt(Location)</code> et <code>boolean hasFastLane(Location)</code>",
          "<code>void addVehicle(String, Vehicle)</code>",
          "<code>int getTraffic(String)</code>",
          "<code>void update(double dt)</code>"
        ],
        correct: 0,
        explanation: "Le véhicule n'a besoin que d'informations pour décider (feu rouge ? voie rapide à ma position ?). Toute méthode de modification violerait la contrainte « un véhicule ne modifie aucun autre composant ». Erreur classique : ajouter des méthodes « au cas où »."
      },
      {
        question: "Que contient l'interface <code>CityRoadView</code> dans le corrigé ?",
        options: [
          "<code>void addVehicle(String roadName, Vehicle vehicle)</code>",
          "<code>isRedAt</code> et <code>hasFastLane</code>",
          "<code>removeRoad(String)</code>",
          "<code>getTraffic(String)</code>"
        ],
        correct: 0,
        explanation: "Énoncé : la route ne doit pouvoir utiliser du réseau QUE <code>addVehicle</code> — pour transmettre un véhicule qui a changé de route. Erreur classique : exposer aussi isRedAt/hasFastLane à la route « parce que c'est pratique »."
      },
      {
        question: "Pourquoi <code>isFastLaneUsable()</code> est-elle abstraite dans Vehicle ?",
        options: [
          "Parce que les conditions d'utilisation de la voie rapide sont spécifiques à chaque type de véhicule et « ne peuvent pas être évaluées pour un véhicule en général »",
          "Parce que les méthodes abstraites sont plus rapides à l'exécution",
          "Parce que Car et Bus ne peuvent pas redéfinir de méthodes",
          "C'est une erreur du corrigé, elle devrait être concrète"
        ],
        correct: 0,
        explanation: "C'est la citation exacte de l'énoncé. Chaque sous-classe (Car, Bus) redéfinit la méthode avec <code>@Override</code> : c'est du polymorphisme. Erreur classique : fournir une implementation par défaut dans Vehicle, qui ne correspondrait à aucun véhicule réel."
      },
      {
        question: "Qui est responsable du transfert d'un véhicule vers une autre route ?",
        options: [
          "<code>Road.update</code> : elle détecte que la route courante du véhicule a changé, le retire et appelle <code>city.addVehicle(...)</code>",
          "Le véhicule lui-même, qui appelle <code>city.addVehicle</code>",
          "Le GPS, qui déplace directement le véhicule",
          "L'intersection la plus proche"
        ],
        correct: 0,
        explanation: "Corrigé de Road.update : si <code>vehicle.getCurrentRoadName()</code> diffère de son propre nom → <code>removeVehicle(vehicle)</code> puis <code>city.addVehicle(currentRoadName, vehicle)</code> via CityRoadView. Erreur classique (violation de contrainte) : laisser le véhicule modifier lui-même le réseau."
      },
      {
        question: "Comment une Road connaît-elle son nom et l'existence de sa voie rapide ?",
        options: [
          "Ces données sont initialisées à la construction (<code>Road(String name, boolean hasFastLane)</code>)",
          "Elles sont fournies par les véhicules à chaque update",
          "Elles sont lues dans le GPS",
          "Elles sont copiées depuis City à chaque appel"
        ],
        correct: 0,
        explanation: "Énoncé : « une route est caractérisée par son nom et le fait qu'elle soit dotée d'une voie rapide ou pas. Ces données sont initialisées à la construction. » Erreur classique : oublier le constructeur ou des droits d'accès (le barème le sanctionne : « ne négligez ni les constructeurs, ni les droits d'accès »)."
      },
      {
        question: "Pourquoi Road ne fournit-elle PAS de getter sur sa liste de véhicules ?",
        options: [
          "Parce que l'énoncé l'interdit (« Elle ne doit pas donner accès à ses véhicules ») ; <code>getTraffic()</code> offre une vue contrôlée suffisante pour les feux",
          "Parce qu'une List ne peut pas être retournée en Java",
          "Parce que les véhicules sont des constantes",
          "Pour économiser de la mémoire"
        ],
        correct: 0,
        explanation: "L'énoncé précise aussi : « Vous ne proposerez de getter/setter que lorsqu'ils sont nécessaires ». Les getters utiles ici : getRoadName, getTraffic (nécessaire à l'algorithme des feux), hasFastLane. Erreur classique : ajouter un getter de liste « au cas où » — c'est une faille d'encapsulation sanctionnée."
      },
      {
        question: "Quelles données un Vehicle reçoit-il à la construction ?",
        options: [
          "Localisation courante, localisation d'arrivée, vitesse (double) et direction (Vec2d)",
          "Uniquement la destination",
          "Une Road et un TrafficLight",
          "Un GPS et une City"
        ],
        correct: 0,
        explanation: "Énoncé : « Un véhicule a une localisation courante, une localisation d'arrivée, une vitesse et une direction. Ces données sont initialisées à la construction. » Le GPS est utilisé via l'appel statique <code>GPS.recommend(...)</code>, pas stocké. Erreur classique : donner au véhicule une référence vers City comme attribut."
      }
    ]
  },
  {
    id: "e1q3",
    title: "Exercice 1 · Q3 — Le corps de update (Vehicle)",
    description: "Programmation de l'évolution d'un véhicule (5,5 points).",
    questions: [
      {
        question: "Quelle est la PREMIÈRE étape de <code>Vehicle.update(dt, city)</code> ?",
        options: [
          "Si la localisation courante correspond à un feu rouge (<code>city.isRedAt(current)</code>) : s'arrêter (<code>speed = 0</code>) et retourner",
          "Demander immédiatement une recommandation au GPS",
          "Vérifier si le véhicule a changé de route",
          "Mettre à jour les intersections"
        ],
        correct: 0,
        explanation: "Énoncé : « Un véhicule s'arrête si sa localisation courante correspond à celle d'un feu rouge. » Corrigé : <code>if (city.isRedAt(current)) { speed = 0; return; }</code>. Erreur classique : calculer quand même une nouvelle position au feu rouge."
      },
      {
        question: "Si le feu n'est pas rouge, le véhicule…",
        options: [
          "Demande à <code>GPS.recommend(current, destination, direction, speed, ...)</code> la nouvelle localisation et l'adopte",
          "Conserve sa position, quoi qu'il arrive",
          "Se téléporte directement à sa destination",
          "Demande une position aléatoire à City"
        ],
        correct: 0,
        explanation: "Énoncé : « les nouvelles localisation, vitesse et direction sont calculés au moyen du GPS » — via le dernier paramètre de recommend qui indique si la voie rapide est utilisable."
      },
      {
        question: "Que vaut le dernier paramètre de <code>GPS.recommend</code> dans le corrigé ?",
        options: [
          "<code>city.hasFastLane(current) &amp;&amp; isFastLaneUsable()</code>",
          "Toujours <code>true</code>",
          "<code>isFastLaneUsable()</code> uniquement",
          "<code>city.getTraffic(current)</code>"
        ],
        correct: 0,
        explanation: "Deux conditions cumulatives (énoncé) : la voie rapide doit EXISTER à la localisation courante (<code>city.hasFastLane(current)</code>) ET le type de véhicule doit en avoir le droit (<code>isFastLaneUsable()</code>). Erreur classique : oublier l'une des deux conditions."
      },
      {
        question: "Après réception de la recommandation GPS, le corps de update() fait…",
        options: [
          "<code>previous = current; current = newLocation;</code>",
          "<code>current = destination;</code> directement",
          "<code>previous = null; current = newLocation;</code>",
          "Rien : le GPS modifie lui-même les attributs"
        ],
        correct: 0,
        explanation: "Le véhicule conserve son ancienne position (previous), utile notamment à Road pour détecter les changements de route. Erreur classique : écraser previous ou confondre current et destination."
      },
      {
        question: "Quand un véhicule disparaît-il de la simulation ?",
        options: [
          "Quand <code>hasArrived()</code> est vrai (localisation courante = destination) : Road.update le retire alors",
          "Dès qu'il rencontre un feu rouge",
          "Après un nombre fixe d'appels à update",
          "Quand sa route est saturée"
        ],
        correct: 0,
        explanation: "Énoncé : « Si le véhicule a atteint sa destination il doit disparaître de la simulation. » Corrigé : dans Road.update, <code>if (vehicle.hasArrived()) { removeVehicle(vehicle); }</code>. Erreur classique : faire disparaître le véhicule lui-même (il n'en a pas le droit)."
      }
    ]
  },
  {
    id: "e2q1",
    title: "Exercice 2 · Q1 — Manipulations de bits",
    description: "La fonction manip(value, d) : décalages et rotation circulaire (6 points).",
    questions: [
      {
        question: "Ligne 5 : que vaut <code>newValue</code> après <code>manip(12, 4)</code> ? (12 = 00000000_00000000_00000000_00001100)",
        options: [
          "00000000_00000000_00000000_11000000",
          "00000000_00000000_00000000_00001100",
          "10000000_00000000_00000000_00000001",
          "00000000_00000000_00000000_00000011"
        ],
        correct: 0,
        explanation: "d = 4 (4 % 32 = 4). <code>value &lt;&lt; 4</code> = 11000000 (192) ; <code>value &gt;&gt; 28</code> = 0 ; le | donne 00000000_00000000_00000000_11000000. Erreur classique : mal compter les positions de décalage."
      },
      {
        question: "Ligne 6 : que vaut <code>newValue</code> après <code>manip(12, 29)</code> ?",
        options: [
          "10000000_00000000_00000000_00000001",
          "00000000_00000000_00000000_11000000",
          "00000000_00000000_00000000_00000011",
          "01000000_00000000_00000000_00000000"
        ],
        correct: 0,
        explanation: "<code>12 &lt;&lt; 29</code> : le bit de poids 4 part en position 31 → 1000…0 ; le bit de poids 8 « sort » par la gauche. <code>12 &gt;&gt; 3</code> = 1. Le | donne 10000000_00000000_00000000_00000001. Erreur classique : oublier que les bits dépassant le bit 31 sont perdus dans &lt;&lt;."
      },
      {
        question: "Ligne 7 : que vaut <code>newValue</code> après <code>manip(12, 30)</code> ?",
        options: [
          "00000000_00000000_00000000_00000011",
          "11000000_00000000_00000000_00000000",
          "00000000_00000000_00000000_11000000",
          "00000000_00000000_00000000_00001100"
        ],
        correct: 0,
        explanation: "<code>12 &lt;&lt; 30</code> = 0 (les deux bits de 1100 passent au-delà du bit 31) ; <code>12 &gt;&gt; 2</code> = 3. Le | donne 3. Erreur classique : croire que &lt;&lt; « conserve » les bits quelque part — ils sont définitivement perdus."
      },
      {
        question: "Conceptuellement, que fait la fonction <code>manip</code> ?",
        options: [
          "Une rotation circulaire des bits : les bits qui sortent d'un côté réapparaissent de l'autre",
          "Une multiplication arithmétique par 2^d",
          "Une inversion de tous les bits (complément)",
          "Un simple décalage à gauche avec perte"
        ],
        correct: 0,
        explanation: "Corrigé : « manip permet de décaler les bits d'un entier positif de façon circulaire (les bits qui dépassent par la gauche réapparaissent à droite) ». C'est le rôle du | avec <code>value &gt;&gt; (S - d)</code> qui récupère les bits perdus."
      },
      {
        question: "À quoi sert la ligne <code>d %= S;</code> ?",
        options: [
          "À ramener d dans [0, 31] pour que les décalages restent valides (et que S - d ait un sens)",
          "À rendre d négatif quand d &gt; 32",
          "À diviser value par 32",
          "À rien, c'est purement décoratif"
        ],
        correct: 0,
        explanation: "Avec d = 32 par exemple, on aurait S - d = 0, donc <code>value &gt;&gt; 0</code> = value : le résultat serait faux. Erreur classique : négliger la gestion des cas limites dans un exercice de calcul."
      }
    ]
  },
  {
    id: "e2q2",
    title: "Exercice 2 · Q2 — Constructeurs & polymorphisme",
    description: "Déroulement du programme classes A/B et questions de compilation (12 points).",
    questions: [
      {
        question: "Qu'affiche le programme (<code>A a = new B(); a.m();</code>) ?",
        options: [
          "« This object contains:null » puis « This object contains: a suprise! »",
          "« This object contains: a suprise! » une seule fois",
          "« This object contains:null » deux fois",
          "Rien, le programme ne compile pas"
        ],
        correct: 0,
        explanation: "new B() → B() → super() → A() → this(\"This object contains:\") → A(String) qui appelle m(). Par résolution dynamique, c'est B.m() qui s'exécute → toString() → super.toString() + b, or b n'est pas encore initialisé → null. Puis, dans main, a.m() affiche avec b = \" a suprise!\"."
      },
      {
        question: "Pourquoi la première ligne affichée contient-elle <code>null</code> ?",
        options: [
          "Parce que m() est appelée pendant la construction de la partie A, avant que le constructeur de B ait initialisé b",
          "Parce que b est privé",
          "Parce que toString() de A retourne toujours null",
          "Parce que la variable a de main est null"
        ],
        correct: 0,
        explanation: "C'est LE point central de la question : pendant l'exécution du constructeur de A, la partie B de l'objet n'est pas encore construite. Le corrigé souligne : « construction incomplète ». C'est exactement le danger signalé dans le cours (semaine 4) : ne pas appeler de méthode polymorphique dans un constructeur."
      },
      {
        question: "Le programme compile-t-il toujours si on supprime le <code>this.</code> à la ligne 6 (<code>this.a = a</code> devient <code>a = a</code>) ?",
        options: [
          "Oui, il compile : le paramètre est affecté à lui-même, licite mais sans effet (l'attribut reste null, l'exécution changerait)",
          "Non, erreur de compilation",
          "Oui, mais seulement si A devient concrète",
          "Non, car a devient final"
        ],
        correct: 0,
        explanation: "Corrigé : « on affecte au paramètre de la méthode sa propre valeur, ce qui est licite du point de vue de la syntaxe (mais sans effet) ». Attention : l'exécution, elle, changerait (a resterait null). Erreur classique : confondre « ça compile » et « même comportement » — lisez précisément la question posée."
      },
      {
        question: "Peut-on remplacer <code>this(...)</code> par <code>super(...)</code> dans le constructeur sans argument de A ?",
        options: [
          "Non : cela appellerait un constructeur de Object avec une String, qui n'existe pas",
          "Oui, c'est strictement équivalent",
          "Oui, mais l'affichage change",
          "Non, car A possède des attributs privés"
        ],
        correct: 0,
        explanation: "Corrigé : « ceci reviendrait à appeler un constructeur de la classe Object en lui passant une String en paramètre. Il n'y a pas de raison qu'une classe aussi générale ait besoin d'une valeur de type String. » Erreur classique : confondre this(...) (autre constructeur de la classe) et super(...) (constructeur de la super-classe)."
      },
      {
        question: "Peut-on supprimer le mot-clé <code>abstract</code> devant <code>class A</code> ?",
        options: [
          "Non : une classe qui contient une méthode abstraite doit être déclarée abstraite",
          "Oui, Java le déduit automatiquement",
          "Oui, à condition que m() soit public",
          "Non, car A a deux constructeurs"
        ],
        correct: 0,
        explanation: "Corrigé : sans abstract, le programme ne compile plus. Règle du cours (semaine 4) : toute classe possédant au moins une méthode abstraite est automatiquement abstraite et doit être déclarée avec abstract."
      },
      {
        question: "Peut-on remplacer <code>super.toString()</code> par <code>this</code> dans B.toString() en préservant la même exécution ?",
        options: [
          "Non : <code>this + b</code> appelle implicitement this.toString() → B.toString() se ré-invoque sans condition d'arrêt (récursion infinie)",
          "Oui, le résultat est identique",
          "Oui, et c'est plus efficace",
          "Non, cela ne compile pas"
        ],
        correct: 0,
        explanation: "Corrigé : la concaténation convertit automatiquement this via toString() → récursion « infinie » (StackOverflowError à l'exécution). C'est le même piège que dans l'étude de cas (semaine 7), où l'oubli de super dans toString() d'Accessoire provoquait une récursion infinie."
      },
      {
        question: "Pourquoi est-ce <code>B.m()</code> qui s'exécute quand m() est appelée depuis le constructeur de A ?",
        options: [
          "À cause de la résolution dynamique : l'objet réellement en cours de construction est de type B",
          "Parce que A.m() n'existe pas du tout",
          "À cause de la résolution statique basée sur A",
          "Parce que m() est privée"
        ],
        correct: 0,
        explanation: "Java choisit la méthode selon le type EFFECTIF de l'objet (résolution dynamique des liens, semaines 3-4). Même pendant la construction, la JVM sait que l'objet est un B — c'est précisément ce qui rend l'appel de méthodes polymorphiques dans un constructeur dangereux."
      },
      {
        question: "Quelle leçon de conception générale tirer de cet exercice ?",
        options: [
          "Éviter d'appeler des méthodes polymorphiques dans un constructeur : la sous-classe n'est pas encore initialisée",
          "Toujours appeler une méthode polymorphique dans chaque constructeur",
          "Les constructeurs devraient toujours être privés",
          "Il ne faut jamais redéfinir toString()"
        ],
        correct: 0,
        explanation: "Cours semaine 4 : « il est fortement déconseillé d'invoquer des méthodes polymorphiques dans un constructeur » — les valeurs affichées/utilisées ne correspondent pas à celles de l'objet une fois construit. Un correcteur attend ce réflexe d'analyse."
      }
    ]
  },
  {
    id: "e2q3",
    title: "Exercice 2 · Q3 — Méthodes par défaut & conflits",
    description: "Interfaces I1/I2, classe abstraite C, classe D (8 points).",
    questions: [
      {
        question: "Pourquoi le code initial (I1 et I2 avec <code>default m()</code>, C abstraite, D concrète) ne compile-t-il pas ?",
        options: [
          "D reçoit deux définitions par défaut en conflit pour m() (via I1 et I2) et doit lever l'ambiguïté",
          "Parce que C est déclarée abstraite",
          "Parce que f() appelle m()",
          "Parce qu'une interface ne peut pas avoir de méthode default"
        ],
        correct: 0,
        explanation: "Corrigé : « la classe D implémente deux méthodes I1.m() et I2.m() disposant chacune d'une définition par défaut. Il y a donc ambiguïté et le conflit doit être résolu. » C'est la règle 4 du cours (Java 8, semaine 5)."
      },
      {
        question: "Comment résoudre le conflit en modifiant la classe C ?",
        options: [
          "En donnant à C une définition concrète de m() : les méthodes de classes ont la préséance sur les définitions par défaut des interfaces",
          "En déclarant C finale",
          "En retirant <code>implements I2</code> de C",
          "En ajoutant un constructeur à C"
        ],
        correct: 0,
        explanation: "Corrigé : ajouter <code>public String m(){ return \"C\"; }</code> à C. Règle 3 : « les méthodes de classes ont la préséance sur les méthodes par défaut des interfaces ». D hérite alors de m() depuis C, le conflit disparaît."
      },
      {
        question: "Quelle AUTRE modification permet de résoudre le problème ?",
        options: [
          "Donner à D sa propre définition concrète de m()",
          "Renommer f() en m()",
          "Ajouter un constructeur à D",
          "Rendre f() statique"
        ],
        correct: 0,
        explanation: "Corrigé : « une autre façon de résoudre le conflit serait que D contienne sa propre définition concrète de la méthode m() ». D pourrait aussi déléguer explicitement : <code>I1.super.m()</code> ou <code>I2.super.m()</code>."
      },
      {
        question: "Si les deux interfaces déclarent <code>String m();</code> (abstraite, sans default), le code…",
        options: [
          "Ne compile toujours pas : D (concrète) doit fournir une définition de m() ; C, abstraite, n'y est pas obligée",
          "Compile sans modification",
          "Ne compile pas car C doit obligatoirement implémenter m()",
          "Compile, car deux méthodes abstraites identiques « s'annulent »"
        ],
        correct: 0,
        explanation: "Corrigé : « C implémente I2 mais est abstraite, elle n'a donc pas besoin d'implémenter m(). Par contre, D est concrète et implémente à la fois I1 et I2 mais n'implémente toujours pas m() → erreur : D n'est pas abstraite mais contient une méthode abstraite m(). » Erreur classique : croire qu'une classe abstraite doit implémenter les méthodes abstraites de ses interfaces."
      },
      {
        question: "Quelle syntaxe appelle explicitement la définition par défaut de m() d'une interface depuis une classe ?",
        options: [
          "<code>NomInterface.super.m()</code>",
          "<code>super.NomInterface.m()</code>",
          "<code>this.NomInterface.m()</code>",
          "<code>NomInterface.this.m()</code>"
        ],
        correct: 0,
        explanation: "Cours semaine 5 (règle 3) : « le nom de l'interface, point, le mot réservé super, point, le nom de la méthode ». C'est la tournure attendue pour lever une ambiguïté entre deux méthodes par défaut."
      },
      {
        question: "Quelle règle Java 8 dispense une classe de redéfinir les méthodes par défaut des interfaces qu'elle implémente ?",
        options: [
          "Règle 2 : une classe n'est obligée de redéfinir que les méthodes ABSTRAITES ; les définitions par défaut s'héritent comme des méthodes de super-classe",
          "Règle 1 : les définitions par défaut s'héritent entre interfaces",
          "Règle 3 : les méthodes de classes ont la préséance",
          "Règle 4 : la classe doit lever l'ambiguïté en cas de conflit"
        ],
        correct: 0,
        explanation: "C'est la règle 2 du cours, dont l'avantage majeur est de permettre l'ajout de méthodes à des interfaces déjà publiées (comme celles de l'API Java) sans casser les classes existantes."
      }
    ]
  },
  {
    id: "e2q4",
    title: "Exercice 2 · Q4 — Énumérations",
    description: "Le type Taste : assertions et méthodes à ajouter (12 points).",
    questions: [
      {
        question: "Concernant l'enum <code>Taste { SALTY(\"Dishes\"), SWEET(\"Desserts\"), SOUR(\"Desserts\") }</code>, quelle assertion est FAUSSE ?",
        options: [
          "« SALTY est un entier »",
          "« Taste est un type »",
          "« SALTY est un objet »",
          "« SALTY est une instance de Taste »"
        ],
        correct: 0,
        explanation: "Corrigé : SALTY est un objet de type Taste (donc une instance). « Il a une position entière dans le type énuméré mais n'est pas un entier lui-même. » Erreur classique : confondre une constante d'enum avec un int."
      },
      {
        question: "Que retourne <code>SALTY.ordinal()</code> ?",
        options: [
          "La position de SALTY dans l'enum (ici 0)",
          "Le nombre de valeurs du type Taste (3)",
          "La chaîne \"Dishes\"",
          "Toujours 1"
        ],
        correct: 0,
        explanation: "Corrigé : l'assertion (e) de l'examen est fausse — ordinal() retourne la POSITION ; le nombre de valeurs s'obtient avec <code>Taste.values().length</code>. Erreurs classiques relevées par l'examen : confondre ordinal() et count, ou croire que SALTY est un entier."
      },
      {
        question: "Pourquoi faut-il ajouter un constructeur à l'enum Taste ?",
        options: [
          "Parce que les constantes passent un argument (<code>SALTY(\"Dishes\")</code>…) qui doit initialiser le champ <code>recommandation</code>",
          "Parce que toute enum exige obligatoirement un constructeur",
          "Pour pouvoir créer des Taste avec new",
          "Pour pouvoir redéfinir toString()"
        ],
        correct: 0,
        explanation: "Corrigé : <code>Taste(String recommandation){ this.recommandation = recommandation; }</code>. Les constantes fournissent l'argument à la construction (les enums restent non instanciables par new). Erreur classique : oublier que le champ doit être initialisé quelque part."
      },
      {
        question: "Quelle redéfinition de <code>toString()</code> affiche « SALTY is recommanded for Dishes » pour SALTY (et l'équivalent pour les autres constantes) ?",
        options: [
          "<code>return super.toString() + \" is recommanded for \" + recommandation;</code>",
          "<code>return \"SALTY is recommanded for Dishes\";</code>",
          "<code>return recommandation + \" is recommanded for \" + super.toString();</code>",
          "<code>System.out.println(recommandation);</code>"
        ],
        correct: 0,
        explanation: "Corrigé : super.toString() retourne le nom de la constante (SALTY/SWEET/SOUR), donc UN seul code fonctionne pour toutes les constantes. Erreur classique : écrire une chaîne codée en dur pour une seule constante, ou inverser l'ordre des morceaux."
      },
      {
        question: "Quelle implémentation de <code>opposite()</code> produit l'affichage attendu (SALTY→SWEET, SWEET→SALTY, SOUR→SWEET) ?",
        options: [
          "<code>switch(this){ case SWEET: return SALTY; default: return SWEET; }</code>",
          "<code>switch(this){ case SALTY: return SWEET; default: return SOUR; }</code>",
          "<code>return this;</code>",
          "Aucune méthode opposite() n'est nécessaire, il suffit de toString()"
        ],
        correct: 0,
        explanation: "Corrigé : un switch sur this (possible dans une enum) — SWEET renvoie SALTY, toutes les autres constantes (SALTY, SOUR) renvoient SWEET. Erreur classique : mal relire l'affichage attendu et inverser les correspondances."
      },
      {
        question: "Dans le programme principal, <code>Taste.values()</code> sert à…",
        options: [
          "Itérer sur toutes les constantes de l'enum, dans l'ordre de déclaration",
          "Obtenir uniquement le nombre de constantes",
          "Convertir une constante en int",
          "Créer une nouvelle constante dynamiquement"
        ],
        correct: 0,
        explanation: "<code>for (Taste taste : Taste.values())</code> parcourt SALTY puis SWEET puis SOUR. L'affichage attendu impose une méthode par constante : toString() pour la première ligne de chaque bloc, opposite() pour la seconde."
      }
    ]
  },
  {
    id: "e3",
    title: "Exercice 3 — Déroulement de programme (Festival)",
    description: "FS, Inspector, Festival : surcharge statique vs redéfinition dynamique (10 points).",
    questions: [
      {
        question: "Quelle est la PREMIÈRE ligne affichée par le programme ?",
        options: [
          "Don Quixote- Checking tortilla freshness",
          "El Mariachi- Checking tortilla freshness",
          "The taco paradise- Checking tortilla freshness",
          "Checking Eatery El Mariachi"
        ],
        correct: 0,
        explanation: "TS redéfinit getName() qui retourne \"Don Quixote\" ; toString() (héritée de FS) appelle getName() — appel polymorphique. L'attribut name vaut pourtant \"El Mariachi\", mais il n'est jamais affiché. Pour le reste, Festival.check(TS) renvoie s + \"- Checking tortilla freshness\"."
      },
      {
        question: "Dans le constructeur de TS, la ligne <code>name = \"The taco paradise\";</code> (sans this)…",
        options: [
          "Modifie le paramètre du constructeur (variable locale), PAS l'attribut",
          "Modifie l'attribut name hérité de FS",
          "Ne compile pas",
          "Modifie à la fois le paramètre et l'attribut"
        ],
        correct: 0,
        explanation: "Le paramètre name MASQUE l'attribut (cours semaine 1) : sans this., c'est la variable locale qui est affectée. Corrigé : « réassigne localement name=… sans modifier l'attribut ». Comparez avec PS, qui écrit <code>this.name = ...</code> et modifie bien l'attribut. Erreurs classiques : confondre les deux, ou inversement croire que this. est toujours obligatoire."
      },
      {
        question: "Pourquoi « El Mariachi » n'apparaît-il nulle part dans l'affichage ?",
        options: [
          "Parce que toString() de FS utilise getName(), redéfinie dans TS pour retourner « Don Quixote »",
          "Parce que le constructeur de TS a échoué",
          "Parce que name est privé dans FS",
          "Parce que Festival ignore le premier élément enregistré"
        ],
        correct: 0,
        explanation: "FS.toString() retourne getName() — et c'est la version redéfinie de TS qui s'exécute (polymorphisme). L'attribut contient toujours \"El Mariachi\", mais aucune méthode ne l'affiche."
      },
      {
        question: "Quelle est la DEUXIÈME ligne affichée ?",
        options: [
          "Checking Eatery Big Bob's",
          "Big Bob's- Checking grill temperature",
          "Checking South Big Bob's",
          "Don Quixote- Checking grill temperature"
        ],
        correct: 0,
        explanation: "BS ne redéfinit pas a() : la version héritée de FS est utilisée. Dans FS.a(), l'appel <code>inspector.check(this)</code> est compilé avec le type STATIQUE de this = FS → la surcharge choisie est check(FS). Festival ne redéfinit pas check(FS) → c'est la définition par défaut de l'interface : \"Checking Eatery\" + s."
      },
      {
        question: "Pourquoi la définition par défaut <code>check(FS)</code> est-elle utilisée pour BS, plutôt que <code>Festival.check(BS)</code> ?",
        options: [
          "Parce que le choix de la SURCHARGE est statique : dans le corps de FS.a(), le type statique de this est FS, donc check(FS) est choisie à la compilation",
          "Parce que BS n'a pas de toString()",
          "Parce que la résolution dynamique ne s'applique pas aux interfaces",
          "Parce que check(BS) est privée dans Festival"
        ],
        correct: 0,
        explanation: "C'est LE piège de l'exercice. Surcharge = résolution STATIQUE (type déclaré à la compilation) ; redéfinition = résolution DYNAMIQUE (type réel à l'exécution). TS et PS redéfinissent a() dans leur propre classe : leur <code>i.check(this)</code> est donc compilé avec le type statique TS/PS → check(TS)/check(PS) sont sélectionnées, puis les redéfinitions de Festival s'appliquent."
      },
      {
        question: "Quelle est la TROISIÈME ligne affichée ?",
        options: [
          "The pizza paradise- Checking dough",
          " Pizza Uno- Checking dough",
          "Checking Eatery The pizza paradise",
          "The pizza paradise- Checking grill temperature"
        ],
        correct: 0,
        explanation: "PS : <code>this.name = \"The pizza paradise\"</code> modifie bien l'attribut (this. présent !) ; PS.a() appelle i.check(this) avec type statique PS → Festival.check(PS) → s + \"- Checking dough\" ; s.toString() → getName() (non redéfinie dans PS) → \"The pizza paradise\"."
      },
      {
        question: "Quels mécanismes, dans l'ordre, font que <code>inspector.check(this)</code> dans TS.a() exécute <code>Festival.check(TS)</code> ?",
        options: [
          "1) Surcharge résolue statiquement (type statique TS dans TS.a()) → check(TS) ; 2) Redéfinition : Festival redéfinit check(TS), sa version l'emporte",
          "Uniquement la résolution dynamique des attributs",
          "Un transtypage explicite obligatoire",
          "L'héritage simple entre FS et TS"
        ],
        correct: 0,
        explanation: "Deux étapes à expliciter pour avoir tous les points : choix de la surcharge à la compilation (type statique), puis choix de la redéfinition à l'exécution (la classe concrète Festival redéfinit check(TS), check(BS), check(PS) mais pas check(FS))."
      },
      {
        question: "Si Festival ne redéfinissait AUCUNE méthode check, qu'afficherait <code>s.a(this)</code> pour un TS ?",
        options: [
          "Checking SouthDon Quixote",
          "Checking EateryDon Quixote",
          "Checking tortilla freshness",
          "Une erreur de compilation"
        ],
        correct: 0,
        explanation: "TS.a() appelle i.check(this) avec type statique TS → surcharge check(TS) sélectionnée → aucune redéfinition dans Festival → définition par défaut de l'interface Inspector : \"Checking South\" + s, avec s.toString() = \"Don Quixote\"."
      }
    ]
  },
  {
    id: "final-examen",
    title: "🎓 Examen blanc final — 40 questions",
    description: "40 questions tirées aléatoirement : 5 par question d'examen. Conditions réelles : chronométrez-vous (~20 min pour cette partie) !",
    sample: { from: ["e1q1", "e1q2", "e1q3", "e2q1", "e2q2", "e2q3", "e2q4", "e3"], perQuiz: 5 }
  }
];