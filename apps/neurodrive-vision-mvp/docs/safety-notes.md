# Notas de seguridad — NeuroDrive Vision MVP

Este MVP es **únicamente de visión computacional y demostración**. No debe usarse para
controlar dirección, aceleración, frenado ni ningún actuador físico.

Cualquier integración futura con vehículos debe probarse primero en:

- simulador,
- banco de pruebas, o
- entornos privados controlados.

No debe conectarse a vehículos en vía pública ni usarse para conducción real sin:

- validación formal,
- redundancias,
- paro de emergencia físico,
- supervisión humana, y
- cumplimiento normativo.

**La fase actual es percepción visual, no autonomía vehicular.**

## Consideraciones adicionales del MVP

- **Privacidad:** la inferencia corre en el navegador; el video no se envía al backend en
  esta versión.
- **Contexto seguro:** `getUserMedia()` requiere HTTPS. No exponer la app en HTTP plano.
- **Permisos:** siempre solicitar permiso explícito de cámara y manejar el rechazo con un
  estado de error claro en la UI.
