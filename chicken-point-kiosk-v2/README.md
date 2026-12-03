# Chicken Point - Quiosco de autoservicio

Aplicación web de pedidos simulados hecha con React, Vite y Tailwind CSS. Permite explorar el menú, personalizar productos, administrar el carrito y confirmar un pedido. El carrito se conserva en `localStorage`; no se procesa ningún pago real.

## Ejecutar en local

Se requiere Node.js 20 o superior.

```bash
npm install
npm run dev
```

Para comprobar la compilación de producción:

```bash
npm run build
npm run preview
```

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub y sube los archivos necesarios de esta carpeta: `.github/workflows/deploy.yml`, `src/`, `index.html`, `package.json`, `package-lock.json` y `vite.config.js`. Puedes subir también `README.md` y `.gitignore`. No subas `node_modules/`, `dist/` ni `pollito-rico/`; no hacen falta para publicar la aplicación. La rama debe llamarse `main`.
2. En GitHub, abre **Settings → Pages** y selecciona **GitHub Actions** como origen de despliegue.
3. Cada vez que subas cambios a `main`, el workflow compilará y publicará la aplicación. También puedes iniciarlo manualmente desde la pestaña **Actions**.
4. Cuando el workflow termine correctamente, el sitio estará disponible en `https://TU_USUARIO.github.io/NOMBRE_DEL_REPOSITORIO/`.

Vite configura automáticamente la ruta base según el nombre del repositorio durante el despliegue. En desarrollo local, la aplicación se sirve desde `/`.
