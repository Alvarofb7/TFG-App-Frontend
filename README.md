# Proyecto TFG: Calendario, Notas y Tareas

## Aplicación desarrollada con el stack tecnológico MERN

Aplicación desarrollada para el trabajo de fin de grado cuya intención es la de ser capaz de aprender React desde cero y realizar esta aplicación como muestra de mi aprendizaje.

Cuenta con un sistema de autenticación robusto y las funcionalidades de calendario, notas y kanban.

Este repositorio contiene el código de la parte frontend de la aplicación.

## Requisitos e instalación

Utiliza Node 24, la versión indicada en `.nvmrc`, y npm. Desde la raíz del proyecto, instala las dependencias de forma reproducible a partir de `package-lock.json`:

```bash
npm ci
```

## Desarrollo y compilación

Para iniciar el servidor de desarrollo:

```bash
npm run dev
```

Para compilar la aplicación:

```bash
npm run build
```

## Pruebas

Para ejecutar las pruebas sin modo de vigilancia:

```bash
npm test -- --watchAll=false
```
