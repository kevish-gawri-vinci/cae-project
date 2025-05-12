-- Insert the roles in table role
INSERT INTO roles(role)
VALUES ('customer'),
       ('manager'),
       ('producer'),
       ('volunteer')ON CONFLICT DO NOTHING;


-- Insert the possible status in batch_status
INSERT INTO batch_status(status)
VALUES ('proposed'),
       ('refused'),
       ('accepted'),
       ('available'),
       ('sold_out')ON CONFLICT DO NOTHING;

-- Insert all the units of a product.
INSERT INTO units(unit)
VALUES ('kg'),
       ('l'),
       ('pc') ON CONFLICT DO NOTHING;

-- Insert the product types in the product_type table
INSERT INTO product_types(type)
VALUES ('vegetable'),
       ('dairy'),
       ('fruit'),
       ('bakery'),
       ('meat'),
       ('drink'),
       ('other') ON CONFLICT DO NOTHING;

-- Insert the reservation status.
INSERT INTO reservation_status(status)
VALUES ('created'),
    ('canceled'),
    ('retrieved'),
    ('abandoned') ON CONFLICT DO NOTHING;

-- Insert default users
INSERT INTO users(address, email, first_name, inscription_date, last_name, password, phone_number, title, role)
VALUES ('Aucune addresse enregistrée.', 'customer@terroir.com', 'Client', '2025-04-03', 'Client', '$2a$12$yzBgPzeKg9vbyy7dKb/yo.KmvIDQYTvKW8lm1UNvQiAbX3i/GqVny', '+32456987563', 'none', 'customer'),
       ('Aucune addresse enregistrée.', 'producer@terroir.com', 'Producteur', '2025-04-03', 'Producteur', '$2a$12$yzBgPzeKg9vbyy7dKb/yo.KmvIDQYTvKW8lm1UNvQiAbX3i/GqVny', '+32456987563', 'none', 'producer'),
       ('Aucune addresse enregistrée.', 'manager@terroir.com', 'Gestionnaire', '2025-04-03', 'Gestionnaire', '$2a$12$yzBgPzeKg9vbyy7dKb/yo.KmvIDQYTvKW8lm1UNvQiAbX3i/GqVny', '+32456987563', 'none', 'manager'),
       ('Aucune addresse enregistrée.', 'volunteer@terroir.com', 'Compte', '2025-04-03', 'Client', '$2a$12$yzBgPzeKg9vbyy7dKb/yo.KmvIDQYTvKW8lm1UNvQiAbX3i/GqVny', '+32456987563', 'none', 'volunteer');

INSERT INTO managers(user_id, created_by)
VALUES (3, 3);

INSERT INTO producers(user_id, company)
VALUES (2, 'Terroir & Cie');

 

-- Insert products
INSERT INTO products(description, name, type, unit)
VALUES
-- Vegetables
('Carottes fraîches bio', 'Carottes', 1, 'kg'),
('Pommes de terre lavées', 'Pommes de terre', 1, 'kg'),
('Épinards en sachet', 'Épinards', 1, 'kg'),
('Bon goût, idéale aussi pour la friture', 'Pommes de terre Frieslander', 1, 'kg'),
('Variété à chair jaune, ferme et très savoureuse', 'Pommes de terre Nicolas', 1, 'kg'),
('Se vend à la pièce, 500gr', 'Brocoli', 1, 'pc'),
('Texture craquante et goût prononcé', 'Chou-fleur d’Erfurt Boule de Neige', 1, 'pc'),
('Chou-fleur à la surprenante couleur violette', 'Chou-fleur Violet de Sicile', 1, 'pc'),


-- Dairy
( 'Lait entier de ferme', 'Lait entier', 2, 'l'),
( 'Yaourt nature brassé', 'Yaourt nature', 2, 'pc'),
( 'Fromage de chèvre affiné', 'Fromage de chèvre', 2, 'kg'),
('Fromage à pâte molle à croûte lavée, obtenu à partir de lait de vache cru ou pasteurisé', 'Fromage de Herve', 2, 'pc'),
('Fromage produit à base de lait cru. La croûte blanche est saupoudrée de charbon végétal salé et la pâte est onctueuse. Se vend par pièces de 100gr', 'Fromage de chèvre le Charpeau', 2, 'pc'),

