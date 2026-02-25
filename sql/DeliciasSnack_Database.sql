-- ============================================================
-- DELICIAS SNACK — Script SQL Server
-- Base de datos completa para el proyecto web
-- Materia: Mercadotecnia Digital
-- ============================================================

USE master;
GO

-- Crear base de datos
IF EXISTS (SELECT name FROM sys.databases WHERE name = 'DeliciasSnackDB')
    DROP DATABASE DeliciasSnackDB;
GO

CREATE DATABASE DeliciasSnackDB
    COLLATE Modern_Spanish_CI_AS;
GO

USE DeliciasSnackDB;
GO

-- ============================================================
-- TABLA: Categorias
-- ============================================================
CREATE TABLE Categorias (
    CategoriaID    INT            IDENTITY(1,1)  PRIMARY KEY,
    Nombre         NVARCHAR(80)   NOT NULL,
    Descripcion    NVARCHAR(500)  NULL,
    Icono          NVARCHAR(50)   NULL,
    Slug           NVARCHAR(80)   NOT NULL UNIQUE,
    -- Auditoría
    FechaCreacion  DATETIME2      NOT NULL  DEFAULT GETDATE(),
    FechaActualizacion DATETIME2  NULL,
    Activo         BIT            NOT NULL  DEFAULT 1,
    CreadoPor      NVARCHAR(100)  NULL
);
GO

-- ============================================================
-- TABLA: Productos
-- ============================================================
CREATE TABLE Productos (
    ProductoID     INT             IDENTITY(1,1)  PRIMARY KEY,
    CategoriaID    INT             NOT NULL,
    Nombre         NVARCHAR(150)   NOT NULL,
    Descripcion    NVARCHAR(1000)  NOT NULL,
    Precio         DECIMAL(10, 2)  NOT NULL,
    Stock          INT             NOT NULL DEFAULT 0,
    ImagenURL      NVARCHAR(500)   NULL,
    Tags           NVARCHAR(500)   NULL,       -- palabras clave SEO
    Destacado      BIT             NOT NULL DEFAULT 0,
    -- Auditoría
    FechaCreacion  DATETIME2       NOT NULL DEFAULT GETDATE(),
    FechaActualizacion DATETIME2   NULL,
    Activo         BIT             NOT NULL DEFAULT 1,
    CreadoPor      NVARCHAR(100)   NULL,
    -- FK
    CONSTRAINT FK_Productos_Categorias FOREIGN KEY (CategoriaID)
        REFERENCES Categorias(CategoriaID)
);
GO

-- ============================================================
-- TABLA: Usuarios / Leads
-- ============================================================
CREATE TABLE Usuarios (
    UsuarioID      INT            IDENTITY(1,1)  PRIMARY KEY,
    Nombre         NVARCHAR(150)  NOT NULL,
    Apellido       NVARCHAR(150)  NULL,
    Email          NVARCHAR(200)  NOT NULL UNIQUE,
    Telefono       NVARCHAR(30)   NULL,
    Password       NVARCHAR(500)  NULL,          -- hash bcrypt
    Rol            NVARCHAR(50)   NOT NULL DEFAULT 'cliente',  -- cliente, admin
    Direccion      NVARCHAR(500)  NULL,
    Ciudad         NVARCHAR(100)  NULL,
    Estado         NVARCHAR(100)  NULL,
    Suscrito       BIT            NOT NULL DEFAULT 0,   -- newsletter
    -- Auditoría
    FechaCreacion  DATETIME2      NOT NULL DEFAULT GETDATE(),
    FechaActualizacion DATETIME2  NULL,
    Activo         BIT            NOT NULL DEFAULT 1,
    CreadoPor      NVARCHAR(100)  NULL
);
GO

