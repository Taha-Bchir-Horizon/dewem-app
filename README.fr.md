# Formora

Formora est un concept de produit mobile-first dédié au fitness et au coaching.
Ce dépôt fournit les bases de son application web et de ses services partagés ;
les fonctionnalités du produit ne sont volontairement pas encore développées.

## Technologies

- **Espace de travail :** pnpm + Turborepo
- **Web :** Next.js App Router, React, TypeScript
- **Fondation UI :** Tailwind CSS et configuration compatible avec shadcn/ui
- **Backend :** Route Handlers et Server Actions de Next.js
- **Données et identité :** Supabase (PostgreSQL, Auth et Storage si nécessaire)
- **Validation :** Zod
- **Qualité :** ESLint, Prettier, TypeScript strict

## Organisation du dépôt

```text
apps/
  web/                 Application Next.js et futures fonctionnalités
packages/
  auth/                Helpers partagés de session et d'autorisation Supabase
  config/              Configurations partagées TypeScript, ESLint et Prettier
  database/            Clients Supabase, types de base de données et intégration
  ui/                  Utilitaires UI partagés et fondation shadcn/ui
  utils/               Petits utilitaires indépendants des frameworks
  validators/          Schémas de validation Zod réutilisables
supabase/
  migrations/          Modifications SQL versionnées pour le projet hébergé
docs/
  ARCHITECTURE-GUIDE.fr.md Guide d'architecture pour débutants
  SETUP.fr.md             Installation et configuration pour l'équipe
  TESTING-GUIDE.fr.md     Tests manuels et automatisés après l'installation
```

Les maquettes et aperçus visuels existants sont conservés dans le dossier
frère `HTML Tmeplate` et ne font pas partie de cet espace de travail.

## Prérequis

- Node.js 22.12 ou version ultérieure
- pnpm 10.33 ou version ultérieure
- Accès au projet Supabase de l'équipe pour les tâches d'intégration

## Démarrage

Installez les dépendances depuis la racine du dépôt :

```sh
pnpm install
```

Copiez `apps/web/.env.example` vers `apps/web/.env.local`, puis renseignez
l'URL du projet Supabase hébergé et sa clé publique anon/publishable. Ces
valeurs peuvent être utilisées côté navigateur et ne sont pas des identifiants
de service-role. L'application se connecte directement au projet Supabase
hébergé de l'équipe ; aucun Supabase local ni Docker n'est utilisé.

Démarrez l'application web :

```sh
pnpm dev
```

L'application est disponible à l'adresse
[http://localhost:3000](http://localhost:3000).

Les nouveaux membres de l'équipe peuvent commencer par le
[guide d'installation](docs/SETUP.fr.md), puis consulter le
[guide d'architecture](docs/ARCHITECTURE-GUIDE.fr.md) et le
[guide de test](docs/TESTING-GUIDE.fr.md).

La documentation interactive de l'API est disponible à
[http://localhost:3000/api-docs](http://localhost:3000/api-docs), et le
document OpenAPI 3.0 à
[http://localhost:3000/api/openapi.json](http://localhost:3000/api/openapi.json).
L'API contient un endpoint de disponibilité (`/api/health`) et un endpoint de
vérification de la connexion Supabase hébergée (`/api/health/supabase`).
Ajoutez les nouvelles opérations au document OpenAPI à mesure que les Route
Handlers sont créés ou modifiés.

## Commandes de l'espace de travail

| Commande            | Utilité                                                |
| ------------------- | ------------------------------------------------------ |
| `pnpm dev`          | Démarrer l'application Next.js en développement        |
| `pnpm build`        | Construire les packages et l'application avec Turbo    |
| `pnpm lint`         | Exécuter ESLint sur les packages                       |
| `pnpm typecheck`    | Vérifier les types TypeScript dans l'espace de travail |
| `pnpm format`       | Formater les fichiers avec Prettier                    |
| `pnpm format:check` | Vérifier le formatage sans modifier les fichiers       |

## Variables d'environnement et secrets

L'application web utilise actuellement uniquement `NEXT_PUBLIC_SUPABASE_URL`
et `NEXT_PUBLIC_SUPABASE_ANON_KEY`. La clé publique anon est prévue pour être
utilisée côté navigateur ; les futures tables applicatives devront être
protégées par des politiques Row Level Security (RLS). N'ajoutez jamais une
clé Supabase service-role à une variable `NEXT_PUBLIC_*` ni au code client.
Aucune clé service-role n'est nécessaire pour cette fondation.

## Périmètre et prochaines étapes

Ce dépôt contient une structure d'application et des bases d'intégration
partagées, et non les fonctionnalités métier de Formora. Les tables
spécifiques au produit, les politiques, les données initiales, les écrans
d'authentification, les tableaux de bord et les fonctionnalités PWA sont
volontairement reportés. Consultez le
[guide d'architecture](docs/ARCHITECTURE-GUIDE.fr.md) et le
[guide d'installation](docs/SETUP.fr.md) avant d'étendre l'espace de travail.