-- Fruits
('Pommes rouges croquantes', 'Pommes rouges', 3, 'kg'),
('Pommes vertes acidulées', 'Pommes vertes', 3, 'kg'),
('Pommes mélange variétés', 'Pommes mix', 3, 'kg'),
( 'Bananes mûres', 'Bananes', 3, 'kg'),
( 'Fraises de saison', 'Fraises', 3, 'kg'),
('Pomme à chair ferme et à la saveur douce et délicate', 'Pomme Golden', 3, 'kg'),
('Pomme à chair ferme, croquante et au goût acidulé', 'Pomme Granny Smith', 3, 'kg'),
('Pomme très sucrée et peu acidulée', 'Pomme Jonagold', 3, 'kg'),


-- Bakery (type_id = 4)
('Pain de campagne tranché', 'Pain de campagne',4,  'pc'),
('Baguette tradition', 'Baguette', 4, 'pc'),

-- Meat (type_id = 5)
('Steak haché 15% MG', 'Steak haché', 5, 'kg'),
('Escalopes de poulet', 'Escalopes de poulet', 5, 'kg'),

-- Drink (type_id = 6)
('Jus d’orange pur jus', 'Jus d’orange', 6, 'l'),
('Bouteille d’eau minérale', 'Eau minérale', 6, 'l'),
('Limonade artisanale', 'Limonade', 6, 'l'),

-- Other
( 'Œufs plein air x6', 'Œufs', 7, 'pc'),
( 'Riz basmati', 'Riz', 7, 'kg'),
( 'Pâtes complètes', 'Pâtes complètes', 7, 'kg'),
( 'Sel de mer', 'Sel', 7, 'kg'),



-- Demo (Vegetables = 1)
('Haricots extra-fins d''un beau pourpre foncé', 'Haricot Mistik', 1, 'kg'),
('Carotte long et souple venu de inde', 'Carotte Flakkée', 1, 'kg'),
('Chou-fleur cultive en Italy', 'Chou-fleur cheddar', 1, 'kg');


