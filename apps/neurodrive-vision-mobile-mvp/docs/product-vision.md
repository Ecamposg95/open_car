# Product Vision — NeuroDrive Vision Mobile

## Visión corta

NeuroDrive Vision Mobile es el primer MVP funcional de **NeuroDrive**: una aplicación web
que permite usar un teléfono móvil como cámara inteligente para analizar el entorno en
tiempo real, detectar objetos y marcarlos visualmente con recuadros.

Este MVP valida la primera capa de **OpenDrive Platform**:

> Antes de automatizar un vehículo, primero necesitamos que el sistema pueda ver,
> interpretar y señalar objetos del entorno.

El objetivo **no** es controlar un vehículo todavía. El objetivo es demostrar visión
computacional accesible desde móvil, desplegada en web y lista para evolucionar hacia un kit
de percepción vehicular.

## Objetivo del producto

Crear una app web mobile-first que permita: abrir la app desde el navegador del teléfono,
activar la cámara, ver video en tiempo real, analizar la imagen con IA en el navegador,
detectar objetos, dibujar recuadros con nombre y confianza, mostrar FPS y desplegar en
Railway con URL pública.

## Mensajes de producto

En la app:

```text
NeuroDrive Vision Mobile

Use your phone as a real-time perception sensor.

This MVP validates the first vision layer of OpenDrive Platform by detecting objects
directly from your mobile camera and drawing real-time bounding boxes on screen.
```

Mensaje corto:

```text
Before a vehicle can move intelligently, it must learn to see.
```

## Diseño visual

Estética: dark industrial cockpit, deep tech, automotive AI, computer vision overlay,
acentos azul/cian, dashboard de ingeniería premium (vibe tipo laboratorio de robótica /
dashboard automotriz).

Paleta:

| Rol | Color |
|---|---|
| Background | grafito / negro |
| Primary accent | azul eléctrico |
| Secondary accent | cian |
| Text | blanco / gris claro |
| Warning | ámbar |
| Critical | rojo |
| Success | verde/cian |

## Pantallas

1. **Landing técnica** — nombre NeuroDrive, subtítulo "Mobile Vision MVP", descripción,
   botón "Start Camera", nota de privacidad.
2. **Cámara activa** — video en tiempo real, canvas con recuadros, labels, confianza, panel
   inferior de estado (Model / Camera / FPS / Objects / Mode).
3. **Controles** — Start Camera, Pause/Resume Detection, Switch Camera, Debug Mode.

## Alcance

**Incluido:** app web responsive, acceso a cámara móvil (frontal por defecto, opción
trasera), video en tiempo real, detección con modelo preentrenado, bounding boxes, labels,
confidence score, FPS, botones (iniciar / pausar / cambiar cámara), panel de estado, deploy
en Railway, README + documentación.

**No incluido:** control de vehículo, teleoperación real, CAN Bus, OBD-II,
frenado/aceleración/dirección, autonomía, login, base de datos, streaming remoto, WebRTC,
entrenamiento de modelo propio, detección de carriles avanzada, SLAM, mapas.

Ver el [Task Pack](task-pack.md) para el detalle técnico completo.