-- ============================================================
-- TABLA: Leads (captación formulario de contacto)
-- ============================================================
CREATE TABLE Leads (
    LeadID         INT            IDENTITY(1,1)  PRIMARY KEY,
    Nombre         NVARCHAR(150)  NOT NULL,
    Email          NVARCHAR(200)  NOT NULL,
    Telefono       NVARCHAR(30)   NULL,
    TipoConsulta   NVARCHAR(80)   NULL,           -- pedido, distribuidor, evento, queja, otro
    Mensaje        NVARCHAR(2000) NOT NULL,
    ConsentEmail   BIT            NOT NULL DEFAULT 0,
    Fuente         NVARCHAR(100)  NULL,           -- formulario, popup, blog
    Estado         NVARCHAR(50)   NOT NULL DEFAULT 'nuevo',  -- nuevo, contactado, cerrado
    -- Auditoría
    FechaCreacion  DATETIME2      NOT NULL DEFAULT GETDATE(),
    FechaActualizacion DATETIME2  NULL,
    Activo         BIT            NOT NULL DEFAULT 1,
    CreadoPor      NVARCHAR(100)  NULL
);
GO

-- ============================================================
-- TABLA: Pedidos
-- ============================================================
CREATE TABLE Pedidos (
    PedidoID       INT             IDENTITY(1,1)  PRIMARY KEY,
    UsuarioID      INT             NULL,
    NombreCliente  NVARCHAR(200)   NOT NULL,
    EmailCliente   NVARCHAR(200)   NOT NULL,
    TelefonoCliente NVARCHAR(30)   NULL,
    Direccion      NVARCHAR(500)   NOT NULL,
    Total          DECIMAL(10,2)   NOT NULL,
    Estado         NVARCHAR(60)    NOT NULL DEFAULT 'pendiente',  -- pendiente, confirmado, en_camino, entregado, cancelado
    MetodoPago     NVARCHAR(60)    NULL,
    NotasPedido    NVARCHAR(1000)  NULL,
    -- Auditoría
    FechaCreacion  DATETIME2       NOT NULL DEFAULT GETDATE(),
    FechaActualizacion DATETIME2   NULL,
    Activo         BIT             NOT NULL DEFAULT 1,
    CreadoPor      NVARCHAR(100)   NULL,
    -- FK
    CONSTRAINT FK_Pedidos_Usuarios FOREIGN KEY (UsuarioID)
        REFERENCES Usuarios(UsuarioID)
);
GO

-- ============================================================
-- TABLA: DetallePedido
-- ============================================================
CREATE TABLE DetallePedido (
    DetalleID      INT             IDENTITY(1,1)  PRIMARY KEY,
    PedidoID       INT             NOT NULL,
    ProductoID     INT             NOT NULL,
    Cantidad       INT             NOT NULL DEFAULT 1,
    PrecioUnitario DECIMAL(10,2)   NOT NULL,
    Subtotal       AS (Cantidad * PrecioUnitario),  -- columna calculada
    -- Auditoría
    FechaCreacion  DATETIME2       NOT NULL DEFAULT GETDATE(),
    Activo         BIT             NOT NULL DEFAULT 1,
    CreadoPor      NVARCHAR(100)   NULL,
    -- FK
    CONSTRAINT FK_Detalle_Pedidos   FOREIGN KEY (PedidoID)   REFERENCES Pedidos(PedidoID),
    CONSTRAINT FK_Detalle_Productos FOREIGN KEY (ProductoID) REFERENCES Productos(ProductoID)
);
GO

-- ============================================================
-- TABLA: Testimonios
-- ============================================================
CREATE TABLE Testimonios (
    TestimonioID   INT             IDENTITY(1,1)  PRIMARY KEY,
    UsuarioID      INT             NULL,
    NombreAutor    NVARCHAR(150)   NOT NULL,
    RolAutor       NVARCHAR(100)   NULL,          -- mamá de familia, universitario, etc.
    AvatarURL      NVARCHAR(500)   NULL,
    Calificacion   TINYINT         NOT NULL DEFAULT 5 CHECK (Calificacion BETWEEN 1 AND 5),
    Texto          NVARCHAR(2000)  NOT NULL,
    Aprobado       BIT             NOT NULL DEFAULT 0,
    -- Auditoría
    FechaCreacion  DATETIME2       NOT NULL DEFAULT GETDATE(),
    FechaActualizacion DATETIME2   NULL,
    Activo         BIT             NOT NULL DEFAULT 1,
    CreadoPor      NVARCHAR(100)   NULL,
    -- FK
    CONSTRAINT FK_Testimonios_Usuarios FOREIGN KEY (UsuarioID)
        REFERENCES Usuarios(UsuarioID)
);
GO