-- Insert photos
INSERT INTO photos(product, url)
VALUES
    ( 14, 'https://projetcaegroup04.blob.core.windows.net/dev/d8ba787a-4272-4423-802d-050248e1ca57'),
    ( 15, 'https://projetcaegroup04.blob.core.windows.net/dev/e695a85a-3a89-49ff-a444-dab804980b96'),
    ( 16, 'https://projetcaegroup04.blob.core.windows.net/dev/pommes-multis.jpg'),
    ( 14, 'https://projetcaegroup04.blob.core.windows.net/dev/pexels-pixabay-209439.jpg'),
    -- potetos
    (2, 'https://projetcaegroup04.blob.core.windows.net/dev/potatoes.jpg'),
    (3, 'https://projetcaegroup04.blob.core.windows.net/dev/spinach.jpg'),
    (4, 'https://projetcaegroup04.blob.core.windows.net/dev/potatoes-frieslander.jpg'),
    (5, 'https://projetcaegroup04.blob.core.windows.net/dev/potato-nicola.jpeg'),
    (6, 'https://projetcaegroup04.blob.core.windows.net/dev/broccoli.jpg'),
    (7, 'https://projetcaegroup04.blob.core.windows.net/dev/chou-fleur-erfurt.jpg'),
    (8, 'https://projetcaegroup04.blob.core.windows.net/dev/chou-fleur-sicile.jpg'),
    (9, 'https://projetcaegroup04.blob.core.windows.net/dev/milk.jpg'),
    (10, 'https://projetcaegroup04.blob.core.windows.net/dev/yogurt.jpg'),
    (11, 'https://projetcaegroup04.blob.core.windows.net/dev/sheep-cheese.jpg'),
    (12, 'https://projetcaegroup04.blob.core.windows.net/dev/Fromage-de-herve.jpg'),
    (13, 'https://projetcaegroup04.blob.core.windows.net/dev/cheese-charpeau.jpg'),
    (17, 'https://projetcaegroup04.blob.core.windows.net/dev/bananas-1642706_1280.jpg'),
    (18, 'https://projetcaegroup04.blob.core.windows.net/dev/strawberry-3449461_1280.jpg'),
    (19, 'https://projetcaegroup04.blob.core.windows.net/dev/apples-3433812_1280.jpg'),
    (22, 'https://projetcaegroup04.blob.core.windows.net/dev/bread.jpg'),
    (23,'https://projetcaegroup04.blob.core.windows.net/dev/bread-1761197_1280.jpg' ),
    (24, 'https://projetcaegroup04.blob.core.windows.net/dev/tartare-steak-1273085_1280.jpg'),
    (25, 'https://projetcaegroup04.blob.core.windows.net/dev/chicken-4055653_1280.jpg'),
    (26, 'https://projetcaegroup04.blob.core.windows.net/dev/orange-juice-4896003_1280.jpg'),
    (27, 'https://projetcaegroup04.blob.core.windows.net/dev/water.jpg'),
    (29, 'https://projetcaegroup04.blob.core.windows.net/dev/eggsjpg.jpg'),
    (30,'https://projetcaegroup04.blob.core.windows.net/dev/rice.jpg' ),
    (31, 'https://projetcaegroup04.blob.core.windows.net/dev/pasta-2093_1280.jpg'),
    (32, 'https://projetcaegroup04.blob.core.windows.net/dev/salt-6728600_1280.jpg'),

    -- haricot
    ( 33, 'https://projetcaegroup04.blob.core.windows.net/dev/images.jpeg'),
    -- carotte
    (1, 'https://projetcaegroup04.blob.core.windows.net/dev/carrot-1077298_640.jpg'),
    (34, 'https://projetcaegroup04.blob.core.windows.net/dev/carrot-1077298_640.jpg'),
    --chou-fleur
    (35,'https://projetcaegroup04.blob.core.windows.net/dev/cauliflower-1465732_1280.jpg'),
    --limonade
    (28, 'https://projetcaegroup04.blob.core.windows.net/dev/8f465766-5d02-45ed-9c85-bfaa86358122');

-- Insert batches with explicit IDs
INSERT INTO batches(product, producer, photo, status, unit_price, availability_date, delivery_date, available_quantity, sold_quantity, reserved_quantity)
VALUES
    ( 1, 2, 1, 'proposed', 2.5, '2025-04-15', NULL, 100, 0, 0),
    ( 4, 2, 3, 'accepted', 1.2, '2025-04-12', '2025-04-14', 200, 0, 0),
    ( 7, 2, 10, 'available', 3.0, '2025-04-10', NULL, 150, 30, 10),
    ( 10, 2, 13, 'refused', 2.8, '2025-04-18', NULL, 80, 0, 0),
    ( 23, 2, 21, 'sold_out', 1.1, '2025-03-30', '2025-04-05', 0, 100, 0),
    ( 20, 2, 3, 'available', 1.0, '2025-04-09', NULL, 300, 20, 15),
    ( 6, 2, 9, 'accepted', 5.4, '2025-04-11', '2025-04-13', 50, 0, 0),
    ( 17, 2, 17, 'proposed', 0.6, '2025-04-20', NULL, 400, 0, 0),
    ( 22, 2, 20, 'sold_out', 0.9, '2025-04-14', NULL, 0, 120, 4),
    -- chou fleur
    ( 35, 2, 33, 'available', 2.2, '2025-04-08', '2025-04-13', 100, 40, 10);

-- INSERT reservations
INSERT INTO reservations(customer, status, reservation_date, retrieval_date, total_price)
VALUES
    (1, 'created', '2025-04-18', '2025-04-22', 11.8),
    (1, 'canceled', '2025-04-17', '2025-04-21', 12.0),
    (1, 'retrieved', '2025-04-16', '2025-04-20', 22.0),
    (1, 'abandoned', '2025-04-15', '2025-04-19', 30.0),
    (1, 'created', '2025-04-15', '2025-04-19', 2.2),
    (1, 'created', '2025-04-15', '2025-04-19', 2.2);


