-- =============================================================
-- follow.art — Seed Data
-- =============================================================

-- -------------------------------------------------------------
-- Testimonials
-- -------------------------------------------------------------

INSERT INTO testimonials (name, role, country, country_code, quote, display_order) VALUES
(
  'Teona Toderel',
  'Visual Artist',
  'Romania',
  'RO',
  'I believe FOLLOW.ART is a bold initiative. A very needed one. I resonate with the idea that you must create a path that can be walked by many not only by few. I believe the idea that there is an art market and an art world that sometimes are two worlds apart. I follow the idea to create a path between them to dissipate the separation.',
  1
),
(
  'Thomas Oosterhof',
  'Curator',
  'Netherlands',
  'NL',
  'I find this project really useful, especially for curators and artists who are looking to grow their professional network and collaborate with others in the contemporary art space.',
  2
);

-- -------------------------------------------------------------
-- Team Members
-- -------------------------------------------------------------

INSERT INTO team_members (name, role, email, display_order) VALUES
('Veronika Gorbacova', 'Head of Curatorial Collaboration', 'veronika@follow.art', 1),
('Evelina Gorbacova',  'Head of Digital Development',      'evelina@follow.art',  2),
('Maria Zaccarian',    'Head of Communications Department', 'maria@follow.art',    3),
('Diana Novicka',      'Managing Director',                 'diana@follow.art',    4),
('Bruno Mellis',        'CEO',                               NULL,                  5);

-- -------------------------------------------------------------
-- Featured Members
-- -------------------------------------------------------------

INSERT INTO featured_members (name, role, display_order) VALUES
('Teona Toderel',       'Artist',  1),
('Erin J Coholan',      'Artist',  2),
('Baimba Kamara',       'Curator', 3),
('Alberto Balocca',     'Artist',  4),
('Thomas Oosterhof',    'Curator', 5),
('Isabela Galeano',     'Curator', 6),
('Danny Van der Elst',  'Artist',  7),
('Sophie Wratzfeld',    'Curator', 8),
('Farouk Alao',         'Artist',  9),
('Keita Melle',         'Artist',  10);

-- -------------------------------------------------------------
-- Pricing Tiers
-- -------------------------------------------------------------

INSERT INTO pricing_tiers (name, price_monthly, price_annual, currency, features, is_promoted, display_order) VALUES
(
  'Free Nexus Card',
  0,
  0,
  'GBP',
  '["Profile & Bio", "Links & CV", "Portfolio"]',
  FALSE,
  1
),
(
  'Upgraded Nexus Card',
  4.99,
  3.99,
  'GBP',
  '["Profile & Bio", "Links & CV", "Portfolio", "Support My Practice", "Connectory Access", "Community Board", "Card Statistics", "Book Studio Visit & Meeting"]',
  TRUE,
  2
);

-- -------------------------------------------------------------
-- Promos
-- -------------------------------------------------------------

INSERT INTO promos (title, description, code, valid_until, is_active) VALUES
(
  '20% Off Nexus Card Pro',
  'Use promo code SPRING for a monthly subscription and get 20% off your first month of Nexus Card Pro. Valid until 30 April 2026.',
  'SPRING',
  '2026-04-30',
  TRUE
);

-- -------------------------------------------------------------
-- FAQ Items
-- -------------------------------------------------------------

INSERT INTO faq_items (category, subcategory, question, answer, display_order) VALUES
(
  'General',
  'About',
  'What is FOLLOW.ART?',
  'FOLLOW.ART is a platform designed to connect artists, curators, and art professionals worldwide. It provides tools for building a professional presence, networking, and discovering collaboration opportunities in the contemporary art space.',
  1
),
(
  'General',
  'About',
  'Who can join FOLLOW.ART?',
  'FOLLOW.ART is open to visual artists, curators, gallerists, art advisors, collectors, and other professionals working in the contemporary art world. Whether you are an emerging or established practitioner, the platform is designed for you.',
  2
),
(
  'Nexus Card',
  'Features',
  'What is a Nexus Card?',
  'Your Nexus Card is your digital art identity — a professional profile that showcases your portfolio, bio, links, and CV. It serves as your online presence within the FOLLOW.ART ecosystem and makes it easy for others to discover and connect with you.',
  3
),
(
  'Nexus Card',
  'Pricing',
  'What is the difference between the Free and Upgraded Nexus Card?',
  'The Free Nexus Card includes your Profile & Bio, Links & CV, and Portfolio. The Upgraded Nexus Card adds Support My Practice, Connectory Access, Community Board, Card Statistics, and the ability to Book Studio Visits & Meetings.',
  4
),
(
  'Connectory',
  'Features',
  'What is the Connectory?',
  'The Connectory is FOLLOW.ART''s professional networking directory. It allows upgraded members to search for and connect with other artists, curators, and art professionals by location, discipline, and role — making it easy to find collaborators.',
  5
),
(
  'Community',
  'Features',
  'What is the Community Board?',
  'The Community Board is a space for upgraded members to post opportunities, open calls, studio visits, and other announcements. It is a bulletin board for the FOLLOW.ART community to share and discover professional opportunities.',
  6
);
