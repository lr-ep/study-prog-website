/* ============================================================
   Données des quiz — Programmation orientée objet en Java
   Format d'une question :
   { question: "...", code: `...` (optionnel),
     options: ["...", "..."], correct: index, explanation: "..." }
   ============================================================ */
var POO_JAVA_QUIZZES = [
  {
    id: "s1",
    title: "Semaine 1 · Bases de la POO",
    description: "Encapsulation, abstraction, classes, objets, public / private.",
    questions: [
      {
        question: "Quels sont les quatre concepts fondamentaux de la programmation orientée objet ?",
        options: [
          "L'encapsulation, l'abstraction, l'héritage et le polymorphisme",
          "La compilation, la récursivité, l'héritage et le polymorphisme",
          "L'encapsulation, l'abstraction, l'itération et la récursivité",
          "L'héritage, les boucles, les conditions et les fonctions"
        ],
        correct: 0,
        explanation: "Le cours présente ces quatre concepts comme les piliers de la POO : encapsulation, abstraction, héritage et polymorphisme."
      },
      {
        question: "En quoi consiste l'encapsulation ?",
        options: [
          "À séparer les données et les traitements dans des fichiers distincts",
          "À regrouper les données et les traitements qui agissent sur elles en une seule entité",
          "À cacher le programme au compilateur",
          "À dupliquer le code pour plus de robustesse"
        ],
        correct: 1,
        explanation: "L'encapsulation regroupe dans une classe les données (attributs) et les traitements (méthodes) qui agissent sur elles."
      },
      {
        question: "En Java, que signifie le mot-clé <code>private</code> pour un attribut ?",
        options: [
          "L'attribut est partagé entre toutes les instances",
          "L'attribut est visible par les sous-classes",
          "L'attribut est accessible uniquement à l'intérieur de sa classe",
          "L'attribut ne peut plus être modifié"
        ],
        correct: 2,
        explanation: "private limite l'accès à l'enceinte de la classe : même une sous-classe n'y a pas accès directement. Les attributs sont des détails d'implémentation."
      },
      {
        question: "Après <code>Rectangle r = new Rectangle();</code> (aucun constructeur défini), quelle est la valeur d'un attribut de type <code>int</code> ?",
        options: ["0", "1", "null", "L'attribut n'est pas initialisé"],
        correct: 0,
        explanation: "Le constructeur par défaut initialise les entiers à 0, les doubles à 0.0, les booléens à false et les objets à null."
      },
      {
        question: "Qu'est-ce qu'un accesseur (getter) ?",
        options: [
          "Un attribut qui donne accès à la classe",
          "Une méthode qui modifie un attribut",
          "Un constructeur sans paramètre",
          "Une méthode publique qui retourne la valeur d'un attribut privé"
        ],
        correct: 3,
        explanation: "Les accesseurs (« méthodes get ») permettent de consulter la valeur d'attributs privés sans y donner un accès direct."
      },
      {
        question: "Dans un manipulateur, que désigne <code>this.hauteur</code> ?",
        options: [
          "Le paramètre hauteur de la méthode",
          "L'attribut hauteur de l'instance courante",
          "Une variable locale de la méthode",
          "Un attribut statique de la classe"
        ],
        correct: 1,
        explanation: "this désigne l'instance courante. Cette syntaxe lève l'ambiguïté (masquage) quand un paramètre porte le même nom que l'attribut."
      },
      {
        question: "Que compare l'opérateur <code>==</code> appliqué à deux objets ?",
        options: [
          "Les valeurs de leurs attributs",
          "Leurs classes respectives uniquement",
          "Leurs références (la zone mémoire désignée)",
          "Leur affichage via toString()"
        ],
        correct: 2,
        explanation: "Les objets sont manipulés via des références : == compare ces références, pas le contenu. Pour comparer le contenu, on utilise equals()."
      },
      {
        question: "Pourquoi une méthode <code>getGrille()</code> qui retourne le tableau interne d'un plateau de Morpion est-elle une mauvaise idée ?",
        options: [
          "Elle ralentit la compilation du programme",
          "Elle oblige l'utilisateur à utiliser l'héritage",
          "Elle empêche de déclarer des attributs privés",
          "Elle laisse l'utilisateur manipuler directement les détails d'implémentation, sans aucun contrôle"
        ],
        correct: 3,
        explanation: "Une bonne interface expose des méthodes métier comme placerRond(ligne, colonne), qui vérifient les opérations et masquent la représentation interne."
      }
    ]
  },
  {
    id: "s2",
    title: "Semaine 2 · Constructeurs",
    description: "Constructeurs, constructeur par défaut, copie, fin de vie, affichage, comparaison.",
    questions: [
      {
        question: "Quelle affirmation sur les constructeurs est correcte ?",
        options: [
          "Ils ont le même nom que la classe et pas de type de retour",
          "Ils doivent retourner void",
          "Ils doivent s'appeler « constructor »",
          "Ils ne peuvent pas prendre de paramètres"
        ],
        correct: 0,
        explanation: "Un constructeur porte le nom de sa classe, n'a pas de type de retour (pas même void) et peut être surchargé."
      },
      {
        question: "Quand le compilateur génère-t-il automatiquement un constructeur par défaut ?",
        options: [
          "Dès que la classe possède des attributs privés",
          "Uniquement si la classe hérite d'une autre classe",
          "Lorsque la classe ne définit aucun constructeur",
          "Jamais"
        ],
        correct: 2,
        explanation: "Si aucun constructeur n'est spécifié, le compilateur fournit un constructeur par défaut qui initialise les attributs aux valeurs de base."
      },
      {
        question: "Si l'on définit <code>Rectangle(double largeur, double hauteur)</code>, que devient le constructeur par défaut ?",
        options: [
          "Il est toujours fourni automatiquement",
          "Il devient privé",
          "Il est généré mais affiche un avertissement",
          "Il n'est plus fourni : <code>new Rectangle()</code> devient illicite"
        ],
        correct: 3,
        explanation: "Dès qu'un constructeur est explicitement déclaré, le constructeur par défaut du compilateur disparaît. C'est voulu : l'utilisateur doit initialiser explicitement ses objets."
      },
      {
        question: "Comment un constructeur peut-il appeler un autre constructeur de la même classe ?",
        options: [
          "Avec <code>this(...)</code>, placé sur la première ligne du constructeur",
          "Avec <code>super(...)</code>, à la fin du constructeur",
          "Avec <code>new this(...)</code>",
          "En appelant simplement le nom de la classe n'importe où"
        ],
        correct: 0,
        explanation: "this(...) appelle un autre constructeur de la classe. Règles : un seul appel possible, et il doit être la toute première ligne."
      },
      {
        question: "En Java, le constructeur de copie…",
        options: [
          "Est fourni automatiquement pour toutes les classes",
          "Doit être explicitement écrit par le programmeur",
          "S'appelle avec la syntaxe objet.clone()",
          "Ne copie que les références"
        ],
        correct: 1,
        explanation: "Contrairement à d'autres langages, Java ne propose pas de constructeur de copie par défaut : il faut l'écrire et affecter champ à champ les attributs."
      },
      {
        question: "Après <code>Rectangle r2 = r1;</code>, si l'on modifie un attribut de r1…",
        options: [
          "r2 est aussi modifié, car les deux variables désignent le même objet",
          "r2 n'est pas affecté, car une copie est créée automatiquement",
          "Le programme ne compile plus",
          "r2 devient null"
        ],
        correct: 0,
        explanation: "L'affectation copie la référence, pas l'objet : r1 et r2 pointent vers la même zone mémoire. Pour une copie distincte, utilisez un constructeur de copie."
      },
      {
        question: "Quelle méthode redéfinir pour afficher un objet de façon lisible avec println ?",
        options: ["display()", "print()", "toString()", "show()"],
        correct: 2,
        explanation: "println invoque automatiquement toString(), qui doit retourner une représentation textuelle de l'instance."
      },
      {
        question: "Pour comparer le contenu de deux objets, on utilise…",
        options: [
          "L'opérateur ==",
          "L'opérateur ===",
          "La méthode compare()",
          "La méthode equals()"
        ],
        correct: 3,
        explanation: "== compare les références. equals() est la méthode dédiée à la comparaison de contenu ; elle se redéfinit dans la classe."
      },
      {
        question: "Qui libère la mémoire occupée par les objets en fin de vie en Java ?",
        options: [
          "Le programmeur, avec un mot-clé delete",
          "Le ramasse-miettes (garbage collector), lancé périodiquement",
          "Le compilateur, à la compilation",
          "La méthode finalize(), appelée manuellement"
        ],
        correct: 1,
        explanation: "Java gère automatiquement la mémoire : le garbage collector récupère les objets dont la référence n'est plus utilisée."
      }
    ]
  },
  {
    id: "s3",
    title: "Semaine 3 · Héritage",
    description: "Relation « est-un », protected, spécialisation, constructeurs, polymorphisme.",
    questions: [
      {
        question: "L'héritage exprime quelle relation entre classes ?",
        options: ["« possède-un »", "« utilise-un »", "« est-un »", "« contient-un »"],
        correct: 2,
        explanation: "Si Guerrier hérite de Personnage, un Guerrier « est un » Personnage. La relation « possède-un » relève de l'encapsulation (attribut)."
      },
      {
        question: "Quel mot-clé déclare qu'une classe hérite d'une autre ?",
        options: ["implements", "extends", "inherits", "super"],
        correct: 1,
        explanation: "Syntaxe : class NomSousClasse extends NomSuperClasse { ... }. implements est réservé aux interfaces."
      },
      {
        question: "Un attribut <code>protected</code> est accessible…",
        options: [
          "Partout, comme un attribut public",
          "Uniquement dans sa classe, comme private",
          "Aux sous-classes et aux classes du même paquetage",
          "Uniquement aux classes finales"
        ],
        correct: 2,
        explanation: "protected étend private en accordant des droits aux sous-classes et au paquetage. Le cours le déconseille : il nuit à une bonne encapsulation."
      },
      {
        question: "Redéfinir une méthode dans une sous-classe, c'est…",
        options: [
          "Déclarer un attribut du même nom",
          "Fournir une version spécialisée d'une méthode héritée",
          "Supprimer la méthode de la super-classe",
          "Ajouter un paramètre à la méthode héritée"
        ],
        correct: 1,
        explanation: "La redéfinition (overriding) partage le même nom et la même signature ; c'est la version spécialisée qui l'emporte pour la sous-classe."
      },
      {
        question: "Comment appeler la version de la super-classe d'une méthode redéfinie ?",
        options: ["this.methode()", "parent.methode()", "super.methode()", "base.methode()"],
        correct: 2,
        explanation: "super.methode() désigne la méthode héritée, utile par exemple pour la compléter dans la version spécialisée."
      },
      {
        question: "Dans un constructeur de sous-classe, l'appel <code>super(args)</code>…",
        options: [
          "Peut être placé n'importe où dans le corps",
          "Est toujours obligatoire, même avec un constructeur par défaut",
          "Appelle le constructeur de la sous-classe",
          "Doit être placé au tout début du constructeur"
        ],
        correct: 3,
        explanation: "L'initialisation des attributs hérités se fait par le constructeur de la super-classe, appelé en première ligne. Il est implicite si la super-classe a un constructeur par défaut."
      },
      {
        question: "Pour une hiérarchie A ← B ← C, la construction d'une instance de C exécute…",
        options: [
          "Le constructeur de C uniquement",
          "Le constructeur de A, puis B, puis C",
          "Le constructeur de C, puis B, puis A",
          "Le constructeur de B, puis A, puis C"
        ],
        correct: 1,
        explanation: "La construction va de la partie la plus générale (A) à la plus spécifique (C)."
      },
      {
        question: "En Java, la méthode exécutée lors d'un appel polymorphique est choisie selon…",
        options: [
          "Le type apparent de la variable (résolution statique)",
          "Le type effectif de l'objet (résolution dynamique)",
          "L'ordre de déclaration des classes",
          "Le choix du compilateur, fixé une fois pour toutes"
        ],
        correct: 1,
        explanation: "Java met en œuvre la résolution dynamique des liens : c'est le type réel de l'objet stocké qui détermine la méthode exécutée."
      }
    ]
  },
  {
    id: "s4",
    title: "Semaine 4 · Polymorphisme & abstraction",
    description: "Classes/méthodes abstraites, Object, surcharge vs redéfinition, final.",
    questions: [
      {
        question: "Une méthode abstraite est une méthode…",
        options: [
          "Sans type de retour",
          "Précédée du mot-clé abstract, sans corps",
          "Privée et finale",
          "Qui retourne toujours void"
        ],
        correct: 1,
        explanation: "Syntaxe : public abstract double surface(); — pas de corps, un point-virgule. Toute sous-classe instanciable doit la redéfinir."
      },
      {
        question: "Une classe abstraite…",
        options: [
          "Ne peut pas être instanciée",
          "Ne peut contenir aucune méthode concrète",
          "Ne peut pas être héritée",
          "Doit contenir uniquement des méthodes abstraites"
        ],
        correct: 0,
        explanation: "Toute classe possédant au moins une méthode abstraite est abstraite et non instanciable. Elle peut par ailleurs contenir des méthodes concrètes."
      },
      {
        question: "Pour qu'une sous-classe concrète d'une classe abstraite devienne instanciable, elle doit…",
        options: [
          "Déclarer au moins un attribut statique",
          "Implémenter au moins une interface",
          "Redéfinir toutes les méthodes abstraites héritées",
          "Posséder un constructeur par défaut"
        ],
        correct: 2,
        explanation: "Sinon la sous-classe reste abstraite. Exemple du cours : Cercle redéfinit surface() et devient instanciable, Polygone reste abstrait."
      },
      {
        question: "Quelle est la classe racine de tous les objets en Java ?",
        options: ["Class", "Base", "Root", "Object"],
        correct: 3,
        explanation: "Tout type évolué est une sous-classe de Object, automatiquement. Elle fournit notamment toString() et equals() par défaut."
      },
      {
        question: "La surcharge (overloading) consiste à…",
        options: [
          "Redéfinir une méthode héritée dans une sous-classe",
          "Déclarer plusieurs méthodes de même nom avec des paramètres différents dans une même classe",
          "Rendre une méthode abstraite",
          "Rendre une méthode finale"
        ],
        correct: 1,
        explanation: "La surcharge = même nom, signatures différentes, dans la même classe. La redéfinition concerne une méthode héritée avec la même signature."
      },
      {
        question: "Une méthode <code>final</code>…",
        options: [
          "Ne peut pas être redéfinie dans une sous-classe",
          "Ne peut pas prendre de paramètres",
          "Est automatiquement statique",
          "Ne retourne aucune valeur"
        ],
        correct: 0,
        explanation: "final fixe le comportement de la méthode une fois pour toutes : toute tentative de redéfinition produit une erreur de compilation."
      },
      {
        question: "Une classe <code>final</code> comme String…",
        options: [
          "Ne peut pas avoir de constructeur",
          "Ne peut pas avoir de sous-classe",
          "Ne contient que des méthodes finales",
          "Est automatiquement abstraite"
        ],
        correct: 1,
        explanation: "Empêcher l'extension garantit un comportement connu de tous. C'est le choix des concepteurs de Java pour String."
      },
      {
        question: "Si une variable de type évolué est déclarée <code>final</code>…",
        options: [
          "L'objet référencé n'est plus du tout modifiable",
          "L'attribut devient automatiquement privé",
          "La référence ne peut plus changer, mais l'objet reste modifiable",
          "L'objet est partagé entre toutes les instances"
        ],
        correct: 2,
        explanation: "final s'applique à la référence : impossible de lui affecter un autre objet, mais on peut modifier l'objet via ses méthodes (ex. setValeur)."
      },
      {
        question: "Quelle condition fait partie du contrat de la méthode equals() ?",
        options: [
          "La symétrie : si a.equals(b), alors b.equals(a)",
          "Elle doit retourner true pour l'argument null",
          "Elle doit utiliser == sur les attributs",
          "Elle doit être statique"
        ],
        correct: 0,
        explanation: "equals() doit être symétrique et transitive, et retourner false pour null. On vérifie d'abord null, puis le type, puis on compare les attributs."
      }
    ]
  },
  {
    id: "s5",
    title: "Semaine 5 · Static & interfaces",
    description: "Attributs et méthodes statiques, interfaces, méthodes par défaut (Java 8).",
    questions: [
      {
        question: "Un attribut <code>static</code>…",
        options: [
          "Est spécifique à chaque instance",
          "Est partagé par toutes les instances de la classe",
          "Ne peut pas être privé",
          "Est initialisé à la construction du premier objet"
        ],
        correct: 1,
        explanation: "Les variables statiques sont stockées dans une zone mémoire unique liée à la classe, initialisée au chargement du programme."
      },
      {
        question: "Comment accéder à une variable statique sans créer d'instance ?",
        options: [
          "this.nomVariable",
          "super.nomVariable",
          "NomClasse.nomVariable",
          "new nomVariable"
        ],
        correct: 2,
        explanation: "Exemple : Employe.ageRetraite = 67; ou Math.PI. On utilise le nom de la classe, pas une instance."
      },
      {
        question: "Qu'est-ce qui est interdit dans une méthode statique ?",
        options: [
          "Appeler une autre méthode statique",
          "Créer des objets",
          "Utiliser des variables locales",
          "Utiliser this ou des attributs d'instance"
        ],
        correct: 3,
        explanation: "Une méthode statique est invocable sans instance : il n'est donc pas garanti qu'un objet existe. this et les membres non statiques y sont interdits."
      },
      {
        question: "Pourquoi la méthode <code>main</code> est-elle statique ?",
        options: [
          "Parce qu'elle retourne void",
          "Parce qu'elle doit être invocable avant la création de tout objet",
          "Parce qu'elle prend un tableau String[] en paramètre",
          "Parce qu'elle est publique"
        ],
        correct: 1,
        explanation: "main est le point de départ du programme : aucun objet n'existe encore, elle doit donc pouvoir être appelée sans instance."
      },
      {
        question: "Avant Java 8, une interface ne pouvait contenir que…",
        options: [
          "Des méthodes abstraites et des constantes",
          "Des méthodes concrètes et des attributs",
          "Des constructeurs",
          "Uniquement des attributs statiques"
        ],
        correct: 0,
        explanation: "Les méthodes sont implicitement public abstract, les constantes implicitement public static final. Java 8 a ajouté les méthodes par défaut et statiques."
      },
      {
        question: "Quel mot-clé lie une classe au contrat d'une interface ?",
        options: ["extends", "implements", "interface", "contract"],
        correct: 1,
        explanation: "public class Balle extends Entite implements Interactif { ... }. extends est réservé à l'héritage de classes (et d'interfaces entre elles)."
      },
      {
        question: "En Java, une classe peut…",
        options: [
          "Hériter de plusieurs classes",
          "Implémenter plusieurs interfaces mais hériter d'une seule classe",
          "Implémenter une seule interface",
          "Ni hériter ni implémenter en même temps"
        ],
        correct: 1,
        explanation: "Java ne tolère que l'héritage simple entre classes, mais une classe peut implémenter autant d'interfaces que nécessaire."
      },
      {
        question: "Depuis Java 8, une méthode par défaut d'une interface se déclare avec le mot-clé…",
        options: ["static", "abstract", "default", "common"],
        correct: 2,
        explanation: "default void peutDescendre() { ... } — la méthode possède un corps directement dans l'interface, ce qui évite la duplication de code."
      },
      {
        question: "Si deux interfaces proposent une méthode par défaut de même nom, la classe qui implémente les deux…",
        options: [
          "Choisit automatiquement la première interface",
          "Hérite des deux versions simultanément",
          "Choisit aléatoirement à l'exécution",
          "Doit lever l'ambiguïté en redéfinissant la méthode"
        ],
        correct: 3,
        explanation: "Règle 4 du cours : la classe doit soit redéfinir la méthode, soit appeler explicitement une des deux versions (NomInterface.super.methode())."
      },
      {
        question: "Quelle est la principale différence entre une interface et une classe abstraite ?",
        options: [
          "Une interface ne peut pas avoir d'état (pas de variables d'instance)",
          "Une classe abstraite ne peut pas avoir de méthodes",
          "Une interface peut avoir des constructeurs",
          "Il n'y a aucune différence"
        ],
        correct: 0,
        explanation: "Les interfaces n'ont que des constantes et pas de constructeur : on les utilise pour modéliser un comportement, les classes abstraites quand il y a un état."
      }
    ]
  },
  {
    id: "s6",
    title: "Semaine 6 · Exceptions",
    description: "throw, try, catch, finally, checked / unchecked, exceptions personnalisées.",
    questions: [
      {
        question: "Quel mot-clé lance une exception ?",
        options: ["throws", "catch", "throw", "raise"],
        correct: 2,
        explanation: "throw new Exception(\"message\"); — throws (avec un s) sert à déclarer une exception dans l'entête d'une méthode."
      },
      {
        question: "Quelles sont les deux sous-classes directes de Throwable ?",
        options: [
          "Checked et Unchecked",
          "Error et Exception",
          "Throw et Catch",
          "Main et Secondary"
        ],
        correct: 1,
        explanation: "Error représente les erreurs fatales (mémoire…) ; Exception représente les situations anormales gérables par le programmeur."
      },
      {
        question: "Une « checked exception »…",
        options: [
          "Doit être traitée (try/catch) ou déclarée (throws), sinon le programme ne compile pas",
          "Est interdite en Java",
          "Est toujours fatale",
          "Ne concerne que les entrées/sorties"
        ],
        correct: 0,
        explanation: "C'est l'obligation « traiter ou déclarer » : la méthode appelante doit englober l'appel dans try/catch ou déclarer l'exception avec throws."
      },
      {
        question: "Parmi ces types, lequel est une « unchecked exception » ?",
        options: [
          "IOException",
          "Exception (classe générale)",
          "RuntimeException et ses sous-classes",
          "Toutes les exceptions sont checked"
        ],
        correct: 2,
        explanation: "Seules RuntimeException et Error sont unchecked : ce sont typiquement des erreurs de programmation évitables, dont le traitement systématique serait trop lourd."
      },
      {
        question: "Le bloc <code>finally</code>…",
        options: [
          "N'est exécuté que si une exception est lancée",
          "N'est exécuté que si aucune exception n'est lancée",
          "Remplace les blocs catch",
          "Est exécuté dans tous les cas, qu'une exception ait été lancée ou non"
        ],
        correct: 3,
        explanation: "finally sert à « faire le ménage » (fermer un fichier, libérer une ressource…), même si le try contient un return."
      },
      {
        question: "Comment faut-il ordonner plusieurs blocs catch ?",
        options: [
          "Du plus général au plus spécifique",
          "Du plus spécifique au plus général",
          "Par ordre alphabétique",
          "L'ordre n'a aucune importance"
        ],
        correct: 1,
        explanation: "Le programme choisit le premier bloc catch compatible. Exception doit donc toujours être en dernier, sinon le programme ne compile pas."
      },
      {
        question: "Comment une méthode déclare-t-elle qu'elle peut lancer une checked exception ?",
        options: [
          "Avec throws TypeException dans son entête",
          "Avec throw uniquement dans le corps",
          "Avec catch dans son entête",
          "Avec finally dans son entête"
        ],
        correct: 0,
        explanation: "Exemple : public void exampleMethod() throws IOException. On peut lister plusieurs exceptions séparées par des virgules."
      },
      {
        question: "Le traitement partiel (relancement) consiste à…",
        options: [
          "Ignorer l'exception",
          "Attraper l'exception, lui ajouter des informations utiles, puis la relancer",
          "Traiter toutes les exceptions avec un seul catch",
          "Convertir l'exception en avertissement"
        ],
        correct: 1,
        explanation: "Une méthode intermédiaire peut catch l'exception, l'enrichir (ex. l'indice du tableau concerné) puis faire un nouveau throw."
      },
      {
        question: "Pour une classe d'exception personnalisée, il est recommandé de prévoir…",
        options: [
          "Au moins trois méthodes abstraites",
          "Une méthode main statique",
          "Deux constructeurs : un par défaut et un prenant un message",
          "Un attribut final par type d'erreur"
        ],
        correct: 2,
        explanation: "Le constructeur avec message appelle super(message) afin de préserver le fonctionnement de getMessage()."
      }
    ]
  },
  {
    id: "s7",
    title: "Semaine 7 · Étude de cas (Montre)",
    description: "Modélisation, affichage polymorphique, interfaces, copie profonde.",
    questions: [
      {
        question: "Dans l'énoncé de l'étude de cas, le verbe « avoir » (une montre a un mécanisme) suggère…",
        options: [
          "Un héritage",
          "Une interface",
          "Une encapsulation / composition (attribut)",
          "Un polymorphisme"
        ],
        correct: 2,
        explanation: "La relation « possède-un » s'établit par encapsulation : on déclare un attribut du type possédé dans la classe."
      },
      {
        question: "La relation « un bracelet est un accessoire » se traduit par…",
        options: [
          "Un héritage",
          "Une composition",
          "Une délégation",
          "Un attribut statique"
        ],
        correct: 0,
        explanation: "« est-un » = héritage : class Bracelet extends Accessoire."
      },
      {
        question: "Pourquoi déclarer la classe Produit abstraite ?",
        options: [
          "Parce qu'elle n'a aucun attribut",
          "Parce que c'est une abstraction : seuls les produits concrets doivent être instanciés",
          "Parce qu'elle n'a aucune méthode",
          "Pour accélérer la compilation"
        ],
        correct: 1,
        explanation: "Le type Produit n'est qu'un concept général encapsulant les caractéristiques communes. Ses constructeurs servent uniquement aux sous-classes via super()."
      },
      {
        question: "Dans le toString() d'Accessoire, pourquoi utiliser <code>super.toString()</code> ?",
        options: [
          "Parce que toString() est privée",
          "Parce que super est obligatoire dans toutes les méthodes",
          "Pour réutiliser l'affichage de la super-classe et éviter une récursion infinie",
          "Pour appeler le constructeur de la super-classe"
        ],
        correct: 2,
        explanation: "Sans super, toString() s'appellerait elle-même : récursion infinie. super.toString() réutilise la version qui affiche le prix."
      },
      {
        question: "Pourquoi utiliser une méthode <code>final</code> pour le schéma d'affichage des mécanismes ?",
        options: [
          "Pour fixer le schéma dans la super-classe et empêcher sa redéfinition",
          "Pour rendre la méthode abstraite",
          "Pour empêcher l'appel de méthodes polymorphiques",
          "Pour masquer les attributs"
        ],
        correct: 0,
        explanation: "Le schéma global est fixe, mais il appelle des méthodes polymorphiques (type de mécanisme, prix…) qui s'adaptent à chaque sous-classe."
      },
      {
        question: "Une copie de surface…",
        options: [
          "Duplique récursivement tous les objets",
          "Copie les références sans dupliquer les objets référencés",
          "Ne copie que les attributs primitifs",
          "Est interdite en Java"
        ],
        correct: 1,
        explanation: "Les attributs de type évolué des deux objets référencent alors les mêmes objets en mémoire. La copie profonde duplique tout, jusqu'au niveau le plus profond."
      },
      {
        question: "Pourquoi définir une méthode polymorphique copie() plutôt que de se contenter des constructeurs de copie ?",
        options: [
          "Parce que les constructeurs de copie sont interdits",
          "Parce que copie() ne prend jamais de paramètres",
          "Parce que les constructeurs ne sont pas polymorphiques : il faut préserver le type effectif des objets",
          "Parce que c'est plus rapide à l'exécution"
        ],
        correct: 2,
        explanation: "Si le mécanisme est un MecanismeDigital, le copier via un constructeur de Mecanisme perdrait les spécificités digitales. La méthode copie(), polymorphique, appelle le bon constructeur de copie."
      },
      {
        question: "La copie défensive consiste à…",
        options: [
          "Copier les objets passés en argument avant de les stocker dans un attribut",
          "Rendre tous les attributs publics",
          "Dupliquer le programme entier",
          "Utiliser systématiquement des références statiques"
        ],
        correct: 0,
        explanation: "Elle évite les failles d'encapsulation : sans copie, l'extérieur du programme pourrait modifier les objets internes d'une instance."
      }
    ]
  },
  {
    id: "final",
    title: "🎓 Examen final",
    description: "Un échantillon aléatoire de questions couvrant l'ensemble des 7 semaines.",
    sample: { from: ["s1", "s2", "s3", "s4", "s5", "s6", "s7"], perQuiz: 2 }
  }
];