-- INSERT product_reservation
-- Reservation 1 (created) : 3.0 + 2.2 = 5.2
INSERT INTO product_reservation(reservation_id, batch_id, quantity, price)
VALUES
    (1, 3, 1, 3.0),
    (1, 10, 4, (8.8));

-- Reservation 2 (canceled) : 3.0
INSERT INTO product_reservation(reservation_id, batch_id, quantity, price)
VALUES
    (2, 3, 4, 12.0);

-- Reservation 3 (retrieved) : 2.2
INSERT INTO product_reservation(reservation_id, batch_id, quantity, price)
VALUES
    (3, 10, 10, 22.0);

-- Reservation 4 (paid) : 3.0 + 3.0 = 6.0
INSERT INTO product_reservation(reservation_id, batch_id, quantity, price)
VALUES
    (4, 3, 6, 18.0),
    (4, 6, 4, 12.0);

INSERT INTO product_reservation(reservation_id, batch_id, quantity, price)
VALUES
    (5, 5, 2, 2.2);

INSERT INTO product_reservation(reservation_id, batch_id, quantity, price)
VALUES
    (6, 9, 4, 3.6);

INSERT INTO users(address, email, first_name, inscription_date, last_name, password, phone_number, title, role)
VALUES
    ('Rue de roger 13, 4000 Liège', 'roger.maerckx@prod1.com', 'Roger', '2025-04-03', 'Maerckx', '$2a$12$yzBgPzeKg9vbyy7dKb/yo.KmvIDQYTvKW8lm1UNvQiAbX3i/GqVny', '+32456987563', 'none', 'producer'),
    ('Rue de amandine 13, 4000 Liège', 'amandine.tasset@prod1.com', 'Amandine', '2025-04-03', 'Tasset', '$2a$12$yzBgPzeKg9vbyy7dKb/yo.KmvIDQYTvKW8lm1UNvQiAbX3i/GqVny', '+32456987563', 'none', 'producer'),
    ('Rue de manuel 13, 4000 Liège', 'manu.dubois@prod1.com', 'Manu', '2025-04-03', 'Dubois', '$2a$12$yzBgPzeKg9vbyy7dKb/yo.KmvIDQYTvKW8lm1UNvQiAbX3i/GqVny', '+32456987563', 'none', 'manager'),
    ('Rue de suzanne 13, 4000 Liège', 'suzanne.droity@prod1.com', 'Suzanne', '2025-04-03', 'Droity', '$2a$12$yzBgPzeKg9vbyy7dKb/yo.KmvIDQYTvKW8lm1UNvQiAbX3i/GqVny', '+32456987563', 'none', 'customer');

INSERT INTO producers(user_id, company)
VALUES
    (5, 'Ferme bel air'),
    (6, 'Coop local');

INSERT INTO managers(user_id, created_by)
VALUES
    (7, 3);

INSERT INTO products(description, name, type, unit)
VALUES
    ('Excellente laitue de printemps, d’été et d’automne verte clair, pommée, ondulée et croquante', 'Laitue blonde de Paris', 1, 'pc'),
    ('Courgette ventrue à peau vert très pâle', 'Courgette blanche d Egypte', 1, 'kg' ),
    ('Carottes à la saveur sucrée, de couleur pourpre violet dont la chair est orangée', 'Carottes Cosmic Purple', 1, 'kg'),
    ('Texture onctueuse cristallisée, arômes rappellent la richesse florale des prairies printanières', 'Miel de Pissenlit BIO 250gr', 7, 'pc'),
    ('Cerise de couleur jaune marbrée de rouge, ferme et croquante', 'Cerise Napoléon', 3, 'kg'),
    ('Tomate qui pour sur les motagne du nord','Tomate Voyage', 3, 'kg');

