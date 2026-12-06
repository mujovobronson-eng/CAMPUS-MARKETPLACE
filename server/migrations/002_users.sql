CREATE TABLE IF NOT EXISTS users (
    id     SERIAL PRIMARY KEY,
    name                    VARCHAR(150) NOT NULL,
    full_name               VARCHAR(150) NOT NULL,
    email                   VARCHAR(150) NOT NULL UNIQUE,
    student_number          VARCHAR(30) NOT NULL,
    university_id           INTEGER NOT NULL REFERENCES universities(id),
    campus_id               INTEGER NOT NULL REFERENCES campuses(id),
    password_hash           VARCHAR(255) NOT NULL,
    is_verified             BOOLEAN  NOT NULL DEFAULT FALSE,
    role                    VARCHAR(20)  NOT NULL DEFAULT 'student'
                            CHECK (role IN ('student', 'admin')),
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (university_id, student_number)
);