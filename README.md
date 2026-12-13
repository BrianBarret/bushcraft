# Sylva — Guide Bushcraft Hors Ligne (PWA)

Application compagnon de bushcraft **100 % hors ligne**, pensée pour le terrain (thème sombre OLED, mode vision nocturne rouge, interface utilisable avec des gants).

## Fonctionnalités incluses (V1 MVP)

- **Nœuds par situation visuelle** : 6 illustrations explicites (*2 arbres reliés par une corde*, *tarp coulissant sur ridgeline*, *hauban au piquet*, *boucle fixe*, *raccord de 2 cordes*, *brêlage de perches*) pour se projeter immédiatement + 12 nœuds essentiels avec schémas pas-à-pas animables.
- **Montage de Tarp** : 4 configurations illustrées (*A-Frame*, *Appentis / Lean-to*, *Pointe de diamant*, *Pyramide / Vent fort*) reliées directement aux fiches nœuds + checklist de sécurité de l'emplacement.
- **Feu (3 méthodes)** : *Firesteel*, *Briquet/Allumettes en milieu humide* et *Arc à feu primitif*, règle des 5 calibres de bois, 3 types de foyers et sécurité/extinction.
- **Pense-bête Terrain** : Eau (filtration & purification), Premiers secours + règle S.T.O.P., essences de bois utiles, checklists de sac persistantes (`localStorage`).
- **Carte vectorielle & Outils offline** : MapLibre GL JS (tuiles vectorielles OpenFreeMap mises en cache automatiquement par le Service Worker + mode Grille 100 % Offline + chargement d'archives locales `.pmtiles`), waypoints retour au camp (distance & cap), éphéméride solaire/lunaire 100 % hors ligne, coordonnées DMS et balise SOS Morse.
- **Mode Vision Nocturne** : bascule instantanée rouge sur noir OLED (y compris sur la carte et les schémas).

## Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvre `http://localhost:5173` (ou l'adresse réseau affichée sur ton téléphone connecté au même Wi-Fi pour l'installer en PWA).

## Compiler pour la production (PWA)

```bash
npm run build
npm run preview
```

## Utiliser une carte vectorielle 100 % hors ligne (`.pmtiles`)

Tu peux télécharger un extrait régional `.pmtiles` (ex. depuis Protomaps / Geofabrik) sur ton téléphone ou PC, puis cliquer sur **« Ouvrir .pmtiles »** dans l'onglet **Carte** pour l'afficher sans aucune connexion réseau.
