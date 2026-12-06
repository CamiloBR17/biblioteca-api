# Preguntas de aprendizaje

**Actividad:** API Express Node

**Alumno:** Juan Camilo Bedoya Restrepo

**Universidad:** Universidad del Valle de México (UVM)

**Asignatura:** Tecnologías de construcción de servicios web

**Fecha:** 6 de diciembre de 2026

---

## 1. ¿Qué es una API REST y qué diferencia hay entre los métodos GET, POST, PUT y DELETE?

Una API REST es una interfaz que permite la comunicación
entre aplicaciones mediante un estilo arquitectónico
basado en recursos, utilizando habitualmente el protocolo
HTTP para intercambiar información entre un cliente y
un servidor.

Durante esta práctica desarrollé una API REST para
administrar una biblioteca digital, utilizando los
siguientes métodos:

- GET: permite consultar información. Lo utilicé para
  listar libros, buscar libros por identificador y
  consultar el historial de préstamos.
- POST: permite enviar información para crear recursos.
  Lo utilicé para registrar libros y préstamos.
- PUT: permite actualizar la información de un recurso.
  Lo utilicé para modificar libros y registrar devoluciones.
- DELETE: permite eliminar recursos. Lo utilicé para
  eliminar libros que no tenían préstamos asociados.

Cada método cumple una responsabilidad diferente y
permite organizar las operaciones de la API de manera
estandarizada.

## 2. ¿Qué es un middleware en Express? Da un ejemplo de uno que hayas usado en la práctica.

Un middleware en Express es una función que participa
en el procesamiento de una petición HTTP antes de
generar la respuesta definitiva al cliente.

Estas funciones pueden acceder a la petición, a la
respuesta y a la función next(), que permite continuar
con el siguiente middleware o controlador.

Durante la práctica implementé un middleware llamado
logger.js, encargado de registrar en la consola el
método HTTP y la ruta de cada petición.

```javascript
module.exports = (req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
};
```

También implementé errorHandler.js para centralizar
el manejo de errores y devolver respuestas en formato
JSON, facilitando la identificación de problemas y
manteniendo una estructura uniforme en las respuestas
de la API.

## 3. ¿Por qué usamos .env y por qué no debe subirse a GitHub?

El archivo .env permite almacenar variables de entorno
que pueden cambiar dependiendo del entorno donde se
ejecute una aplicación.

En mi proyecto utilicé este archivo para configurar
el puerto del servidor y el nombre de la base de datos.

```env
PORT=3000
DB_FILE=biblioteca.db
```

Este archivo no debe publicarse en GitHub porque,
en proyectos reales, puede contener información
confidencial, como contraseñas, credenciales de bases
de datos, claves de API y otros datos sensibles.

Aunque las variables utilizadas en esta práctica no
contienen secretos, incorporé el archivo .env en
.gitignore como una buena práctica de seguridad.

Adicionalmente, creé .env.example para proporcionar
una referencia de las variables necesarias sin
exponer configuraciones privadas.

## 4. ¿Qué diferencia hay entre los códigos 400, 404 y 409? ¿En qué caso de tu API usaste cada uno?

Los códigos de estado HTTP permiten comunicar al
cliente el resultado de una petición.

- 400 Bad Request: indica que la petición contiene
  información inválida o incompleta.
- 404 Not Found: indica que el recurso solicitado
  no existe.
- 409 Conflict: indica que la petición presenta un
  conflicto con el estado actual de un recurso o
  con una regla del sistema.

Durante las pruebas de mi API comprobé los siguientes
casos:

| Código | Situación comprobada |
|---|---|
| 400 | Registrar un libro sin autor |
| 400 | Registrar un préstamo sin nombre de usuario |
| 404 | Consultar un libro inexistente |
| 404 | Intentar prestar un libro inexistente |
| 404 | Devolver un préstamo inexistente |
| 409 | Registrar un ISBN duplicado |
| 409 | Prestar un libro que no está disponible |
| 409 | Eliminar un libro con préstamos registrados |
| 409 | Intentar devolver dos veces un préstamo |

Estas validaciones permiten que el cliente conozca
la causa del problema y pueda corregir su solicitud
cuando corresponda.

