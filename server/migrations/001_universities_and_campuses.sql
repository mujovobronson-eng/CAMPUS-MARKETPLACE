CREATE TABLE IF NOT EXISTS universities (
 id SERIAL PRIMARY KEY, 
 name VARCHAR(150) NOT NULL UNIQUE,
 email_domain VARCHAR(100) NOT NULL UNIQUE,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS campuses (
    id SERIAL PRIMARY KEY,
    university_id INTEGER NOT NULL REFERENCES universities(id),
    name  VARCHAR(100) NOT NULL,
    UNIQUE (university_id, name)
);

INSERT INTO universities (name, email_domain)
VALUES('University of Mpumalanga', 'ump.ac.za')
ON CONFLICT DO NOTHING;

INSERT INTO campuses (university_id, name)
SELECT id, 'Mbombela Campus' FROM universities WHERE email_domain = 'ump.ac.za'
ON CONFLICT DO NOTHING;

INSERT INTO campuses (university_id, name)
SELECT ID, 'Siyabuswa Campus' FROM universities WHERE email_domain = 'ump.ac.za' 
ON CONFLICT DO NOTHING;