INSERT INTO photos(product, url)
VALUES     (36, 'https://projetcaegroup04.blob.core.windows.net/dev/laitue-blonde-de-paris.jpg'),
           (37, 'https://projetcaegroup04.blob.core.windows.net/dev/courgette-egypte.jpg'),
           (38, 'https://projetcaegroup04.blob.core.windows.net/dev/carotte-cosmic-purple.jpg'),
           (39,'https://projetcaegroup04.blob.core.windows.net/dev/miel.jpeg' ),
           (40, 'https://projetcaegroup04.blob.core.windows.net/dev/cerises.jpeg'),
           (41, 'https://projetcaegroup04.blob.core.windows.net/dev/tomate-voyage.jpeg');


INSERT INTO batches(product, producer, photo, status, unit_price, availability_date, delivery_date, available_quantity, sold_quantity, reserved_quantity)
VALUES
    (36, 5, 35, 'available', 0.73, '2025-04-10', '2025-04-15', 40, 17, 10),
    (37, 5, 36, 'available', 3.75, '2025-04-12', '2025-04-17', 185, 95,20 ),
    (38, 5, 37, 'sold_out', 3.22, '2025-04-15', '2025-04-20', 0, 185, 0),
    (39, 5, 38, 'available', 11.9, '2025-04-18', '2025-04-22', 8, 0, 2),
    (40, 5, 39, 'refused', 32, '2025-04-20', NULL, 105, 0, 0),
    -- haricot
    (33, 2, 5, 'sold_out', 5, '2025-04-22', '2025-05-03', 0, 220, 0);
INSERT INTO reservations(customer, status, reservation_date, retrieval_date, total_price)
VALUES
    (8, 'created', '2025-05-13', '2025-04-22', 24.83),
    (8, 'created', '2025-05-13', '2025-05-13', 15.00),
    (8, 'retrieved', '2025-05-06', '2025-04-20', 10.00),
    (8, 'abandoned', '2025-04-29', '2025-04-19', 5.00),
    (8, 'canceled', '2025-04-28', '2025-05-20', 0.00);

INSERT INTO product_reservation(reservation_id, batch_id, quantity, price)
VALUES
    (7, 11, 3, 0.73),
    (7, 14, 2, 11.9),
    (8, 12, 4, 3.75),
    (9, 11, 2, 0.73),
    (9, 12, 1, 3.75);

INSERT INTO notifications(date_time, is_read, batch, message, reason)
VALUES ('2025-05-12', false, 11, 'votre batch a ete accepte avec sucess', 'lot accepter'),
       ('2025-05-12', false, 12,  'votre batch a ete accepte avec sucess', 'lot accepter'),
       ('2025-05-12', false, 13,  'votre batch a ete accepte avec sucess', 'lot accepter'),
       ('2025-05-12', false, 14, 'votre batch a ete accepte avec sucess', 'lot accepter'),
       ('2025-05-12', false, 15,  'test pour refuser le lot pour demo', 'lot refusé'),
       ('2025-05-12', false, 16,  'votre batch a ete accepte avec sucess', 'lot accepter');
-- Additional sold_out batches for sales test

-- 5 batches close to each other (May 2025)
INSERT INTO batches(product, producer, photo, status, unit_price, availability_date, delivery_date, available_quantity, sold_quantity, reserved_quantity)
VALUES
    (1, 2, 1, 'sold_out', 2.3, '2025-05-01', '2025-05-06', 0, 120, 5),
    (2, 2, 1, 'sold_out', 1.9, '2025-05-01', '2025-05-07', 0, 100, 3),
    (3, 2, 1, 'sold_out', 3.5, '2025-05-01', '2025-05-05', 0, 90, 6),
    (4, 2, 1, 'sold_out', 1.1, '2025-05-01', '2025-05-08', 0, 200, 10),
    (5, 2, 1, 'sold_out', 1.5, '2025-05-01', '2025-05-09', 0, 150, 8),

-- 6 batches in 2024 (3 in October)
    (6, 2, 1, 'sold_out', 5.5, '2024-10-01', '2024-10-06', 0, 130, 7),
    (7, 2, 1, 'sold_out', 2.0, '2024-10-03', '2024-10-07', 0, 140, 4),
    (8, 2, 1, 'sold_out', 3.0, '2024-10-02', '2024-10-08', 0, 160, 6),
    (9, 2, 1, 'sold_out', 2.7, '2024-09-10', '2024-09-15', 0, 100, 2),
    (10, 2, 1, 'sold_out', 3.3, '2024-11-01', '2024-11-06', 0, 200, 5),
    (11, 2, 1, 'sold_out', 1.8, '2024-12-05', '2024-12-10', 0, 180, 3),

