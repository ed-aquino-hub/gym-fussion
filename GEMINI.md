📘 Contexto General del Sistema — FUSSION GYM (Versión Estandarizada)

FUSSION es un ecosistema digital compuesto por tres aplicaciones que funcionan de manera integrada para gestionar un gimnasio moderno, con un sistema de gamificación que incentiva la actividad física mediante puntos, niveles y premios:

front-fussion — Aplicación web para clientes y administradores.

back-fussion — API REST construida con NestJS, Prisma y MySQL.

app-fussion — Aplicación móvil para administradores, desarrollada con React Native + Expo Router.

El sistema gestiona asistencia, clientes, ejercicios, rutinas, niveles, puntos, membresías y premios.
La gamificación se activa mediante códigos QR ubicados en máquinas y ejercicios (emulados digitalmente).

🧭 Guía de Arquitectura y Convenciones del Proyecto (Documento Oficial)

Este documento es la fuente única de verdad para decisiones técnicas, arquitectura y convenciones de desarrollo.
Todo el proyecto debe seguir estrictamente estas reglas.

⚙️ Convenciones Críticas (Puntos Clave)
Lenguaje y estilo

Todo el contenido del proyecto debe estar en español: código, comentarios, variables, funciones, DTOs, módulos, etc.

Terminología estándar obligatoria:

Cliente

Administrador

Ejercicio

Membresía

Puntos / Nivel / Premio

FUSSION (nunca usar variaciones)

🗄️ Base de Datos

ORM: Prisma

Motor principal: MySQL

El campo de contraseña del usuario siempre se llama password.
Todo DTO debe respetarlo estrictamente.

Ejemplo (extracto):

password String @db.VarChar(255)

🌐 Backend — Convenciones (NestJS)
Prefijo global obligatorio

Todas las rutas expuestas por la API deben comenzar con:

/api


Ejemplo:

GET http://localhost:3001/api/usuarios

Validaciones obligatorias

Se usan class-validator y class-transformer.

Debe existir un ValidationPipe global con:

whitelist: true

forbidNonWhitelisted: true

CORS

Habilitado globalmente para permitir comunicación con front y app.

Autenticación

Manejo con Passport.js usando estrategia JWT (passport-jwt).

Todas las rutas protegidas requieren token.

Servicios externos

Cloudinary para manejo de imágenes:

Configurado en src/config/cloudinary.config.ts.

Estructura de módulos (back-fussion)

Ubicados en src/modules.

Módulos actuales base:

auth — Login y manejo de JWT.

clientes — Gestión de clientes del gimnasio.

administradores — Usuarios internos; permisos.

ejercicios — Videos, puntos y descripciones.

categorias — Clasificación de ejercicios o productos.

premios — Gestión de recompensas disponibles.

dashboard — Métricas para el panel administrativo.

productos — Productos para venta (opcional).

asistencias — Registro de ingreso al gimnasio.

🖥️ Frontend — Convenciones (front-fussion)
Configuración del backend

La URL del backend se centraliza en:

src/config/environments.ts


Nunca se deben hardcodear URLs.

Llamadas a la API

Centralizadas en:

src/services/api.ts


Siempre usando axios con interceptor para agregar JWT.

Gestión de sesión

Debe existir un SessionContext.tsx que maneje:

Token

Rol del usuario

Datos básicos del perfil

📱 Aplicación Móvil — Convenciones (app-fussion)

Desarrollada con React Native + Expo Router.

Dirigida principalmente a administradores.

Funciones principales:

Escaneo del QR del cliente.

Registro de asistencia.

Validación de premios por reclamar.

Consulta rápida del perfil del cliente.

🎮 Mecánica del Sistema de Gamificación

Los clientes ganan puntos por completar ejercicios dentro del gimnasio.

Cada máquina o ejercicio tiene un código QR único para:

Identificar el ejercicio.

Mostrar video tutorial.

Registrar los puntos asignados por el administrador.

El cliente escanea el QR desde la web para:

Registrar el ejercicio.

Obtener puntos.

Avanzar de nivel.

Los puntos acumulados permiten:

Reclamar premios.

Subir de nivel.

El administrador puede validar reclamos desde la app móvil.

🧍‍♂️ Tipos de Usuarios
1. Cliente

Puede:

Ingresar con usuario/contraseña.

Mostrar su QR personal para identificar ingreso.

Ver sus puntos, nivel y progreso.

Escanear QRs de ejercicios.

Acceder a videos tutoriales.

Canjear premios.

Ver su historial de asistencia y ejercicios.

2. Administrador

Puede:

Acceder a sistema web y app móvil.

Escanear el QR del cliente para registrar asistencia.

Verificar si un cliente tiene premios pendientes.

Administrar ejercicios (videos, puntos).

Gestionar clientes, membresías y premios.

Ver el panel administrativo con:

Niveles

Puntos

Asistencias

Membresías

Premios

Actividad general del gimnasio

🧱 Arquitectura del Sistema
front-fussion (Web)

Framework: React / Next.js

Funciones clave:

Login

Dashboard de administrador

Gestión de ejercicios y premios

Vista cliente de gamificación

back-fussion (API REST)

Framework: NestJS

ORM: Prisma

Base de datos: MySQL

Funciones clave:

Gestión de usuarios, niveles, puntos

Registro de asistencia

Gestión de ejercicios

QRs únicos

Control de premios

app-fussion (Móvil)

Framework: React Native + Expo Router

Funciones clave:

Escaneo de QR del cliente

Registro de ingreso

Validación de premios

Consulta rápida de estado del cliente

🎯 Objetivos del Sistema FUSSION

Automatizar la gestión interna de un gimnasio.

Implementar un sistema de gamificación moderno para motivar al cliente.

Integrar asistencia, membresías y progreso en una sola plataforma.

Crear un ecosistema escalable Web + Móvil.

Facilitar verificaciones rápidas mediante QR.

🔧 Lineamientos para Gemini (Cómo debe responder)

Gemini debe:

Mantener coherencia con esta arquitectura y terminología.

Asumir siempre la existencia de:

front-fussion

back-fussion

app-fussion

Utilizar:

NestJS + Prisma + MySQL

React

React Native + Expo Router

Sugerir estructuras modulares por funcionalidad.

Generar código funcional y coherente con las convenciones.

Asumir siempre:

QRs únicos para clientes y ejercicios

Roles: Cliente y Administrador

Lógica de puntos, niveles y premios

Mantener el nombre del sistema: FUSSION.

📌 Esquema de Modelos Clave (Prisma)

Modelo Usuario
model usuario {
  id              Int        @id @default(autoincrement())
  nombre_completo String?    @db.VarChar(200)
  email           String     @unique @db.VarChar(100)
  password        String     @db.VarChar(255)
  rol             RolUsuario @default(Cliente)

  // relaciones y campos adicionales
}

Modelo Producto
model Producto {
  id                Int       @id @default(autoincrement())
  nombre            String    @db.VarChar(200)
  descripcion       String?   @db.Text
  precio            Decimal   @db.Decimal(10, 2)
  fecha_vencimiento DateTime?

  // relaciones y auditoría
}