-- ============================================================
-- TABLA: Blog
-- ============================================================
CREATE TABLE Blog (
    ArticuloID     INT             IDENTITY(1,1)  PRIMARY KEY,
    UsuarioID      INT             NULL,           -- autor
    Titulo         NVARCHAR(300)   NOT NULL,
    Slug           NVARCHAR(300)   NOT NULL UNIQUE,
    Extracto       NVARCHAR(500)   NULL,
    Contenido      NVARCHAR(MAX)   NOT NULL,
    ImagenURL      NVARCHAR(500)   NULL,
    Categoria      NVARCHAR(80)    NOT NULL,       -- recetas, salud, marketing
    Tags           NVARCHAR(500)   NULL,
    TiempoLectura  NVARCHAR(20)    NULL,
    Vistas         INT             NOT NULL DEFAULT 0,
    Publicado      BIT             NOT NULL DEFAULT 0,
    FechaPublicacion DATETIME2     NULL,
    -- Auditoría
    FechaCreacion  DATETIME2       NOT NULL DEFAULT GETDATE(),
    FechaActualizacion DATETIME2   NULL,
    Activo         BIT             NOT NULL DEFAULT 1,
    CreadoPor      NVARCHAR(100)   NULL,
    -- FK
    CONSTRAINT FK_Blog_Usuarios FOREIGN KEY (UsuarioID)
        REFERENCES Usuarios(UsuarioID)
);
GO

-- ============================================================
-- ÍNDICES para rendimiento
-- ============================================================
CREATE INDEX IX_Productos_Categoria ON Productos(CategoriaID);
CREATE INDEX IX_Productos_Activo    ON Productos(Activo);
CREATE INDEX IX_Pedidos_Usuario     ON Pedidos(UsuarioID);
CREATE INDEX IX_Blog_Categoria      ON Blog(Categoria);
CREATE INDEX IX_Leads_Estado        ON Leads(Estado);
GO

-- ============================================================
-- DATOS DE PRUEBA — Categorías
-- ============================================================
INSERT INTO Categorias (Nombre, Descripcion, Icono, Slug, CreadoPor)
VALUES
('Antojitos',  'Antojitos mexicanos auténticos: papas enchiladas, tamarindo, esquites y más',  '🌮', 'antojitos', 'admin'),
('Bebidas',    'Bebidas naturales sin conservadores: aguas frescas, smoothies y jugos',         '🥤', 'bebidas',   'admin'),
('Snacks',     'Snacks saludables irresistibles: palomitas, mix de frutos secos y granola',     '🍿', 'snacks',    'admin'),
('New',        'Últimas novedades y lanzamientos de temporada en Delicias Snack',              '✨', 'new',       'admin');
GO