## 5. ¿Qué es una llave foránea y qué problema resuelve en la relación libros-préstamos?

Una llave foránea es un campo de una tabla que hace
referencia a una llave primaria o clave única de otra
tabla, permitiendo establecer relaciones entre los
registros y mantener la integridad referencial.

En mi base de datos, el campo libro_id de la tabla
prestamos hace referencia al campo id de la tabla
libros.

```sql
libro_id INTEGER NOT NULL REFERENCES libros(id)
```

También habilité las restricciones de llaves foráneas
en SQLite mediante la siguiente instrucción:

```javascript
db.pragma('foreign_keys = ON');
```

Esta relación evita que se registren préstamos
asociados a libros inexistentes y que se eliminen
libros que tienen préstamos registrados.

Durante la prueba número 20 intenté eliminar el
libro con ID 1, que tenía un préstamo asociado.
La API rechazó correctamente la operación mediante
el código HTTP 409 Conflict.

De esta manera comprobé que la base de datos mantiene
la consistencia de las relaciones entre sus tablas.

## 6. ¿Qué ventajas tiene separar el código en rutas, controladores y modelos?

Separar el código en rutas, controladores y modelos
permite distribuir las responsabilidades del sistema
y evitar que toda la lógica de la aplicación se
concentre en un solo archivo.

Durante el desarrollo organicé mi proyecto de la
siguiente manera:

- Rutas: identifican los endpoints y métodos HTTP,
  vinculándolos con las funciones correspondientes.
- Controladores: procesan las solicitudes, validan
  los datos y aplican las reglas de negocio.
- Modelos: ejecutan las consultas y transacciones
  necesarias en la base de datos.

Por ejemplo, al registrar un préstamo, la ruta recibe
la petición POST, el controlador verifica que el libro
exista y esté disponible, y el modelo registra el
préstamo mediante una transacción en SQLite.

Esta separación facilita el mantenimiento, la
reutilización del código, la identificación de errores
y la incorporación de nuevas funcionalidades.

También permite desarrollar cada componente de forma
más organizada y facilita la implementación de
pruebas automatizadas en el futuro.

## 7. ¿Qué es una inyección SQL y cómo la evitaste (por ejemplo, con consultas parametrizadas)?

Una inyección SQL es una vulnerabilidad de seguridad
que ocurre cuando una aplicación incorpora datos
proporcionados por un usuario directamente dentro de
una instrucción SQL sin separarlos adecuadamente de
la consulta.

Esto puede permitir que un atacante modifique la
estructura de una consulta para acceder, alterar
o eliminar información sin autorización.

En mi proyecto utilicé consultas parametrizadas
mediante better-sqlite3.

Por ejemplo:

```javascript
const porId = (id) => {
    return db.prepare(
        'SELECT * FROM libros WHERE id = ?'
    ).get(id);
};
```

El signo de interrogación funciona como un marcador
de posición que recibe el valor del identificador
por separado de la instrucción SQL.

También utilicé este mecanismo en las operaciones
de inserción, actualización y eliminación.

De esta manera, los datos proporcionados por el
usuario se interpretan como valores y no como
instrucciones ejecutables de SQL.

## 8. ¿Qué diferencia hay entre git commit, git push y un Pull Request?

Git es un sistema de control de versiones que permite
registrar y administrar los cambios realizados en
un proyecto de software.

Los conceptos utilizados en esta práctica cumplen
funciones diferentes:

- git commit: registra los cambios preparados en el
  historial del repositorio local, acompañados de un
  mensaje descriptivo.
- git push: envía los commits locales a un repositorio
  remoto, como GitHub.
- Pull Request: es una solicitud para revisar e
  integrar los cambios de una rama en otra.

Durante el desarrollo realicé commits independientes
para registrar la configuración inicial, el servidor,
la base de datos, los modelos, los controladores,
las rutas y las pruebas.

También creé la rama feature/prestamos para desarrollar
la funcionalidad de préstamos y devoluciones sin
modificar directamente la rama principal main.

