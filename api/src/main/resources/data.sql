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
('Carottes fraîches bio', 'Carottes', 'vegetable', 'kg'),
('Pommes de terre lavées', 'Pommes de terre', 'vegetable', 'kg'),
('Épinards en sachet', 'Épinards', 'vegetable', 'kg'),
('Bon goût, idéale aussi pour la friture', 'Pommes de terre Frieslander', 'vegetable', 'kg'),
('Variété à chair jaune, ferme et très savoureuse', 'Pommes de terre Nicolas', 'vegetable', 'kg'),
('Se vend à la pièce, 500gr', 'Brocoli', 'vegetable', 'pc'),
('Texture craquante et goût prononcé', 'Chou-fleur d Erfurt Boule de Neige', 'vegetable', 'pc'),
('Chou-fleur à la surprenante couleur violette', 'Chou-fleur Violet de Sicile', 'vegetable', 'pc'),


-- Dairy
( 'Lait entier de ferme', 'Lait entier', 'dairy', 'l'),
( 'Yaourt nature brassé', 'Yaourt nature', 'dairy', 'pc'),
( 'Fromage de chèvre affiné', 'Fromage de chèvre', 'dairy', 'kg'),
('Fromage à pâte molle à croûte lavée, obtenu à partir de lait de vache cru ou pasteurisé', 'Fromage de Herve', 'dairy', 'pc'),
('Fromage produit à base de lait cru. La croûte blanche est saupoudrée de charbon végétal salé et la pâte est onctueuse. Se vend par pièces de 100gr', 'Fromage de chèvre le Charpeau', 'dairy', 'pc'),

-- Fruits
('Pommes rouges croquantes', 'Pommes rouges', 'fruit', 'kg'),
('Pommes vertes acidulées', 'Pommes vertes', 'fruit', 'kg'),
('Pommes mélange variétés', 'Pommes mix', 'fruit', 'kg'),
( 'Bananes mûres', 'Bananes', 'fruit', 'kg'),
( 'Fraises de saison', 'Fraises', 'fruit', 'kg'),
('Pomme à chair ferme et à la saveur douce et délicate', 'Pomme Golden', 'fruit', 'kg'),
('Pomme à chair ferme, croyante et au goût acidulé', 'Pomme Granny Smith', 'fruit', 'kg'),
('Pomme très sucrée et peu acidulée', 'Pomme Jonagold', 'fruit', 'kg')


-- Bakery
( 'Pain de campagne tranché', 'Pain de campagne', 'bakery', 'pc'),
( 'Baguette tradition', 'Baguette', 'bakery', 'pc'),

-- Meat
( 'Steak haché 15% MG', 'Steak haché', 'meat', 'kg'),
( 'Escalopes de poulet', 'Escalopes de poulet', 'meat', 'kg'),

-- Drink
( 'Jus d’orange pur jus', 'Jus d’orange', 'drink', 'l'),
( 'Bouteille d’eau minérale', 'Eau minérale', 'drink', 'l'),
( 'Limonade artisanale', 'Limonade', 'drink', 'l'),

-- Other
( 'Œufs plein air x6', 'Œufs', 'other', 'pc'),
( 'Riz basmati', 'Riz', 'other', 'kg'),
( 'Pâtes complètes', 'Pâtes complètes', 'other', 'kg'),
( 'Sel de mer', 'Sel', 'other', 'kg'),
('Boite de 6 œufs de poules élevées en plein air', 'Œufs', 'other', 'pc'),
('Boite de 12 œufs de poules élevées en plein air', 'Œufs', 'other', 'pc'),
('Boite de 6 œufs bio', 'Œufs', 'other', 'pc'),
('Boite de 12 œufs bio', 'Œufs', 'other', 'pc'),


-- demo
('Haricot venu de tibet', 'Haricot Mistik', 'vegetable', 'kg'),
('Carotte long et souple venu de inde', 'Carotte Flakkée', 'vegetable', 'kg'),
('Chou-fleur cultive en Italy', 'Chou-fleur cheddar', 'vegetable', 'kg');

-- Insert photos
--TODO ADD MORE
INSERT INTO photos(product, url)
VALUES
    ( 7, 'https://projetcaegroup04.blob.core.windows.net/dev/d8ba787a-4272-4423-802d-050248e1ca57'),
    ( 8, 'https://projetcaegroup04.blob.core.windows.net/dev/e695a85a-3a89-49ff-a444-dab804980b96'),
    ( 9, 'https://projetcaegroup04.blob.core.windows.net/dev/pommes-multis.jpg'),
    ( 7, 'https://projetcaegroup04.blob.core.windows.net/dev/pexels-pixabay-209439.jpg'),
    -- haricot
    ( 23, 'https://projetcaegroup04.blob.core.windows.net/dev/images.jpeg'),
    -- carotte
    (24, 'https://projetcaegroup04.blob.core.windows.net/dev/carrot-1077298_640.jpg'),
    --chou-fleur
    (25,'https://projetcaegroup04.blob.core.windows.net/dev/cauliflower-1465732_1280.jpg');

