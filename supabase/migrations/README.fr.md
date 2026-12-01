# Migrations de base de données

Ajoutez ici des migrations SQL relues et horodatées lorsque le schéma du
produit sera défini. La fondation initiale ne comprend aucune table métier ni
donnée initiale.

Appliquez les migrations approuvées au projet hébergé de l'équipe via l'éditeur
SQL du tableau de bord Supabase. Chaque modification appliquée doit être
représentée par son fichier de migration versionné ; ne faites pas de
modifications non documentées uniquement dans le tableau de bord.

Mettez à jour `packages/database/src/database.types.ts` lorsque des tables
applicatives seront ajoutées. Ce projet n'utilise ni génération de types avec
la CLI Supabase ni stack Supabase locale.
