# Huehue Maker — sitio web y panel privado

Este sitio está preparado para publicarse en **GitHub Pages**. La página pública muestra la galería; el panel `admin.html` permite iniciar sesión, subir imágenes/videos y eliminar publicaciones.

## Importante: cómo funciona la carga

GitHub Pages solo aloja archivos estáticos; no recibe ni almacena archivos enviados por formularios. Por eso esta versión usa **Supabase** para autenticación, base de datos y almacenamiento. El repositorio de GitHub contiene el sitio, mientras que los archivos multimedia se guardan en tu proyecto Supabase.

## 1. Crear el almacenamiento

1. Entra a https://supabase.com/ y crea una cuenta/proyecto.
2. En tu proyecto abre **SQL Editor**.
3. Copia y ejecuta todo el contenido de `supabase.sql`.
4. En **Project Settings → API** copia la Project URL y la clave pública `anon` o `publishable`.
5. Abre `config.js` y pega esos valores en `SUPABASE_URL` y `SUPABASE_ANON_KEY`.

**Nunca uses la clave `service_role` en `config.js` ni la publiques en GitHub.**

## 2. Crear tu usuario administrador

1. En Supabase abre **Authentication → Users**.
2. Selecciona **Add user** y crea un usuario con tu correo y una contraseña segura.
3. Desactiva el registro público de usuarios en **Authentication → Providers / Sign In** (la ubicación puede variar en el panel).
4. Guarda la contraseña en un gestor seguro.

Solo los usuarios autenticados pueden subir y eliminar archivos. La galería es pública para que los visitantes puedan ver tus publicaciones.

## 3. Personalizar contacto y redes

En `config.js`, completa:
- `WHATSAPP`: código de país + número, solo dígitos. Ejemplo: `502XXXXXXXX`.
- `FACEBOOK`: enlace completo de tu página.
- `INSTAGRAM`: enlace completo de tu perfil.

## 4. Publicar en GitHub Pages

1. Crea un repositorio en GitHub, por ejemplo `huehue-maker`.
2. Sube el contenido de esta carpeta (no es necesario subir el ZIP dentro del repositorio).
3. En GitHub entra a **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**.
5. Selecciona `main` y `/ (root)`, y guarda.
6. Espera a que GitHub Pages publique el sitio. La dirección será similar a `https://TU-USUARIO.github.io/huehue-maker/`.

La dirección de administración será `https://TU-USUARIO.github.io/huehue-maker/admin.html`.

## 5. Uso del panel

1. Abre `admin.html`.
2. Inicia sesión con el usuario que creaste en Supabase.
3. Escribe título y descripción.
4. Selecciona una imagen o video y pulsa **Publicar en la galería**.
5. La publicación aparecerá en la página principal.
6. Puedes eliminar publicaciones desde el panel.

## Límites y recomendaciones

- Máximo por archivo configurado: 50 MB.
- Formatos permitidos: JPG, PNG, WEBP, MP4 y WEBM.
- Los archivos de la galería son públicos: cualquier persona que visite la página puede verlos.
- Para videos largos o muchos archivos, considera comprimirlos o usar un servicio de video dedicado para evitar consumir rápidamente el almacenamiento.
- Usa una contraseña fuerte y no compartas el acceso de administración.

## Archivos incluidos

- `index.html`: página pública.
- `admin.html`: panel privado.
- `styles.css`: diseño adaptable a celular y computadora.
- `app.js`: carga de galería.
- `admin.js`: autenticación, subida y eliminación.
- `config.js`: configuración de Supabase y redes.
- `supabase.sql`: configuración de base de datos, bucket y políticas.