-- Insert batches
--TODO UPDATE PHOTO ACCORDING TO THE BATCH
-- Insert batches
-- Insert batches with explicit IDs
INSERT INTO batches(product, producer, photo, status, unit_price, availability_date, delivery_date, available_quantity, sold_quantity, reserved_quantity)
VALUES
    ( 1, 2, 1, 'proposed', 2.5, '2025-04-15', NULL, 100, 0, 0),
    ( 4, 2, 3, 'accepted', 1.2, '2025-04-12', '2025-04-14', 200, 0, 0),
    ( 7, 2, 2, 'available', 3.0, '2025-04-10', NULL, 150, 30, 10),
    ( 10, 2, 4, 'refused', 2.8, '2025-04-18', NULL, 80, 0, 0),
    ( 13, 2, 1, 'sold_out', 1.1, '2025-03-30', '2025-04-05', 0, 100, 0),
    ( 20, 2, 3, 'available', 1.0, '2025-04-09', NULL, 300, 20, 15),
    ( 6, 2, 2, 'accepted', 5.4, '2025-04-11', '2025-04-13', 50, 0, 0),
    ( 17, 2, 1, 'proposed', 0.6, '2025-04-20', NULL, 400, 0, 0),
    ( 22, 2, 4, 'sold_out', 0.9, '2025-04-14', NULL, 0, 120, 4),
    -- chou fleur
    ( 25, 2, 7, 'available', 2.2, '2025-04-08', '2025-04-13', 100, 40, 10),
    -- haricot
    (23, 2, 5, 'accepted', 5, '2025-04-22', NULL, 100, 0, 0);

-- INSERT reservations
INSERT INTO reservations(customer, status, reservation_date, retrieval_date, total_price)
VALUES
    (1, 'created', '2025-04-18', '2025-04-22', 11.8),
    (1, 'canceled', '2025-04-17', '2025-04-21', 12.0),
    (1, 'retrieved', '2025-04-16', '2025-04-20', 22.0),
    (1, 'abandoned', '2025-04-15', '2025-04-19', 30.0),
    (1, 'created', '2025-04-15', '2025-04-19', 2.2),
    (1, 'created', '2025-05-01', '2025-05-20', 3.6);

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
    ('Excellente laitue de printemps, d’été et d’automne verte clair, pommée, ondulée et croquante', 'Laitue blonde de Paris', 'vegetable', 'pc'),
    ('Courgette ventrue à peau vert très pâle', 'Courgette blanche d Egypte', 'vegetable', 'kg' ),
    ('Carottes à la saveur sucrée, de couleur pourpre violet dont la chair est orangée', 'Carottes Cosmic Purple', 'vegetable', 'kg'),
    ('Texture onctueuse cristallisée, arômes rappellent la richesse florale des prairies printanières', 'Miel de Pissenlit BIO 250gr', 'other', 'pc'),
    ('Cerise de couleur jaune marbrée de rouge, ferme et croquante', 'Cerise Napoléon', 'fruit', 'kg');
    

INSERT INTO batches(product, producer, photo, status, unit_price, availability_date, delivery_date, available_quantity, sold_quantity, reserved_quantity)
VALUES
    (40, 5, 1, 'available', 0.73, '2025-04-10', '2025-04-15', 40, 17, 10),
    (41, 5, 2, 'available', 3.75, '2025-04-12', '2025-04-17', 185, 95,20 ),
    (42, 5, 1, 'sold_out', 3.22, '2025-04-15', '2025-04-20', 0, 185, 0),
    (43, 5, 2, 'available', 11.9, '2025-04-18', '2025-04-22', 6, 0, 2),
    (44, 5, 1, 'refused', 32, '2025-04-20', NULL, 105, 0, 0);

INSERT INTO reservations(customer, status, reservation_date, retrieval_date, total_price)
VALUES
    (8, 'created', '2025-05-13', '2025-04-22', 24.83),
    (8, 'created', '2025-05-13', '2025-04-21', 15.00),
    (8, 'retrieved', '2025-05-06', '2025-04-20', 10.00),
    (8, 'abandoned', '2025-04-29', '2025-04-19', 5.00),
    (8, 'canceled', '2025-04-28', '2025-05-20', 0.00);

INSERT INTO product_reservation(reservation_id, batch_id, quantity, price)
VALUES
    (7, 40, 3, 0.73),
    (7, 43, 2, 11.9),
    (8, 41, 4, 3.75),
    (9, 40, 2, 0.73),
    (9, 41, 1, 3.75),
    (9, 43, 1, 11.9),
    (10, 43, 1, 5.00);

