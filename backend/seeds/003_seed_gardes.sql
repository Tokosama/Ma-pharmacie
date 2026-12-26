-- Script d'insertion des pharmacies de garde (du 23/12/2026 au 29/12/2026)
SET client_encoding = 'UTF8';
BEGIN;

-- img1: ZINVIE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Zinvié'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: SAINTE MARIE ELISE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Sainte Marie Élise'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: FIFAMÈ
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Fifamè'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: CARREFOUR GNINNIN
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Carrefour Gninnin'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: CITÉ ARCONVILLE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Cité Arconville'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: DU LAC
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Du Lac'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: ZOUNDJA SATELLITE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Zoundja Satellite'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: SEDAMI
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Sédami'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: SAINT ANTOINE DE PADOUE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Saint Antoine De Padou'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: GRACE DIVINE DE OUEDO
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Les Grâces Divines De Ouédo'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: EMMANUEL
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Emmanuel Calavi'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: FLEUVE DE VIE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Fleuve De Vie'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: PRINCIPALE DE HOUETO
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Principale De Houéto'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: CENTRALE MARIAGLETA 2
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Centrale De Maria-Gléta 2'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: SAINT-ABEL DE TANKPE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Saint Abel De Tankpè'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: LA ROSE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'La Rose'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: SAINT PAUL
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Saint Paul'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: GODOMEY-FIGNONHOU
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Godomey Fignonhou'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: GODOMEY PK14
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Godomey Pk 14'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: DEKOUNGBE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Dékoungbé'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: DEO-GRATIAS
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Déo-Gratias'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: MAGNIFICAT
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Magnificat'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img1: HEVIE SARL
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Hêvié Sarl'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img2: ADETONA LOMNAVA
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Adétona Lom''Nava'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img2: AVOTROU
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Avotrou'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img2: DE L'ABATTOIR
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'De L''Abattoir'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img2: DE L'AIGLE ROYAL
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'De L''Aigle Royal'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img2: GRATIAS MINONTCHOU
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Gratias Minontchou'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img2: HOUNCHEDE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Hounchédé'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img2: L'IMMACULEE DE ADOGLETA
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'L''Immaculée D''Adogléta'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img2: LA BENINOISE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'La Béninoise'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img2: LA DESTINEE SENADE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'La Destinée Sènadé'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img2: SAINT MARTIN
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Saint Martin'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img2: SAINT RAPHAËL DU NOUVEAU PONT
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Saint Raphaël Du Nouveau Pont'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img2: SEGBEYA
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Ségbéya'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img2: SILOE DEGAKON
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Siloé Dégakon'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img2: YENAWA
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Yénawa'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img2: CRISTAL SANTE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Cristal Santé'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img2: FIDJROSSE PLAGE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Fidjrossè Plage'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img2: NOUVELLE PHARMACIE SAINTE VICTOIRE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Sainte Victoire Ex Agla'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img2: SAINT ETIENNE D'AGLA
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Saint Étienne D''Agla'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img3: AKOSSOMBO
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Akossombo'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img3: LE TAMAYA
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Le Tamaya'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img3: NOUVELLE PHARMACIE AGONTINKON ADJIBADE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Nouvelle Pharmacie Agontinkon-Adjibadé'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img3: NOUVELLE PHARMACIE FIFADJI
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Nouvelle Pharmacie Fifadji'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img3: NOUVELLE PHARMACIE MENONTIN
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Nouvelle Pharmacie Mènontin'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img3: OLADJOUAN
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Oladjiouan'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img3: RENOUVEAU
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Renouveau'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img3: SAINTETE A L'ETERNEL
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Sainteté À L''Éternel'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img3: AÏDJEDO
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Aidjèdo'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img3: DE L'ESPERANCE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'De L''Espérance'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img3: JERICHO
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Jéricho'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img3: MAHUTON (EX NOUVELLE)
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Mahuton (Ex Nouvelle)'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img3: CADJEHOUN EX VODJE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Cadjehoun Ex Vodjé'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img3: SAINT LOUIS
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Saint Louis'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img3: MATHYS
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Mathys'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img4: LE ROCHER
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Le Rocher'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img4: NOUVELLE PHARMACIE SAINT MICHEL
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Nouvelle Pharmacie Saint Michel'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img4: SAINT JOSEPH
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Saint Joseph'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img4: VIE ET SANTE
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Vie Et Santé'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img4: DU ROND POINT
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Du Rond Point'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img4: ZONGO
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Zongo Cotonou'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img4: ZONGO NIMA
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Zongo-Nima'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img4: AMEN
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Amen'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

-- img4: LE CONSEIL BAR TITO
INSERT INTO garde (pharmacie_id, semaine_debut, semaine_fin)
VALUES ((SELECT id FROM pharmacie WHERE nom = 'Le Conseil'), '2026-12-23 08:00:00+01', '2026-12-29 07:59:59+01');

COMMIT;