-- ============================================================
-- DATOS DE PRUEBA — Productos
-- ============================================================
INSERT INTO Productos (CategoriaID, Nombre, Descripcion, Precio, Stock, ImagenURL, Tags, Destacado, CreadoPor)
VALUES
-- Antojitos
(1, 'Papas Enchiladas',    'Crujientes papas con chile piquín, limón y chamoy. El sabor que te transporta.',          35.00, 100, 'https://images.unsplash.com/photo-1613514785940-daed07799d9b?w=400', 'antojitos,picante,chamoy', 1, 'admin'),
(1, 'Tamarindo Enchilado', 'Dulce de tamarindo con chamoy, chile en polvo y azúcar de caña artesanal.',               18.00, 200, 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400', 'antojitos,dulce,tamarindo', 0, 'admin'),
(1, 'Tostadas de Maíz',   'Tostadas artesanales con frijoles, crema y queso cotija. Receta familiar.',                30.00,  80, 'https://images.unsplash.com/photo-1570474485685-ace57d90c6a2?w=400', 'antojitos,maiz,queso', 0, 'admin'),
(1, 'Esquites con Elote',  'Esquites caldosos o secos, con mayonesa, limón, chile y queso. Auténticos.',              45.00,  60, 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400', 'antojitos,elote,mexicano', 1, 'admin'),
-- Bebidas
(2, 'Agua de Jamaica',    'Bebida natural de flor de jamaica sin conservadores. Refrescante y nutritiva.',             25.00, 150, 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400', 'bebidas,natural,jamaica', 1, 'admin'),
(2, 'Smoothie de Fresa',  'Smoothie 100% natural de fresa y plátano, sin azúcar añadida. Energizante.',               65.00, 100, 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=400', 'bebidas,smoothie,fresa', 1, 'admin'),
(2, 'Jugo Verde Detox',   'Pepino, apio, manzana y limón. Tu aliado detox para empezar el día.',                      55.00,  80, 'https://images.unsplash.com/photo-1543362906-acfc16c67564?w=400', 'bebidas,jugo,detox', 0, 'admin'),
(2, 'Horchata Artesanal', 'Horchata casera de arroz con canela y vainilla. Receta familiar con amor.',                 35.00, 120, 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400', 'bebidas,horchata,arroz', 0, 'admin'),
-- Snacks
(3, 'Palomitas Premium',  'Palomitas artesanales con mantequilla real y sal rosa del Himalaya.',                       45.00, 200, 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400', 'snacks,palomitas,artesanal', 1, 'admin'),
(3, 'Mix de Frutos Secos','Mix premium de nueces, almendras, macadamia y pasas. Snack saludable y nutritivo.',        80.00,  90, 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400', 'snacks,frutos secos,saludable', 1, 'admin'),
(3, 'Granola Artesanal',  'Granola horneada con miel de abeja, avena, chía y arándanos. Sin conservadores.',          90.00,  70, 'https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?w=400', 'snacks,granola,avena', 0, 'admin'),
-- New
(4, 'Tostadas con Aguacate','NUEVO: Tostadas artesanales con guacamole fresco, tomate cherry y cilantro.',           55.00,  50, 'https://images.unsplash.com/photo-1570474485685-ace57d90c6a2?w=400', 'new,aguacate,nuevo', 1, 'admin'),
(4, 'Rollos de Canela',   'NOVEDAD: Rollos artesanales recién horneados con glaseado de queso crema.',               70.00,  40, 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400', 'new,canela,horneado', 1, 'admin');
GO

-- ============================================================
-- DATOS DE PRUEBA — Usuarios
-- ============================================================
INSERT INTO Usuarios (Nombre, Apellido, Email, Telefono, Rol, Ciudad, Estado, Suscrito, CreadoPor)
VALUES
('Admin',     'Delicias',  'admin@deliciassnack.mx',   '+52 55 1234 5678', 'admin',   'CDMX',          'CDMX', 1, 'sistema'),
('Sofía',     'Ramírez',   'sofia.r@email.com',        '+52 55 9876 5432', 'cliente', 'CDMX',          'CDMX', 1, 'sistema'),
('Alejandro', 'Torres',    'alex.t@uni.edu.mx',        '+52 33 1234 5678', 'cliente', 'Guadalajara',   'JAL',  1, 'sistema'),
('María',     'López',     'maria.l@empresa.com',      NULL,               'cliente', 'CDMX',          'CDMX', 0, 'sistema');
GO

-- ============================================================
-- DATOS DE PRUEBA — Testimonios
-- ============================================================
INSERT INTO Testimonios (UsuarioID, NombreAutor, RolAutor, Calificacion, Texto, Aprobado, CreadoPor)
VALUES
(2, 'Sofía Ramírez',    'Mamá de familia',            5, 'Los snacks son increíbles, mis hijos los aman. La entrega fue rapidísima y todo llegó fresquito. ¡Definitivamente volveré a pedir!', 1, 'admin'),
(3, 'Alejandro Torres', 'Estudiante universitario',   5, 'Por fin una tienda online con antojitos de calidad. Los precios son justos y la variedad es excelente. Las bebidas naturales son mis favoritas.', 1, 'admin'),
(4, 'María López',      'Oficinista, CDMX',           5, 'Perfecto para el trabajo remoto. El mix de frutos secos me tiene adicta. Entrega puntual y empaque cuidado.', 1, 'admin'),
(NULL, 'Carlos Vega',   'Estudiante de Mercadotecnia',4, 'Increíble branding y posicionamiento web. La experiencia de usuario en el sitio es intuitiva y los productos llegan en perfecto estado.', 1, 'admin');
GO

-- ============================================================
-- DATOS DE PRUEBA — Blog
-- ============================================================
INSERT INTO Blog (UsuarioID, Titulo, Slug, Extracto, Contenido, ImagenURL, Categoria, Tags, TiempoLectura, Publicado, FechaPublicacion, CreadoPor)
VALUES
(1, '5 snacks saludables para llevar al trabajo',
    '5-snacks-saludables-trabajo',
    'Descubre los mejores snacks saludables para mantener la energía durante la jornada laboral.',
    '<p>La alimentación durante el trabajo es clave para mantener la productividad. Aquí te presentamos 5 snacks saludables que puedes preparar con anticipación...</p><h2>1. Mix de Frutos Secos</h2><p>Los frutos secos son perfectos para tener energía sostenida durante horas...</p>',
    'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600',
    'salud', 'snacks saludables,trabajo,nutricion', '4 min', 1, '2024-11-15', 'admin'),

(1, 'Marketing digital para negocios de alimentos: guía 2024',
    'marketing-digital-negocios-alimentos-2024',
    'El posicionamiento web y las redes sociales son herramientas clave para el ecommerce de alimentos.',
    '<p>El marketing digital ha transformado la forma en que los negocios de alimentos se conectan con sus clientes. Desde el SEO hasta las redes sociales, cada estrategia suma...</p>',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600',
    'marketing', 'marketing digital,ecommerce,redes sociales,posicionamiento web', '8 min', 1, '2024-11-01', 'admin'),

(1, 'Receta: Papas enchiladas caseras en 10 minutos',
    'receta-papas-enchiladas-caseras',
    'La receta más buscada de nuestra comunidad: papas enchiladas auténticas y fáciles.',
    '<p>Esta es la receta que mamá Elena ha perfeccionado en 30 años de hacer antojitos mexicanos...</p><h2>Ingredientes</h2><ul><li>Papas medianas</li><li>Chile piquín al gusto</li><li>Chamoy</li><li>Limón</li></ul>',
    'https://images.unsplash.com/photo-1613514785940-daed07799d9b?w=600',
    'recetas', 'receta,papas enchiladas,antojitos mexicanos', '3 min', 1, '2024-10-25', 'admin');
GO

-- ============================================================
-- DATOS DE PRUEBA — Leads
-- ============================================================
INSERT INTO Leads (Nombre, Email, Telefono, TipoConsulta, Mensaje, ConsentEmail, Fuente, Estado, CreadoPor)
VALUES
('Juan Pérez',     'juan.p@email.com',  '+52 55 1111 2222', 'pedido',       'Quiero hacer un pedido grande para una fiesta. ¿Tienen opciones para eventos?', 1, 'formulario', 'contactado', 'sistema'),
('Laura Sánchez',  'laura.s@email.com', NULL,                'distribuidor', 'Tengo una tienda en Guadalajara y me interesa ser distribuidora de sus productos.', 1, 'formulario', 'nuevo', 'sistema'),
('Pedro Herrera',  'pedro.h@email.com', '+52 33 5555 6666', 'otro',         'Excelente servicio. Solo quería comentar que los smoothies son los mejores que he probado.', 0, 'popup', 'cerrado', 'sistema');
GO

-- ============================================================
-- VISTAS ÚTILES
-- ============================================================

-- Vista: Productos activos con categoría
CREATE VIEW vw_ProductosActivos AS
SELECT
    p.ProductoID,
    p.Nombre AS Producto,
    c.Nombre AS Categoria,
    p.Precio,
    p.Stock,
    p.Destacado,
    p.Tags,
    p.ImagenURL
FROM Productos p
INNER JOIN Categorias c ON p.CategoriaID = c.CategoriaID
WHERE p.Activo = 1 AND c.Activo = 1;
GO

-- Vista: Leads sin atender
CREATE VIEW vw_LeadsNuevos AS
SELECT
    LeadID,
    Nombre,
    Email,
    Telefono,
    TipoConsulta,
    SUBSTRING(Mensaje, 1, 100) AS ResumenMensaje,
    FechaCreacion
FROM Leads
WHERE Estado = 'nuevo' AND Activo = 1;
GO

-- Vista: Resumen testimonios aprobados
CREATE VIEW vw_Testimonios AS
SELECT
    TestimonioID,
    NombreAutor,
    RolAutor,
    Calificacion,
    SUBSTRING(Texto, 1, 200) AS TextoResumen,
    FechaCreacion
FROM Testimonios
WHERE Aprobado = 1 AND Activo = 1
ORDER BY (SELECT NULL);  -- necesario para TOP
GO

-- Vista: Artículos publicados del blog
CREATE VIEW vw_BlogPublicado AS
SELECT
    b.ArticuloID,
    b.Titulo,
    b.Slug,
    b.Extracto,
    b.Categoria,
    b.Tags,
    b.TiempoLectura,
    b.Vistas,
    b.FechaPublicacion,
    u.Nombre + ' ' + ISNULL(u.Apellido,'') AS Autor
FROM Blog b
LEFT JOIN Usuarios u ON b.UsuarioID = u.UsuarioID
WHERE b.Publicado = 1 AND b.Activo = 1;
GO

-- ============================================================
-- STORED PROCEDURES ÚTILES
-- ============================================================

-- SP: Buscar productos por categoría
CREATE PROCEDURE sp_GetProductosByCategoria
    @CategoriaSlug NVARCHAR(80)
AS
BEGIN
    SELECT * FROM vw_ProductosActivos
    WHERE Categoria = (SELECT Nombre FROM Categorias WHERE Slug = @CategoriaSlug AND Activo = 1)
    ORDER BY Destacado DESC, Producto ASC;
END
GO

-- SP: Registrar nuevo lead desde formulario
CREATE PROCEDURE sp_InsertarLead
    @Nombre       NVARCHAR(150),
    @Email        NVARCHAR(200),
    @Telefono     NVARCHAR(30)  = NULL,
    @TipoConsulta NVARCHAR(80)  = NULL,
    @Mensaje      NVARCHAR(2000),
    @ConsentEmail BIT           = 0,
    @Fuente       NVARCHAR(100) = 'formulario'
AS
BEGIN
    INSERT INTO Leads (Nombre, Email, Telefono, TipoConsulta, Mensaje, ConsentEmail, Fuente)
    VALUES (@Nombre, @Email, @Telefono, @TipoConsulta, @Mensaje, @ConsentEmail, @Fuente);
    SELECT SCOPE_IDENTITY() AS NuevoLeadID;
END
GO

-- ============================================================
-- CONSULTAS DE VERIFICACIÓN
-- ============================================================
PRINT '✅ Base de datos DeliciasSnackDB creada exitosamente';
PRINT '   Tablas: Categorias, Productos, Usuarios, Leads, Pedidos, DetallePedido, Testimonios, Blog';
PRINT '   Vistas: vw_ProductosActivos, vw_LeadsNuevos, vw_Testimonios, vw_BlogPublicado';
PRINT '   SPs: sp_GetProductosByCategoria, sp_InsertarLead';
PRINT '';

SELECT 'Categorias' AS Tabla, COUNT(*) AS Registros FROM Categorias
UNION ALL
SELECT 'Productos',  COUNT(*) FROM Productos
UNION ALL
SELECT 'Usuarios',   COUNT(*) FROM Usuarios
UNION ALL
SELECT 'Testimonios',COUNT(*) FROM Testimonios
UNION ALL
SELECT 'Leads',      COUNT(*) FROM Leads
UNION ALL
SELECT 'Blog',       COUNT(*) FROM Blog;
GO
