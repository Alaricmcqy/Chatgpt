# Mini Navegador (MVP)

Aplicación de escritorio tipo navegador creada con Electron.

## Funciones

- Barra de direcciones (URL o búsqueda)
- Navegación atrás/adelante/recargar
- Carga inicial con DuckDuckGo
- Interfaz oscura simple

## Requisitos

- Node.js 18+

## Ejecutar

```bash
npm install
npm start
```

## Nota

Este proyecto es un MVP educativo y no reemplaza navegadores completos como Chrome o Firefox.


## APK Android

También se incluye un proyecto Android nativo en `android-app/` para generar un APK.

```bash
cd android-app
./gradlew assembleDebug
```

Salida esperada: `android-app/app/build/outputs/apk/debug/app-debug.apk`.
