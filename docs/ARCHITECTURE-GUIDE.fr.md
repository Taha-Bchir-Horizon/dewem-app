# Architecture de Formora : guide pour débutants

Ce guide explique comment les principales parties de Formora s'articulent,
sans supposer de connaissances préalables sur les monorepos, Next.js ou
Supabase. Pour installer le projet, commencez par le
[guide d'installation](./SETUP.fr.md).

## En bref

Formora est un dépôt unique qui contient une application web et du code
réutilisable. L'application web est construite avec Next.js. Elle peut
afficher les pages dans le navigateur et exécuter du code côté serveur ; à ce
stade, il n'est donc pas nécessaire d'avoir une application backend séparée.
Supabase est un service hébergé que l'application pourra utiliser pour
l'authentification, PostgreSQL et le stockage de fichiers lorsque ces
fonctionnalités seront développées.

```mermaid
flowchart LR
    Person[Équipe ou utilisateur] --> Browser[Navigateur]
    Browser --> Web[apps/web<br/>Pages et interface Next.js]
    Web --> Server[Serveur Next.js<br/>Route Handlers et Server Actions]
    Server --> Shared[Packages partagés<br/>auth, database, validators, utils]
    Shared --> Supabase[Supabase hébergé<br/>Auth et PostgreSQL]
    Web --> UI[packages/ui<br/>Fondation UI partagée]
```

Le diagramme montre les limites prévues entre les composants. Toutes les
fonctionnalités et tous les flux de données ne sont pas encore implémentés.

## Que signifie « monorepo » ?

Un **monorepo** est un dépôt Git unique qui contient plusieurs applications
et packages associés. Formora utilise les **workspaces pnpm** pour installer
et relier ces éléments, et **Turborepo** pour exécuter des commandes comme
les vérifications de code, de types et de build sur l'ensemble du dépôt.

Cela permet à l'équipe de gérer l'application et le code partagé au même
endroit, sans recopier les mêmes fonctionnalités dans plusieurs dossiers.
Cela ne signifie pas que chaque dossier est une application : `apps/web` est
l'application web déployable, tandis que `packages/*` contient du code qu'elle
peut réutiliser.

## Les dossiers principaux

```text
apps/
  web/                 Site Formora et endpoints serveur
packages/
  auth/                Helpers partagés pour l'identité Supabase
  config/              Configurations TypeScript, ESLint et Prettier
  database/            Clients Supabase et types de base de données
  ui/                  Utilitaires UI partagés et fondation de composants
  utils/               Petits utilitaires généraux
  validators/          Schémas de validation Zod réutilisables
supabase/
  migrations/          Modifications SQL relues pour Supabase hébergé
docs/                  Guides d'installation, d'architecture et de test
```

### `apps/web` : l'application web

C'est le site que les utilisateurs ouvrent dans leur navigateur. Il utilise
Next.js App Router, qui organise les pages et les endpoints HTTP en fichiers
et en dossiers.

- Les fichiers de page affichent les différentes routes du site.
- Les **Route Handlers** implémentent des endpoints HTTP, comme les
  vérifications de disponibilité.
- Les **Server Actions** sont des fonctions côté serveur appelées par
  l'interface web pour les opérations qui n'ont pas besoin d'être une API HTTP
  publique.
- À mesure que le produit grandit, le code des fonctionnalités peut être
  organisé sous `apps/web/src/features/<fonctionnalite>`.

L'application gère également sa présentation : composants React, styles
Tailwind et mise en page. Les composants partagés vont dans `packages/ui`
lorsqu'ils sont réellement réutilisés.

### `packages/` : le code réutilisé par l'application

Chaque package a une responsabilité :

- `auth` fournit des helpers communs pour identifier un utilisateur connecté
  à Supabase. Connaître l'identité d'une personne ne signifie pas qu'elle a
  automatiquement le droit d'accéder à une ressource donnée.
- `database` crée les clients Supabase typés et contient les types de la base
  de données. Le client navigateur n'utilise que l'URL publique du projet et
  la clé anon/publishable.
- `validators` contient des schémas Zod pour vérifier la forme des données
  reçues. La validation ne remplace pas l'autorisation.
- `ui` et `utils` contiennent des éléments réutilisables de présentation et
  des utilitaires généraux.
- `config` centralise les paramètres des outils afin de les garder cohérents.

Les packages partagés peuvent être utilisés par l'application, mais ne
devraient pas importer des fonctionnalités propres à `apps/web`. Cela garde
les dépendances dans une direction facile à comprendre.

### `supabase/migrations` : historique des changements de base de données

Ce projet ne possède pas de stack Supabase locale. Les changements SQL sont
conservés sous forme de fichiers relus dans `supabase/migrations/`, puis
appliqués au projet hébergé via l'éditeur SQL du tableau de bord Supabase.
Gardez ces fichiers et la base hébergée synchronisés ; ne faites pas de
modifications non documentées uniquement dans le tableau de bord.

La fondation actuelle ne contient aucune table métier Formora, donnée initiale
ni politique Row Level Security.

## Comment une future requête devrait circuler

Par exemple, lorsqu'une future fonctionnalité enverra un formulaire pour
enregistrer des données :

1. Le navigateur envoie la requête à un Route Handler ou appelle une Server
   Action dans `apps/web`.
2. Le serveur vérifie les données avec un schéma Zod, généralement dans
   `packages/validators`.
3. Le serveur identifie l'utilisateur connecté avec les helpers partagés
   d'authentification et de base de données.
4. Le serveur vérifie que cet utilisateur est autorisé à effectuer l'opération.
5. L'opération lit ou écrit les données dans le projet Supabase hébergé.
6. L'application renvoie un résultat sûr au navigateur.

Il s'agit du modèle prévu, pas d'une fonctionnalité déjà développée. Lorsque
les tables métier seront créées, ajoutez des politiques Row Level Security
(RLS) dans Supabase comme couche de contrôle d'accès supplémentaire au niveau
de la base de données.

## Supabase hébergé et identifiants

L'application locale de chaque développeur peut se connecter au projet de
développement Supabase hébergé et partagé par l'équipe. L'URL du projet et la
clé publique anon/publishable sont configurées dans le fichier
`apps/web/.env.local` de chaque développeur, ignoré par Git. La production
devrait utiliser un projet Supabase séparé, dont les valeurs sont définies
dans les variables d'environnement de la plateforme d'hébergement.

La clé publique est conçue pour la configuration du client ; elle ne donne pas
un accès automatique à toutes les données. Les politiques RLS doivent protéger
les données applicatives. Ne placez jamais une clé Supabase `service_role` ou
secrète dans une variable `NEXT_PUBLIC_*`, dans le code navigateur ou dans un
fichier versionné.

## Pourquoi une seule application plutôt qu'une API séparée ?

Next.js peut servir à la fois le site web et ses endpoints backend. Pour le
périmètre actuel, `apps/web` est plus simple qu'un service API séparé : une
seule application peut servir les pages, les Route Handlers et les Server
Actions, tandis que les responsabilités partagées restent dans les packages.

Un backend distinct pourra être envisagé si l'équipe a un besoin concret de
déploiement, de mise à l'échelle ou d'environnement d'exécution indépendant,
ou si d'autres clients doivent consommer l'API. Ce n'est pas nécessaire pour
la fondation actuelle.

## Ce qui reste volontairement à développer

La fondation prépare les évolutions futures sans implémenter les fonctionnalités
du produit. Les éléments suivants restent à concevoir et à développer :

- Écrans d'inscription, de connexion et de gestion de compte
- Tables Formora, politiques et données initiales
- Tableaux de bord et parcours fitness/coaching
- Buckets de stockage de fichiers et règles d'accès
- Manifest PWA, service worker, mode hors ligne et expérience d'installation
- Application mobile native, si le produit en a besoin

## Pour continuer

- Suivez le [guide d'installation](./SETUP.fr.md) pour configurer le projet.
- Suivez le [guide de test](./TESTING-GUIDE.fr.md) après l'installation.
- Consultez le [README à la racine](../README.fr.md) pour les commandes et le
  périmètre du projet.
