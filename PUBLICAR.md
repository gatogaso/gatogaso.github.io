# Publicar la web nueva en www.bulsaratributo.com

Esta guía pasa la web nueva al repositorio que hoy sirve el dominio (`gatogaso/gatogaso.github.io`) sin tocar el DNS. Antes se guarda la web antigua en una rama, para poder volver atrás en un minuto.

> ⚠️ **Hacerlo solo cuando la banda dé el visto bueno.**

## Antes de empezar: comprobaciones

- [ ] Tienes permiso de **Admin** en `gatogaso/gatogaso.github.io`. Hace falta para cambiar *Settings → Pages*.
  - Si solo eres colaborador con permiso de escritura, pide al dueño de la cuenta `gatogaso` que haga el paso 3, o que te suba a Admin.
- [ ] La web nueva se ve bien en la vista previa, en móvil y en ordenador.
- [ ] `static/CNAME` contiene exactamente `www.bulsaratributo.com`.
- [ ] No hay secretos en el repositorio. El repositorio de destino es **público**: todo lo que subas se podrá leer.

  ```bash
  git grep -nIiE "password|secret|token|api[_-]?key|ghp_|github_pat_|PRIVATE KEY" $(git rev-list --all)
  ```

  Solo debe aparecer `id-token: write` en `publicar.yml`, que es un permiso, no un secreto.
- [ ] Anota la rama que publica hoy la web antigua: en *Settings → Pages*, normalmente `main` o `master` desde la raíz.

## Paso 1. Guardar la web antigua en una rama

```bash
git clone https://github.com/gatogaso/gatogaso.github.io.git
cd gatogaso.github.io
git checkout main            # o master, según el repo
git checkout -b web-antigua
git push -u origin web-antigua
```

Comprueba en GitHub que la rama `web-antigua` existe y tiene todos los archivos.

## Paso 2. Sustituir el contenido por la web nueva

```bash
git checkout main
git rm -r -q .               # vacía la rama (lo antiguo queda en web-antigua y en el historial)
git remote add nueva https://github.com/jagustinmendy-eng/bulsara-web.git
git fetch nueva main
git checkout nueva/main -- .
git status                   # deben verse content/, data/, layouts/, assets/, static/, .github/, hugo.toml…
git commit -m "Nueva web de Bulsara (Hugo + GitHub Actions)"
```

**No hagas el `git push` todavía.** Primero el paso 3.

> **Alternativa:** si quieres conservar el historial de commits de la web nueva, puedes hacer `git merge nueva/main --allow-unrelated-histories` en lugar del `checkout`. El resultado publicado es el mismo.

## Paso 3. Configurar GitHub Pages para que publique con Actions

En `gatogaso/gatogaso.github.io` → **Settings → Pages**:

1. En **Build and deployment → Source**, elige **GitHub Actions**.
2. En **Custom domain** debe seguir `www.bulsaratributo.com`. Si se borra, vuelve a escribirlo y guarda.
3. Deja marcado **Enforce HTTPS**.

En **Settings → Environments → github-pages**, comprueba que la regla de despliegue permite la rama `main`.

## Paso 4. Publicar

```bash
git push origin main
```

1. Ve a la pestaña **Actions**: el flujo **Publicar web** se pone en amarillo y después en verde (1–3 minutos).
2. Abre https://www.bulsaratributo.com en una ventana privada. Si ves la web antigua, es caché: espera unos minutos o recarga con Ctrl/Cmd + Shift + R.

## Paso 5. Comprobar

- [ ] Portada, las 5 secciones y la versión EN (`/en/`) cargan.
- [ ] El candado HTTPS aparece y `http://` redirige a `https://`.
- [ ] La versión sin www (`bulsaratributo.com`) redirige a `www`. Esto depende del DNS.
- [ ] En móvil: el menú se abre y cierra, el vídeo de portada se ve y el botón de Entradas abre la venta.
- [ ] *Settings → Pages* muestra "Your site is live at https://www.bulsaratributo.com".

## Si algo sale mal: volver a la web antigua

**Opción rápida, sin tocar Actions:**

1. *Settings → Pages → Source* → **Deploy from a branch**.
2. Elige la rama `web-antigua`, carpeta `/ (root)`, y guarda.
3. En 1–2 minutos vuelve la web anterior.

**Opción con git:**

```bash
git checkout main
git reset --hard web-antigua
git push --force-with-lease origin main
```

Solo si el Source sigue en "Deploy from a branch".

## Después de publicar

- El día a día se hace en el repositorio publicado (ver `README.md`).
- El repositorio `jagustinmendy-eng/bulsara-web` puede quedar como copia de trabajo, o archivarse para que no haya dos fuentes de verdad.
- La web se reconstruye sola cada lunes, para ocultar los conciertos pasados.
