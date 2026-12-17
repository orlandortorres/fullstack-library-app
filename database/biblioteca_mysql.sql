CREATE DATABASE IF NOT EXISTS biblioteca;
USE biblioteca;

DROP TABLE IF EXISTS prestamos;
DROP TABLE IF EXISTS libros;
DROP TABLE IF EXISTS socios;

CREATE TABLE socios (
    id      INT AUTO_INCREMENT PRIMARY KEY,
    nombre  VARCHAR(100) NOT NULL,
    correo  VARCHAR(100) NOT NULL UNIQUE,
    ciudad  VARCHAR(50)
);

CREATE TABLE libros (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    titulo      VARCHAR(100)  NOT NULL,
    autor       VARCHAR(255),
    anio        INT NOT NULL,
    existencia  INT           NOT NULL DEFAULT 0
);

CREATE TABLE prestamos (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    socio_id   INT  NOT NULL,
    libro_id  INT  NOT NULL,
    fecha_prestamo        DATE NOT NULL,
    FOREIGN KEY (socio_id)  REFERENCES socios(id),
    FOREIGN KEY (libro_id) REFERENCES libros(id)
);

INSERT INTO socios (nombre, correo, ciudad) VALUES
('Ana Rivera', 'arivera@correo.com',  'Guaynabo'),
('Luis Ortiz',   'lortiz@correo.com', 'Aguadilla'),
('Carmen Diaz',     'cdiaz@correo.com',    'Trujillo Alto');

INSERT INTO libros (titulo, autor, anio, existencia) VALUES
('Atlas Shrugged',   'Ayn Rand', 1957, 2),
('1984', 'George Orwell', 1949, 3),
('Fahrenheit 451', 'Ray Bradbury', 1953, 8),
('Make It Stick: The Science of Successful Learning', 'Peter C. Brown, Henry L. Roediger III, Mark A. McDaniel', 2014, 4);

INSERT INTO prestamos (socio_id, libro_id, fecha_prestamo) VALUES
(1, 1, '2026-09-01'),
(1, 2, '2026-09-03'),
(2, 3, '2026-09-05');

SELECT * FROM libros;
