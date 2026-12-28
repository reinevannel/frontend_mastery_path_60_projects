# 🔥 01 · Compteur de clics

### 🚀 Frontend Mastery Path | Niveau 01 · Débutant

Un compteur de clics interactif conçu pour explorer les fondamentaux de JavaScript, la manipulation du DOM et la création d'interfaces réagissant aux actions de l'utilisateur.

Ce projet marque le début de mon parcours **Frontend Mastery Path**, une collection de 60 projets progressifs destinés à approfondir mes compétences en développement front-end à travers la pratique et l'expérimentation.

---

## ✦ 📋 Présentation du projet

Le compteur de clics introduit l'un des principes fondamentaux du développement web interactif : la mise à jour d'une interface en réponse aux actions de l'utilisateur.

Bien que volontairement simple, cet exercice permet de comprendre comment HTML, CSS et JavaScript fonctionnent ensemble pour créer des expériences numériques dynamiques.

L'accent est mis sur la compréhension du code, la gestion de l'état de l'application et la conception d'une interface claire, intuitive et agréable à utiliser.

## ✦ 🎯 Objectifs du projet

- Comprendre les relations entre HTML, CSS et JavaScript.
- Apprendre à sélectionner et manipuler les éléments du DOM.
- Mettre en place des interactions déclenchées par des événements.
- Gérer et modifier des valeurs numériques.
- Actualiser dynamiquement une interface sans recharger la page.
- Appliquer les principes fondamentaux de l'UX/UI à une interface fonctionnelle.

## ✦ ⚡ Fonctionnalités principales

Le projet repose sur un compteur interactif dont la valeur évolue en fonction des actions de l'utilisateur.

Trois opérations fondamentales sont explorées :

- ➕ **Incrémentation :** augmenter la valeur du compteur.
- ➖ **Décrémentation :** diminuer la valeur du compteur.
- 🔄 **Réinitialisation :** restaurer la valeur initiale du compteur.

Ces interactions constituent une première approche des fonctions JavaScript, des écouteurs d'événements et de la mise à jour dynamique du contenu.

## ✦ 🛠️ Technologies utilisées

| Technologie | Utilisation |
|-------------|-------------|
| 🌐 HTML5 | Structure sémantique de l'interface |
| 🎨 CSS3 | Mise en page et identité visuelle |
| ⚡ JavaScript | Logique du compteur et interactivité |

---

## ✦ 🚀 Lancement en local

Ce projet est développé avec HTML, CSS et JavaScript natifs, sans framework ni dépendances propres à l'application.

Il peut être ouvert directement dans un navigateur. Pour bénéficier d'un environnement de développement local, il est également possible d'utiliser un serveur HTTP avec Node.js et npm.

### 01. 📥 Cloner le dépôt

Ouvrez PowerShell ou le terminal intégré de Visual Studio Code, puis clonez le dépôt GitHub :

```powershell
git clone https://github.com/reinevannel/frontend_mastery_path_60_projects.git
```

### 02. 📂 Accéder au dossier du projet

Depuis le répertoire dans lequel le dépôt a été cloné :

```powershell
cd .\frontend_mastery_path_60_projects\01-beginner\01-compteur-clics
```

Si le dépôt est déjà ouvert à sa racine dans Visual Studio Code :

```powershell
cd .\01-beginner\01-compteur-clics
```

### 03. 🔍 Vérifier Node.js et npm

Vérifiez que Node.js est installé :

```powershell
node --version
```

Puis vérifiez la disponibilité de npm :

```powershell
npm.cmd --version
```

Ces commandes doivent afficher les versions installées.

### 04. 🌐 Démarrer le serveur local

Dans le terminal PowerShell, exécutez :

```powershell
npm.cmd exec --yes --package=serve -- serve .
```

Cette commande permet de démarrer un serveur HTTP local sans créer de fichier `package.json` ni installer de dépendances directement dans le projet.

Une fois le serveur démarré, ouvrez l'adresse indiquée dans le terminal.

L'adresse utilisée par défaut est généralement :

http://localhost:3000

L'application est alors accessible dans votre navigateur et vous pouvez interagir avec le compteur.

### 05. 🛡️ Résoudre une éventuelle erreur de sécurité PowerShell

Sous Windows, PowerShell peut empêcher l'exécution de certaines commandes npm en raison de sa politique de sécurité.

Le message suivant peut notamment apparaître :

```text
npm.ps1 cannot be loaded because running scripts
is disabled on this system.
```

Cette erreur survient lorsque PowerShell tente d'exécuter le script `npm.ps1`.

