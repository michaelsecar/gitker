# AGENTS.md

## Comandos de desarrollo

```bash
npm run dev       # Ejecutar en modo desarrollo
npm run build     # Compilar TypeScript
npm run start     # Ejecutar versión compilada
npm test          # Ejecutar tests
npm run test:watch # Ejecutar tests en modo watch
```

## Tests

Los tests usan Vitest. Actualmente hay tests para:
- Tipos TypeScript (src/types/types.test.ts)

Los tests de servicios (git, docker) requieren mocks más complejos y están pendientes de implementar.

## Pendientes / Mejoras

1. **OAuth GitHub**: Actualmente usa autenticación por token. Para producción:
   - Crear una GitHub OAuth App
   - Reemplazar `CLIENT_ID` en `src/commands/login.ts`
   - Implementar el flujo completo de device flow

2. **Gestor de proyectos**: Actualmente los proyectos se clonan donde el usuario indique. Podría implementarse un gestor centralizado de proyectos.

3. **Errores**: Añadir manejo de errores más robusto y mensajes más descriptivos.
