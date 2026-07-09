# Especificación de Frontend — NeuroDrive Vision MVP

Stack: React 18 + TypeScript + Vite + Tailwind CSS. Mobile-first.

## Componentes

### `CameraView.tsx`
- renderizar `<video>`
- pedir permisos de cámara
- asignar stream al video
- exponer referencia del video
- manejar errores de permisos
- alternar cámara frontal/trasera

### `DetectionOverlay.tsx`
- renderizar `<canvas>`
- sincronizar tamaño con el video
- dibujar bounding boxes
- dibujar labels
- limpiar canvas por frame
- soportar orientación móvil

### `DetectionControls.tsx`
- iniciar cámara
- pausar/reanudar detección
- cambiar cámara
- activar modo debug
- mostrar estado del modelo

### `StatusPanel.tsx`
Muestra: estado de cámara, estado del modelo, FPS, número de objetos detectados, cámara
activa y errores.

## Hooks

### `useCamera.ts`
- pedir stream
- detener tracks
- cambiar `facingMode`
- manejar permisos

### `useObjectDetection.ts`
- cargar modelo
- ejecutar inferencia recurrente
- filtrar resultados por confianza mínima
- devolver detecciones

### `useFPS.ts`
- medir FPS aproximado del loop de detección

## Librería (`lib/`)

### `draw.ts` (funciones puras)
- limpiar canvas
- escalar coordenadas
- dibujar cajas
- dibujar labels
- ajustar estilo visual

### `camera.ts`
- helpers de constraints y selección de dispositivo

### `detection.ts`
- carga del modelo y wrapper de inferencia

## Diseño UI

Estética sugerida:

- Fondo oscuro.
- Look tipo cockpit / diagnóstico.
- Tarjetas minimalistas.
- Header con marca NeuroDrive.
- Tagline: "Real-time Mobile Perception MVP".
- Overlay visual claro.
- Panel inferior con FPS, objetos y estado.
- Botones grandes para móvil.

Copy de pantalla inicial:

```text
NeuroDrive Vision MVP
Mobile real-time object detection for OpenDrive Platform.

Use your phone camera to validate the first perception layer of the NeuroDrive vehicle
intelligence stack.
```

Botones:

```text
Start Camera
Pause Detection
Switch Camera
Debug Mode
```