**Solution recommandée :**

Utilisez directement l'exécutable Windows de npm :

```powershell
npm.cmd exec --yes --package=serve -- serve .
```

Cette méthode permet d'exécuter npm sans modifier la politique de sécurité de PowerShell.

**Solution alternative facultative :**

Si vous souhaitez autoriser l'exécution des scripts locaux pour votre compte Windows, vous pouvez utiliser :

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Cette modification n'est pas nécessaire pour lancer le projet avec `npm.cmd`. Elle doit uniquement être effectuée si vous en comprenez les implications et êtes autorisé à modifier les paramètres de votre système.

### 06. 🛑 Arrêter le serveur

Pour interrompre le serveur local, retournez dans le terminal PowerShell et utilisez :

`Ctrl + C`

### 07. 📁 Explorer les fichiers du projet

L'application repose sur quatre fichiers principaux :

```text
01-compteur-clics/
├── index.html      # Structure HTML de l'interface
├── style.css       # Styles et mise en page
├── script.js       # Logique du compteur et interactions
└── favicon.svg     # Icône de l'application
```

Ces fichiers peuvent être modifiés pour expérimenter différentes approches, personnaliser l'interface et observer les effets des changements apportés au code.

---

## ✦ 🧠 Compétences explorées

Ce premier projet permet d'aborder plusieurs notions essentielles du développement front-end.

### 01. 💻 Fondamentaux de JavaScript

Manipulation des variables, des fonctions et des opérations arithmétiques simples afin de gérer et modifier des valeurs numériques.

### 02. 🧩 Manipulation du DOM

Sélection des éléments HTML et actualisation dynamique de leur contenu à partir de JavaScript.

### 03. 🖱️ Gestion des événements

Association des interactions utilisateur à des fonctions JavaScript grâce aux écouteurs d'événements.

### 04. 🔢 Gestion de l'état

Conservation de la valeur du compteur et synchronisation de son affichage avec l'état actuel de l'application.

### 05. 🎨 Conception d'interface

Exploration de la hiérarchie visuelle, des états des boutons, des espacements, de la typographie et des retours visuels associés aux interactions.

---

## ✦ 🏗️ Démarche de développement

Le projet s'inscrit dans une démarche progressive, organisée autour de cinq étapes complémentaires.

**01. 🧱 Structuration**  
Créer les éléments HTML nécessaires au fonctionnement de l'interface.

**02. 🎨 Mise en forme**  
Concevoir une présentation claire, équilibrée et adaptée aux différents formats d'écran.

**03. ⚙️ Programmation**  
Développer les fonctions JavaScript responsables de la gestion du compteur.

**04. 🖱️ Interactivité**  
Associer les commandes de l'interface aux fonctions correspondantes.

**05. 🧪 Vérification**  
Tester les interactions et s'assurer que le compteur réagit correctement aux actions de l'utilisateur.

---

## ✦ 💡 Enseignements du projet

Ce premier exercice vise à renforcer la compréhension des relations entre la logique d'une application et le comportement de son interface.

Il constitue une base pour aborder progressivement des notions plus avancées, notamment les structures conditionnelles, les composants dynamiques et la gestion d'interactions plus complexes.

Au-delà de la fonctionnalité elle-même, ce projet représente une première occasion de mettre en pratique une démarche associant programmation, conception visuelle et attention portée à l'expérience utilisateur.

---

## ✦ 🌱 À propos de Frontend Mastery Path

**Frontend Mastery Path** est une collection personnelle de 60 projets de développement web, organisés selon une progression de difficulté.

Ce parcours a pour objectif de développer une expérience pratique en HTML, CSS, JavaScript et dans les technologies modernes du front-end, tout en intégrant mon intérêt pour le design UX/UI.

Chaque projet introduit de nouveaux défis et constitue une occasion d'expérimenter différentes approches, d'approfondir mes connaissances et de documenter mon évolution.

L'ensemble forme un parcours d'apprentissage évolutif, dans lequel chaque réalisation contribue à construire des compétences techniques plus solides et une meilleure compréhension des interfaces numériques.

---

### 👩‍💻 Conception & développement

**Angélique M. R. Vannel**  
Designer UX/UI & Développeuse front-end  
Fondatrice de **ReineVannel Studio**

🌐 [Portfolio](https://reinevannel.com) · 💻 [GitHub](https://github.com/reinevannel) · 💼 [LinkedIn](https://www.linkedin.com/in/reine-vannel-a01934438/)

---

*🚀 Frontend Mastery Path · Une collection de 60 projets progressifs*
