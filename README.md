# API REST - Biblioteca Digital

## 1. Descripción del proyecto

Este proyecto consiste en el desarrollo de una API REST
para administrar una biblioteca digital mediante Node.js,
Express y SQLite.

La aplicación permite registrar, consultar, actualizar y
eliminar libros, así como gestionar préstamos y devoluciones
de manera persistente.

El proyecto fue desarrollado como parte de la asignatura
Tecnologías de construcción de servicios web de la
Universidad del Valle de México (UVM).

## 2. Objetivos

- Implementar un servidor HTTP mediante Express.
- Desarrollar endpoints siguiendo los principios REST.
- Implementar operaciones CRUD para administrar libros.
- Gestionar préstamos y devoluciones mediante transacciones.
- Validar los datos recibidos por la API.
- Implementar un manejo centralizado de errores.
- Garantizar la integridad referencial de la base de datos.
- Organizar el código mediante una arquitectura por capas.
- Utilizar Git y GitHub para el control de versiones.

## 3. Tecnologías utilizadas

| Tecnología | Función |
|---|---|
| Node.js | Entorno de ejecución de JavaScript |
| Express | Framework para desarrollar la API REST |
| SQLite | Base de datos relacional |
| better-sqlite3 | Conexión y operaciones con SQLite |
| dotenv | Administración de variables de entorno |
| Nodemon | Reinicio automático del servidor |
| REST Client | Ejecución de pruebas HTTP |
| Visual Studio Code | Entorno de desarrollo |
| Git | Control de versiones |
| GitHub | Alojamiento del repositorio |

## 4. Arquitectura del proyecto

La aplicación utiliza una arquitectura por capas que
separa las responsabilidades del sistema.

- Rutas: definen los endpoints y métodos HTTP.
- Controladores: procesan solicitudes y validan las
  reglas de negocio.
- Modelos: realizan consultas y transacciones SQL.
- Middlewares: registran peticiones y administran errores.
- Configuración: establece la conexión con SQLite.
- Utilidades: proporcionan clases auxiliares.

### Estructura de archivos

```text
biblioteca-api/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── libros.controller.js
│   │   └── prestamos.controller.js
│   ├── middlewares/
│   │   ├── errorHandler.js
│   │   └── logger.js
│   ├── models/
│   │   ├── libros.model.js
│   │   └── prestamos.model.js
│   ├── routes/
│   │   ├── libros.routes.js
│   │   └── prestamos.routes.js
│   ├── utils/
│   │   └── httpError.js
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── requests.http
├── PREGUNTAS.md
└── README.md
```

## 5. Requisitos previos

- Node.js 18 o superior, en una versión compatible
  con las dependencias instaladas.
- npm.
- Git.
- Visual Studio Code (recomendado).
- Extensión REST Client (recomendada para las pruebas).

## 6. Instalación y ejecución

### 6.1. Clonar el repositorio

Clonar el repositorio público e ingresar a la carpeta del proyecto:

```bash
git clone https://github.com/CamiloBR17/biblioteca-api.git
cd biblioteca-api
```

### 6.2. Instalar las dependencias

```bash
npm install
```

### 6.3. Configurar las variables de entorno

Crear un archivo llamado `.env` en la raíz del proyecto,
utilizando `.env.example` como referencia.

En PowerShell:

```powershell
Copy-Item .env.example .env
```

En Git Bash, Linux o macOS:

```bash
cp .env.example .env
```

Contenido del archivo:

```env
PORT=3000
DB_FILE=biblioteca.db
```

La base de datos SQLite y sus tablas se generan
automáticamente al iniciar la aplicación.

### 6.4. Ejecutar el servidor

Modo de desarrollo:

```bash
npm run dev
```

Modo normal:

```bash
npm start
```

El servidor estará disponible en:

http://localhost:3000

La dirección base de la API es:

http://localhost:3000/api

## 7. Modelo de datos

### Tabla libros

