<img src="assets/icon.svg" width="72" height="72" alt="Voyages Voyages">

# Voyages • Voyages

Application web (PWA) : cartes de réduction, voyages réservés, projets, billets et ajout de voyages.

## 🔒 Tout le contenu personnel est chiffré
- Dépôt public : aucun voyage, date, trajet, place, numéro de carte, référence, nom ou billet en clair, ni dans les fichiers, ni dans les messages d'enregistrement.
- Source privée, non versionnée : `private/vault_source.json` (`trips` = réservés, projets, archives ; `secrets` ; `docs`) et `private/docs/`.
- Après toute modification : `node scripts/build_vault.mjs`. Le script écrit seulement la version chiffrée (`assets/vault/`, AES-GCM 256, PBKDF2-SHA256 600 000 itérations) et change le numéro de version.
- Dans l'app : 🔒 en haut, mot de passe du coffre une seule fois par appareil.
- La page et le coffre chiffré restent disponibles hors connexion (`sw.js`).
- Dans les textes, `{{cle}}` renvoie à `secrets` et `vault:<id>` à un document.
