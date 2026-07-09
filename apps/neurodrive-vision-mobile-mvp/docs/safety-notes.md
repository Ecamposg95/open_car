# Notas de seguridad — NeuroDrive Vision Mobile

Este MVP es **únicamente para análisis visual**. No debe conectarse a actuadores, dirección,
frenos, acelerador ni sistemas reales de control vehicular.

**No debe usarse como sistema de asistencia real a la conducción.** Es una demo técnica de
visión computacional y percepción móvil.

Cualquier evolución hacia teleoperación o autonomía debe validarse primero en:

- simulador,
- banco de pruebas, y
- entornos privados controlados.

## Consideraciones del MVP

- **Privacidad:** la inferencia corre en el navegador; el video **no** se envía al backend.
- **Contexto seguro:** `getUserMedia()` requiere HTTPS. No exponer la app en HTTP plano.
- **Permisos:** solicitar siempre permiso explícito de cámara y manejar el rechazo con un
  estado de error claro en la UI.

La fase actual es percepción visual, no autonomía vehicular.