| Campo | Tipo | Restricción |
|---|---|---|
| id | INTEGER | Llave primaria autoincremental |
| titulo | TEXT | Obligatorio |
| autor | TEXT | Obligatorio |
| anio | INTEGER | Opcional |
| isbn | TEXT | Único |
| disponible | INTEGER | Valor inicial 1 |

### Tabla prestamos

| Campo | Tipo | Restricción |
|---|---|---|
| id | INTEGER | Llave primaria autoincremental |
| libro_id | INTEGER | Llave foránea |
| nombre_usuario | TEXT | Obligatorio |
| fecha_prestamo | TEXT | Generada automáticamente |
| fecha_devolucion | TEXT | Nula hasta la devolución |

La relación entre libros y préstamos es de uno a muchos.
Un libro puede tener varios préstamos históricos, pero
únicamente debe tener un préstamo activo a la vez.

SQLite representa los valores booleanos mediante
los números 1 (verdadero) y 0 (falso).

## 8. Endpoints de la API

| Método | Endpoint | Descripción | HTTP |
|---|---|---|---|
| GET | /api/libros | Listar libros | 200 |
| GET | /api/libros/:id | Consultar un libro | 200 |
| POST | /api/libros | Registrar un libro | 201 |
| PUT | /api/libros/:id | Actualizar un libro | 200 |
| DELETE | /api/libros/:id | Eliminar un libro | 204 |
| POST | /api/prestamos | Registrar préstamo | 201 |
| PUT | /api/prestamos/:id/devolver | Registrar devolución | 200 |
| GET | /api/prestamos | Listar préstamos | 200 |

El endpoint GET /api/libros también permite filtrar
los resultados mediante el parámetro autor.

## 9. Ejemplos de peticiones y respuestas

### 9.1. Registrar un libro

POST /api/libros

Cuerpo de la petición:

```json
{
    "titulo": "El Aleph",
    "autor": "Jorge Luis Borges",
    "anio": 1949,
    "isbn": "111"
}
```

Respuesta esperada: HTTP 201 Created.

```json
{
    "id": 1,
    "titulo": "El Aleph",
    "autor": "Jorge Luis Borges",
    "anio": 1949,
    "isbn": "111",
    "disponible": 1
}
```

### 9.2. Listar libros

GET /api/libros

Respuesta esperada: HTTP 200 OK.

```json
[
    {
        "id": 1,
        "titulo": "El Aleph",
        "autor": "Jorge Luis Borges",
        "anio": 1949,
        "isbn": "111",
        "disponible": 1
    }
]
```

### 9.3. Consultar un libro por ID

GET /api/libros/1

Respuesta esperada: HTTP 200 OK.

```json
{
    "id": 1,
    "titulo": "El Aleph",
    "autor": "Jorge Luis Borges",
    "anio": 1949,
    "isbn": "111",
    "disponible": 1
}
```

### 9.4. Filtrar libros por autor

GET /api/libros?autor=Borges

Respuesta esperada: HTTP 200 OK.

```json
[
    {
        "id": 1,
        "titulo": "El Aleph",
        "autor": "Jorge Luis Borges",
        "anio": 1949,
        "isbn": "111",
        "disponible": 1
    }
]
```

### 9.5. Actualizar un libro

PUT /api/libros/1

Cuerpo de la petición:

```json
{
    "titulo": "El Aleph - Edicion especial",
    "autor": "Jorge Luis Borges",
    "anio": 1949,
    "isbn": "111"
}
```

Respuesta esperada: HTTP 200 OK.

```json
{
    "id": 1,
    "titulo": "El Aleph - Edicion especial",
    "autor": "Jorge Luis Borges",
    "anio": 1949,
    "isbn": "111",
    "disponible": 1
}
```

### 9.6. Eliminar un libro

DELETE /api/libros/3

Respuesta esperada: HTTP 204 No Content.

No se devuelve un cuerpo de respuesta.

El identificador debe corresponder a un libro existente
que no tenga préstamos registrados.

### 9.7. Registrar un préstamo

POST /api/prestamos

Cuerpo de la petición:

```json
{
    "libro_id": 1,
    "nombre_usuario": "Ana"
}
```

Respuesta esperada: HTTP 201 Created.