El Pull Request permite revisar estos cambios antes
de integrarlos en la rama principal, manteniendo un
historial organizado y facilitando la colaboración
entre desarrolladores.

## 9. ¿Qué dificultad fue la más grande de la práctica y cómo la resolviste?

Una de las principales dificultades que enfrenté
durante esta práctica fue comprender cómo gestionar
los identificadores autoincrementales de SQLite y
cómo mantener la consistencia de los datos durante
las pruebas de la API.

Al realizar las pruebas de creación y eliminación
de libros, observé que los identificadores no siempre
coincidían con los valores utilizados originalmente
en el archivo requests.http.

Esto ocurrió porque SQLite conserva el mecanismo de
autoincremento y no reutiliza automáticamente los
identificadores de los registros eliminados.

Para resolverlo, consulté nuevamente el listado de
libros, identifiqué los registros existentes y
actualicé las peticiones HTTP con los identificadores
correctos.

Otra dificultad importante fue comprender cómo
coordinar el registro de un préstamo con el cambio
de disponibilidad del libro.

Para solucionar esta situación utilicé transacciones
de SQLite, que permiten ejecutar ambas operaciones
como una unidad y revertir los cambios si ocurre
un error.

Finalmente, realicé pruebas individuales para verificar
el comportamiento de los endpoints, los códigos HTTP
y las reglas de negocio.

Esta experiencia me permitió comprender la importancia
de verificar el estado real de una base de datos y
realizar pruebas de manera ordenada antes de
considerar terminada una funcionalidad.

## 10. Si esta API fuera a producción, ¿qué le faltaría? (Piensa en autenticación, pruebas automáticas, despliegue, límites de peticiones, etc.)

Aunque la API desarrollada cumple con los requisitos
funcionales de la práctica, considero que sería
necesario incorporar diversas mejoras antes de
utilizarla en un entorno de producción.

Entre las principales mejoras se encuentran:

- Autenticación: implementar mecanismos seguros para
  identificar a los usuarios, por ejemplo, mediante JWT.
- Autorización: establecer roles y permisos para
  administradores, bibliotecarios y usuarios.
- Validación avanzada: utilizar herramientas como
  Zod o express-validator para comprobar los tipos,
  formatos y restricciones de los datos.
- Pruebas automatizadas: incorporar pruebas unitarias,
  de integración y de endpoints mediante herramientas
  como Jest y Supertest.
- Límites de peticiones: implementar rate limiting
  para prevenir abusos y solicitudes excesivas.
- Seguridad: utilizar HTTPS, proteger las credenciales
  y configurar correctamente los accesos.
- Control de concurrencia: fortalecer las restricciones
  para impedir préstamos simultáneos del mismo libro
  incluso cuando existen varios procesos o instancias.
- Monitoreo: incorporar registros estructurados,
  métricas y alertas para detectar fallos.
- Respaldo de información: implementar mecanismos
  de respaldo y recuperación de la base de datos.
- Despliegue: publicar la aplicación en una
  infraestructura adecuada para su funcionamiento
  continuo.
- Documentación: integrar herramientas como OpenAPI
  y Swagger para facilitar el consumo de la API.

Considero que estas mejoras permitirían transformar
la solución académica en una aplicación más segura,
confiable, escalable y mantenible.

---

## Reflexión final

El desarrollo de esta práctica me permitió integrar
conocimientos relacionados con la construcción de
servicios web, las bases de datos relacionales, el
manejo de errores, las reglas de negocio y el control
de versiones.

Mediante Node.js, Express y SQLite desarrollé una
API REST organizada por capas, capaz de administrar
libros, préstamos y devoluciones.

La ejecución de 25 pruebas HTTP me permitió comprobar
el comportamiento de los ocho endpoints obligatorios,
incluyendo operaciones exitosas y situaciones de error
controladas.

Asimismo, comprendí la importancia de las transacciones,
las consultas parametrizadas y la integridad referencial
para mantener la consistencia y seguridad de la
información.

Finalmente, el uso de Git y el trabajo con ramas me
permitieron organizar el desarrollo de manera progresiva,
aplicando buenas prácticas de ingeniería de software
que considero fundamentales para mi formación profesional.
