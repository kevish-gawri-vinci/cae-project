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
    ('paid') ON CONFLICT DO NOTHING;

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
INSERT INTO products(id, description, name, type, unit)
VALUES
-- Vegetables
(1, 'Carottes fraîches bio', 'Carottes', 'vegetable', 'kg'),
(2, 'Pommes de terre lavées', 'Pommes de terre', 'vegetable', 'kg'),
(3, 'Épinards en sachet', 'Épinards', 'vegetable', 'kg'),

-- Dairy
(4, 'Lait entier de ferme', 'Lait entier', 'dairy', 'l'),
(5, 'Yaourt nature brassé', 'Yaourt nature', 'dairy', 'pc'),
(6, 'Fromage de chèvre affiné', 'Fromage de chèvre', 'dairy', 'kg'),

-- Fruits
(7, 'Pommes rouges croquantes', 'Pommes rouges', 'fruit', 'kg'),
(8, 'Pommes vertes acidulées', 'Pommes vertes', 'fruit', 'kg'),
(9, 'Pommes mélange variétés', 'Pommes mix', 'fruit', 'kg'),
(10, 'Bananes mûres', 'Bananes', 'fruit', 'kg'),
(11, 'Fraises de saison', 'Fraises', 'fruit', 'kg'),

-- Bakery
(12, 'Pain de campagne tranché', 'Pain de campagne', 'bakery', 'pc'),
(13, 'Baguette tradition', 'Baguette', 'bakery', 'pc'),

-- Meat
(14, 'Steak haché 15% MG', 'Steak haché', 'meat', 'kg'),
(15, 'Escalopes de poulet', 'Escalopes de poulet', 'meat', 'kg'),

-- Drink
(16, 'Jus d’orange pur jus', 'Jus d’orange', 'drink', 'l'),
(17, 'Bouteille d’eau minérale', 'Eau minérale', 'drink', 'l'),
(18, 'Limonade artisanale', 'Limonade', 'drink', 'l'),

-- Other
(19, 'Œufs plein air x6', 'Œufs', 'other', 'pc'),
(20, 'Riz basmati', 'Riz', 'other', 'kg'),
(21, 'Pâtes complètes', 'Pâtes complètes', 'other', 'kg'),
(22, 'Sel de mer', 'Sel', 'other', 'kg');


-- Insert photos
--TODO ADD MORE
INSERT INTO photos(id, product, url)
VALUES
    (1, 7, 'https://projetcaegroup04.blob.core.windows.net/dev/d8ba787a-4272-4423-802d-050248e1ca57'),
    (2, 8, 'https://projetcaegroup04.blob.core.windows.net/dev/e695a85a-3a89-49ff-a444-dab804980b96'),
    (3, 9, 'https://projetcaegroup04.blob.core.windows.net/dev/pommes-multis.jpg'),
    (4, 7, 'https://projetcaegroup04.blob.core.windows.net/dev/pexels-pixabay-209439.jpg');


-- Insert batches
--TODO UPDATE PHOTO ACCORDING TO THE BATCH
-- Insert batches
-- Insert batches with explicit IDs
INSERT INTO batches(id, product, producer, photo, status, unit_price, availability_date, delivery_date, available_quantity, sold_quantity, reserved_quantity)
VALUES
    (1, 1, 2, 1, 'proposed', 2.5, '2025-04-15', NULL, 100, 10, 5),
    (2, 4, 2, 3, 'accepted', 1.2, '2025-04-12', '2025-04-14', 200, 50, 20),
    (3, 7, 2, 2, 'available', 3.0, '2025-04-10', NULL, 150, 30, 10),
    (4, 10, 2, 4, 'refused', 2.8, '2025-04-18', NULL, 80, 0, 0),
    (5, 13, 2, 1, 'sold_out', 1.1, '2025-03-30', '2025-04-05', 0, 100, 0),
    (6, 20, 2, 3, 'available', 1.0, '2025-04-09', NULL, 300, 20, 15),
    (7, 6, 2, 2, 'accepted', 5.4, '2025-04-11', '2025-04-13', 50, 25, 5),
    (8, 17, 2, 1, 'proposed', 0.6, '2025-04-20', NULL, 400, 0, 0),
    (9, 22, 2, 4, 'refused', 0.9, '2025-04-14', NULL, 120, 10, 2),
    (10, 9, 2, 3, 'available', 2.2, '2025-04-08', NULL, 100, 40, 10);