```json
{
    "id": 1,
    "libro_id": 1,
    "nombre_usuario": "Ana",
    "fecha_prestamo": "2026-12-06 19:29:00",
    "fecha_devolucion": null
}
```

Al registrar el préstamo, la disponibilidad del libro
cambia automáticamente de 1 a 0.

### 9.8. Registrar una devolución

PUT /api/prestamos/1/devolver

Respuesta esperada: HTTP 200 OK.

```json
{
    "id": 1,
    "libro_id": 1,
    "nombre_usuario": "Ana",
    "fecha_prestamo": "2026-12-06 19:29:00",
    "fecha_devolucion": "2026-12-06 19:35:50"
}
```

Al registrar la devolución, la disponibilidad del
libro regresa automáticamente a 1.

### 9.9. Consultar el historial de préstamos

GET /api/prestamos

Respuesta esperada: HTTP 200 OK.

```json
[
    {
        "id": 1,
        "libro_id": 1,
        "nombre_usuario": "Ana",
        "fecha_prestamo": "2026-12-06 19:29:00",
        "fecha_devolucion": "2026-12-06 19:35:50",
        "titulo": "El Aleph - Edicion especial"
    }
]
```

Los identificadores y las fechas de los ejemplos
corresponden a datos de prueba y pueden variar en
otras ejecuciones.

## 10. Reglas de negocio

- El título y el autor son obligatorios.
- No se permiten ISBN duplicados.
- No se pueden consultar recursos inexistentes.
- El identificador del libro en un préstamo debe
  ser un número entero positivo.
- El nombre del usuario es obligatorio.
- No se puede prestar un libro que no está disponible.
- Al prestar un libro, su disponibilidad cambia a 0.
- Al devolver un libro, su disponibilidad cambia a 1.
- No se puede devolver un préstamo dos veces.
- No se pueden eliminar libros con préstamos registrados.
- Los préstamos y devoluciones utilizan transacciones.
- Las consultas SQL utilizan parámetros para prevenir
  la inyección SQL en los valores recibidos.

## 11. Manejo de errores

La API implementa un middleware global de errores
que devuelve respuestas en formato JSON.

| Código HTTP | Descripción |
|---|---|
| 200 | Operación exitosa |
| 201 | Recurso creado correctamente |
| 204 | Eliminación exitosa sin contenido |
| 400 | Datos inválidos o incompletos |
| 404 | Recurso no encontrado |
| 409 | Conflicto con las reglas de negocio |
| 500 | Error interno del servidor |

### Error 400: campos obligatorios

```json
{
    "error": "titulo y autor son obligatorios"
}
```

### Error 404: libro inexistente

```json
{
    "error": "Libro no encontrado"
}
```

### Error 409: ISBN duplicado

```json
{
    "error": "El ISBN ya existe"
}
```

### Error 409: libro no disponible

```json
{
    "error": "El libro no esta disponible"
}
```

### Error 409: devolución duplicada

```json
{
    "error": "El prestamo ya fue devuelto"
}
```

## 12. Pruebas de funcionamiento

El archivo requests.http contiene 25 peticiones
para verificar el funcionamiento de la API.

Para ejecutarlas:

1. Instalar la extensión REST Client en Visual Studio Code.
2. Iniciar el servidor mediante npm run dev.
3. Abrir el archivo requests.http.
4. Ejecutar cada petición mediante Send Request.
5. Comprobar el código HTTP y el contenido de la respuesta.

Para reproducir las pruebas, se recomienda utilizar una base de datos
nueva y ejecutar las peticiones en el orden indicado. Una clonación
del repositorio no incluye la base de datos local original.

Si ya existen datos que se desean conservar, se puede utilizar un
archivo de base de datos nuevo (por ejemplo, `biblioteca_pruebas.db`),
configurando `DB_FILE` en `.env` y reiniciando el servidor. No es
necesario eliminar la base de datos original.

Al inicio de `requests.http` se encuentran las siguientes variables:

```http
@base = http://localhost:3000/api
@libroId = 1
@segundoLibroId = 2
@prestamoId = 1
```