-- Remaining 9 random sold_out batches in 2025
    (12, 2, 1, 'sold_out', 2.4, '2025-03-01', '2025-03-07', 0, 110, 6),
    (13, 2, 1, 'sold_out', 2.9, '2025-01-10', '2025-01-15', 0, 95, 2),
    (14, 2, 1, 'sold_out', 3.1, '2025-02-15', '2025-02-20', 0, 85, 1),
    (15, 2, 1, 'sold_out', 1.7, '2025-04-05', '2025-04-10', 0, 70, 3),
    (16, 2, 1, 'sold_out', 2.6, '2025-06-01', '2025-06-06', 0, 90, 4),
    (17, 2, 1, 'sold_out', 4.0, '2025-07-10', '2025-07-15', 0, 210, 5),
    (18, 2, 1, 'sold_out', 2.2, '2025-08-01', '2025-08-06', 0, 125, 6),
    (19, 2, 1, 'sold_out', 2.9, '2025-09-01', '2025-09-06', 0, 145, 3),
    (20, 2, 1, 'sold_out', 3.4, '2025-10-01', '2025-10-06', 0, 175, 7);

INSERT INTO sales(date_time, total_price)
VALUES
    ('2025-04-01 10:00:00.000000', 10.5),
    ('2025-04-02 11:30:00.000000', 12.2),
    ('2025-04-03 14:15:00.000000', 9.0),
    ('2025-04-04 16:45:00.000000', 15.3),
    ('2025-04-05 09:00:00.000000', 8.7),
    ('2025-04-06 13:00:00.000000', 11.1),
    ('2025-04-07 17:30:00.000000', 13.0),
    ('2025-04-08 12:00:00.000000', 14.4),
    ('2025-04-09 15:20:00.000000', 10.2),
    ('2025-04-10 09:50:00.000000', 16.5),
    ('2025-04-11 11:10:00.000000', 7.5),
    ('2025-04-12 18:40:00.000000', 9.8),
    ('2025-04-13 13:25:00.000000', 12.0),
    ('2025-04-14 14:30:00.000000', 17.6),
    ('2025-04-15 10:10:00.000000', 8.4),
    ('2025-04-16 17:00:00.000000', 9.0),
    ('2025-04-17 10:45:00.000000', 13.5),
    ('2025-04-18 14:15:00.000000', 10.8),
    ('2025-04-19 11:30:00.000000', 15.0),
    ('2025-04-20 16:00:00.000000', 11.2),
    ('2025-04-21 12:10:00.000000', 14.1),
    ('2025-04-22 15:00:00.000000', 13.3),
    ('2025-04-23 13:50:00.000000', 10.0),
    ('2025-04-24 09:40:00.000000', 9.9),
    ('2025-04-25 10:20:00.000000', 16.0),
    ('2025-04-26 17:10:00.000000', 14.6),
    ('2025-04-27 12:30:00.000000', 12.8),
    ('2025-04-28 18:00:00.000000', 11.7),
    ('2025-04-29 11:45:00.000000', 9.3),
    ('2025-05-01 10:00:00.000000', 13.6);


-- Sale lines for sales 1 to 10
INSERT INTO sale_lines(sale_id, batch_id, quantity, line_price)
VALUES
    (1, 12, 2, 4.8), (1, 13, 1, 2.4), (1, 14, 1, 3.3),
    (2, 15, 2, 2.2), (2, 16, 1, 3.2), (2, 17, 2, 6.8),
    (3, 18, 1, 2.2), (3, 19, 2, 5.8), (3, 20, 1, 1.0),
    (4, 12, 3, 7.2), (4, 14, 2, 6.6), (4, 16, 1, 1.5),
    (5, 13, 2, 4.8), (5, 17, 1, 3.4), (5, 19, 1, 0.5),
    (6, 20, 2, 2.0), (6, 15, 2, 6.0), (6, 18, 1, 3.1),
    (7, 16, 2, 4.0), (7, 13, 2, 5.6), (7, 14, 1, 3.4),
    (8, 12, 1, 2.3), (8, 19, 3, 8.1), (8, 20, 1, 4.0),
    (9, 18, 2, 5.4), (9, 17, 1, 3.0), (9, 15, 1, 1.8),
    (10,13, 3, 7.2), (10, 12, 2, 5.0), (10, 20, 2, 4.3),

