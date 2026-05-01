# Mini Navegador Android (APK)

## Generar APK (debug)

Desde `android-app/`:

```bash
./gradlew assembleDebug
```

APK generado en:

`app/build/outputs/apk/debug/app-debug.apk`

## Nota importante

Este proyecto crea un navegador Android funcional basado en WebView. Ninguna app independiente puede "reemplazar" completamente Chrome/Firefox a nivel de motor, seguridad, extensiones y compatibilidad web moderna sin un equipo grande y años de desarrollo.