Estos identificadores son los esperados en una base de datos nueva.
Comprueba el campo `id` de las respuestas de las peticiones 1, 9 y 14
y actualiza, respectivamente, `libroId`, `segundoLibroId` y
`prestamoId` si los valores generados son diferentes.

Ejecuta las peticiones de creación, eliminación y devolución una sola
vez, salvo cuando se solicite expresamente repetir una operación
para comprobar un error controlado.

Durante la ejecución original de la práctica, el segundo libro
utilizado para comprobar la eliminación recibió el ID 3 debido
al mecanismo de autoincremento de SQLite. La tabla siguiente
documenta los resultados de aquella ejecución.

### Resultados de las pruebas

| No. | Prueba | HTTP | Resultado |
|---|---|---|---|
| 1 | Crear primer libro | 201 | Correcto |
| 2 | Listar libros | 200 | Correcto |
| 3 | Consultar libro por ID | 200 | Correcto |
| 4 | Filtrar libros por autor | 200 | Correcto |
| 5 | Crear libro sin autor | 400 | Correcto |
| 6 | Registrar ISBN duplicado | 409 | Correcto |
| 7 | Consultar libro inexistente | 404 | Correcto |
| 8 | Actualizar libro | 200 | Correcto |
| 9 | Crear segundo libro | 201 | Correcto |
| 10 | Eliminar segundo libro | 204 | Correcto |
| 11 | Verificar eliminación | 404 | Correcto |
| 12 | Listar libros restantes | 200 | Correcto |
| 13 | Listar préstamos inicialmente | 200 | Correcto |
| 14 | Registrar préstamo | 201 | Correcto |
| 15 | Comprobar disponibilidad igual a 0 | 200 | Correcto |
| 16 | Intentar préstamo duplicado | 409 | Correcto |
| 17 | Registrar préstamo sin usuario | 400 | Correcto |
| 18 | Prestar libro inexistente | 404 | Correcto |
| 19 | Listar préstamos registrados | 200 | Correcto |
| 20 | Eliminar libro con préstamos | 409 | Correcto |
| 21 | Registrar devolución | 200 | Correcto |
| 22 | Comprobar disponibilidad igual a 1 | 200 | Correcto |
| 23 | Intentar devolución duplicada | 409 | Correcto |
| 24 | Devolver préstamo inexistente | 404 | Correcto |
| 25 | Consultar historial de préstamos | 200 | Correcto |

## 13. Control de versiones

El proyecto utiliza Git para administrar el historial
de cambios mediante commits descriptivos.

Se utilizaron dos ramas principales:

- main: rama principal del proyecto.
- feature/prestamos: rama destinada al desarrollo
  de préstamos, devoluciones y pruebas HTTP.

La funcionalidad de préstamos, devoluciones, pruebas
y documentación fue integrada correctamente en la
rama principal main mediante el Pull Request #1.

- [Repositorio del proyecto](https://github.com/CamiloBR17/biblioteca-api)
- [Pull Request #1](https://github.com/CamiloBR17/biblioteca-api/pull/1)

Se conservaron los nueve commits originales de
desarrollo mediante un commit de integración,
obteniendo un historial de diez commits hasta
el momento de completar el Pull Request.

El archivo .gitignore excluye las dependencias,
las variables de entorno privadas y los archivos
generados por SQLite.

## 14. Mejoras futuras

- Implementar autenticación y autorización de usuarios.
- Incorporar validaciones de datos más avanzadas.
- Implementar paginación y filtros adicionales.
- Desarrollar pruebas automatizadas.
- Agregar límites de peticiones.
- Desplegar la API en un entorno de producción.
- Fortalecer el control de concurrencia de las
  operaciones de préstamo.

## 15. Preguntas de reflexión

Las respuestas a las preguntas de aprendizaje
se encuentran en el archivo PREGUNTAS.md.

## 16. Autor

**Juan Camilo Bedoya Restrepo**

Universidad del Valle de México (UVM)

Asignatura: Tecnologías de construcción de servicios web.

Actividad: API Express Node.

Fecha: 6 de diciembre de 2026.
