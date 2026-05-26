INSERT INTO patients (full_name, email, phone) VALUES
('Carlos Ramirez', 'carlos.ramirez@email.com', '987654321'),
('Maria Torres', 'maria.torres@email.com', '912345678'),
('Luis Mendoza', 'luis.mendoza@email.com', '999888777');

INSERT INTO psychologists (full_name, specialty, email) VALUES
('Ana Lopez', 'Anxiety and stress', 'ana.lopez@neurozen.com'),
('Pedro Castillo', 'Family therapy', 'pedro.castillo@neurozen.com'),
('Lucia Fernandez', 'Clinical psychology', 'lucia.fernandez@neurozen.com');

INSERT INTO appointments 
(patient_id, psychologist_id, appointment_date, status, notes) VALUES
(1, 1, '2026-06-10 10:00:00', 'confirmed', 'First patient session.'),
(2, 2, '2026-06-12 15:30:00', 'pending', 'Family consultation.'),
(3, 3, '2026-06-15 09:00:00', 'pending', 'Initial evaluation.');