# Gitker

CLI para gestionar repositorios de GitHub desde la terminal.

## Instalación

```bash
npm install
npm run build
npm link
```

## Uso

```bash
# Autenticarse con GitHub
gitker login

# Listar repositorios
gitker repos

# Clonar un repositorio
gitker clone

# Ver estado del proyecto
gitker status ./mi-proyecto

# Desplegar con Docker
gitker deploy ./mi-proyecto
```

## Requisitos

- Node.js 18+
- Git
- Docker (para la función de despliegue)
