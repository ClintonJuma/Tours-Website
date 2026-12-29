CREATE TABLE IF NOT EXISTS tours (
  id BIGSERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  region TEXT NOT NULL,
  duration_days INTEGER NOT NULL CHECK (duration_days BETWEEN 1 AND 60),
  price_kes INTEGER NOT NULL CHECK (price_kes >= 0),
  description TEXT NOT NULL,
  image_key TEXT NOT NULL,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS booking_requests (
  id BIGSERIAL PRIMARY KEY,
  booking_ref TEXT NOT NULL UNIQUE DEFAULT ('ZEX-' || UPPER(SUBSTRING(MD5(RANDOM()::TEXT), 1, 8))),
  tour_id BIGINT REFERENCES tours(id) ON DELETE SET NULL,
  tour_title TEXT NOT NULL,
  full_name TEXT NOT NULL CHECK (CHAR_LENGTH(full_name) BETWEEN 2 AND 120),
  email TEXT NOT NULL CHECK (CHAR_LENGTH(email) <= 254),
  phone TEXT NOT NULL CHECK (CHAR_LENGTH(phone) BETWEEN 7 AND 30),
  preferred_date DATE,
  travelers INTEGER NOT NULL CHECK (travelers BETWEEN 1 AND 30),
  message TEXT NOT NULL DEFAULT '' CHECK (CHAR_LENGTH(message) <= 2000),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','contacted','confirmed','cancelled')),
  consent_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS booking_requests_created_at_idx ON booking_requests (created_at DESC);
CREATE INDEX IF NOT EXISTS booking_requests_status_idx ON booking_requests (status);

INSERT INTO tours (slug,title,category,region,duration_days,price_kes,description,image_key,featured,active)
VALUES
('maasai-mara-safari','Maasai Mara Safari','Wildlife','Maasai Mara',3,45000,'Witness the Great Migration, spot the Big Five, and enjoy sunrise game drives.','maasaimara',TRUE,TRUE),
('nairobi-tech-hub-tour','Nairobi Tech-Hub Tour','City','Nairobi',1,7500,'Explore Nairobi innovation spaces and the wider technology ecosystem.','techhub',FALSE,TRUE),
('coastal-culture-retreat','Coastal Culture Retreat','Cultural','Kenya Coast',4,38000,'Discover Swahili heritage, coastal history, dhow sailing and local culture.','mombasa',TRUE,TRUE),
('mount-kenya-trek','Mount Kenya Trek','Adventure','Mount Kenya',5,52000,'A guided trek through mountain landscapes and alpine scenery.','mtkenya',TRUE,TRUE),
('kisumu-lakeside-excursion','Kisumu Lakeside Excursion','City','Kisumu',2,15000,'Explore Lake Victoria, the lakeside landscape and local attractions.','kisumu',FALSE,TRUE),
('turkana-cultural-experience','Turkana Cultural Experience','Cultural','Turkana',3,42000,'Experience the landscapes and cultural heritage of Northern Kenya.','turkana',FALSE,TRUE)
ON CONFLICT (slug) DO UPDATE SET
  title=EXCLUDED.title, category=EXCLUDED.category, region=EXCLUDED.region,
  duration_days=EXCLUDED.duration_days, price_kes=EXCLUDED.price_kes,
  description=EXCLUDED.description, image_key=EXCLUDED.image_key,
  featured=EXCLUDED.featured, active=TRUE, updated_at=NOW();
