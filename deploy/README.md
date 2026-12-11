# Despliegue en anavarro.de

## Situación actual

`anavarro.de` está detrás de **Cloudflare** y responde con **Express** (`X-Powered-By: Express`).
Es decir: hay un servidor Node propio sirviendo la web antigua. No es Netlify ni Vercel.

Eso significa dos cosas:

1. El DNS **no hay que tocarlo**. El dominio ya apunta correctamente.
2. Para publicar hay que **copiar los archivos al servidor** y reiniciar el proceso.

## Opción A — SSH (la más rápida)

Desde la raíz del repositorio, en tu máquina:

```bash
# 1. Subir el sitio (excluye lo que no debe publicarse)
rsync -avz --delete \
  --exclude '.git' \
  --exclude '.agents' \
  --exclude '_bmad' \
  --exclude '_bmad-output' \
  --exclude 'node_modules' \
  --exclude 'deploy' \
  ./ usuario@servidor:/var/www/anavarro/

# 2. Subir el servidor
scp deploy/server.js deploy/package.json usuario@servidor:/var/www/anavarro/

# 3. Instalar dependencias y reiniciar
ssh usuario@servidor
cd /var/www/anavarro
npm install --omit=dev
pm2 restart anavarro || pm2 start server.js --name anavarro
pm2 save
```

Si el proceso corre con otro gestor (systemd, Docker, panel), el paso 3 cambia:
basta reiniciar el servicio que ya existe.

## Opción B — Panel de hosting

1. Comprime el repositorio sin `.git`, `.agents` ni `_bmad`.
2. Súbelo al directorio raíz del dominio y descomprime.
3. Reinicia la aplicación Node desde el panel.

## Comprobaciones después de publicar

```bash
curl -sI https://anavarro.de | head -5
curl -sI https://anavarro.de/v0/ | head -5
curl -sI https://anavarro.de/work/radiant.html | head -5
```

Esperado: `200 OK` en las tres, y `Content-Type: text/html` en las dos últimas.

- Abrir `https://anavarro.de/` → portada nueva.
- Abrir `https://anavarro.de/v0/` → portfolio antiguo con la etiqueta "v0 · archivo".
- Abrir `https://anavarro.de/work/radiant-demo.html` → demo funcionando.

## Cloudflare

Si tras publicar sigues viendo la versión antigua:

- Purga la caché en Cloudflare → Caching → Purge Everything.
- Comprueba que el registro DNS sigue en modo *Proxied* (naranja).
- El modo SSL debe ser *Full* o *Full (strict)*. Si el origen no tiene certificado,
  *Flexible* provoca bucles de redirección con Express.

## Reversión

Antes de sustituir nada, guarda una copia del directorio actual:

```bash
ssh usuario@servidor "cp -r /var/www/anavarro /var/www/anavarro-backup-$(date +%F)"
```

Si algo falla, se restaura moviendo esa carpeta de vuelta.

## Qué falta para que yo lo haga

Necesito el método de acceso al servidor: host SSH y usuario, o acceso al panel.
Sin eso, no puedo tocar el origen: el DNS está en Cloudflare y el contenido en tu VPS.
