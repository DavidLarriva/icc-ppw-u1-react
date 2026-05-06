# Prácticas de React - PPW

**Autor:** David Alejandro Larriva Castillo  
**Institución:** Universidad Politécnica Salesiana 

## Objetivo del Proyecto
Este repositorio contiene el proyecto `react-store`, una tienda virtual construida progresivamente con Vite, React y TypeScript. El objetivo es aplicar los fundamentos de React, desde la limpieza del boilerplate inicial hasta la creación y composición de componentes funcionales con JSX.

### Práctica 01: Instalación y Configuración
- Inicialización del proyecto con `pnpm create vite` usando la variante `react-ts`.
- Configuración de alias de rutas (`@`) en `vite.config.ts` y `tsconfig.app.json` para simplificar importaciones.
- Limpieza profunda del boilerplate de Vite, configurando un HTML base en español y estilos globales mínimos.
- Verificación del servidor de desarrollo local y preparación del entorno para escalabilidad.

### Práctica 02: Fundamentos de React
- Creación de la estructura de componentes (`src/components/`).
- Desarrollo del componente funcional `HelloWorld.tsx`, implementando Fragmentos (`<>...</>`) para optimizar el DOM evitando nodos innecesarios.
- Aplicación de expresiones de JavaScript en JSX (ej. métodos de fechas y arreglos).
- Implementación de renderizado condicional mediante operadores ternarios.
- Desarrollo del componente `StatusBanner.tsx` y composición de múltiples componentes dentro del archivo principal `App.tsx`.

---

## Evidencias

Las capturas de pantalla que validan la correcta ejecución del servidor y la estructura del DOM se encuentran en el directorio raíz `assets/`.

### Evidencias - Práctica 01
**1. Proyecto inicial limpio corriendo en localhost:**
![React Limpio](src/assets/01-react-limpio.png)

**2. Servidor de desarrollo corriendo sin errores (Terminal):**
![Terminal Vite](src/assets/01-terminal.png)

### Evidencias - Práctica 02
**3. Composición de componentes (HelloWorld + StatusBanner):**
![Vista Completa Práctica 2](src/assets/02-vista-completa.png)

**4. Validación de Fragmentos en Chrome DevTools:**
![Fragmentos DevTools](src/assets/02-devtools.png)

---

## Instrucciones de Ejecución
Para arrancar el servidor de desarrollo local, clona este repositorio y ejecuta los siguientes comandos en la terminal utilizando `pnpm`:

```bash
pnpm install
pnpm dev