-- Sales 11 to 20
    (11, 14, 2, 4.2), (11, 15, 1, 2.3), (11, 16, 1, 1.0),
    (12, 17, 2, 4.0), (12, 18, 2, 5.2), (12, 19, 1, 0.6),
    (13, 20, 2, 2.0), (13, 12, 2, 6.0), (13, 13, 1, 4.0),
    (14, 14, 3, 10.2), (14, 15, 1, 1.3), (14, 18, 2, 6.1),
    (15, 19, 2, 1.8), (15, 16, 1, 2.0), (15, 17, 2, 4.6),
    (16, 13, 2, 4.2), (16, 14, 1, 2.5), (16, 12, 1, 2.3),
    (17, 20, 2, 2.6), (17, 19, 2, 3.8), (17, 18, 1, 2.4),
    (18, 17, 1, 3.0), (18, 16, 2, 4.0), (18, 15, 1, 3.8),
    (19, 14, 3, 9.9), (19, 13, 2, 4.2), (19, 20, 1, 0.9),
    (20, 18, 1, 2.4), (20, 17, 1, 3.3), (20, 19, 2, 5.5),

-- Sales 21 to 30
    (21, 12, 1, 2.1), (21, 13, 2, 6.0), (21, 14, 1, 6.0),
    (22, 15, 3, 5.7), (22, 16, 2, 4.4), (22, 17, 1, 3.2),
    (23, 18, 2, 4.2), (23, 19, 2, 5.2), (23, 20, 1, 0.6),
    (24, 12, 2, 4.0), (24, 13, 1, 3.3), (24, 14, 1, 2.6),
    (25, 15, 2, 5.0), (25, 16, 3, 6.0), (25, 17, 1, 5.0),
    (26, 18, 2, 5.2), (26, 19, 2, 6.2), (26, 20, 1, 3.2),
    (27, 12, 1, 2.2), (27, 13, 2, 6.0), (27, 14, 1, 4.6),
    (28, 15, 3, 6.6), (28, 16, 1, 2.0), (28, 17, 2, 3.1),
    (29, 18, 2, 4.1), (29, 19, 1, 2.0), (29, 20, 1, 3.2),
    (30, 12, 1, 3.0), (30, 13, 2, 6.6), (30, 14, 1, 4.0);

-- data for dashboard demo
INSERT INTO batches(product, producer, photo, status, unit_price, availability_date, delivery_date, available_quantity, sold_quantity, reserved_quantity)
VALUES (19, 2, 1, 'available', 1, '2024-04-10', '2024-04-23', 10, 90, 8),
       (19, 2, 1, 'available', 1, '2024-05-01', '2024-05-09', 50, 50, 8),
       (19, 2, 1, 'sold_out', 1, '2025-04-01', '2025-04-06', 0, 150, 8);

INSERT INTO sales(date_time, total_price)
VALUES ('2024-04-12 10:00:00.000000', 100),
       ('2024-04-17 10:00:00.000000', 50),
       ('2024-04-26 10:00:00.000000', 40),
       ('2024-05-02 11:30:00.000000', 50),
       ('2025-05-12 14:15:00.000000', 50);

INSERT INTO sale_lines(sale_id, batch_id, quantity, line_price)
VALUES
    (31, 37, 100, 100), (32, 37, 50, 50),
    (33, 38, 40, 40), (34, 38, 50, 50),
    (35, 39, 50, 50);

-- ADD VERSIONS TO BATCHES
UPDATE batches SET version = 0 WHERE version IS NULL;
UPDATE reservations SET version = 0 WHERE version IS NULL;