# PERFU LUXE · Cómo activar el panel de administrador

Con esto vas a poder entrar a **tusitio/admin.html** con tu email y contraseña y cambiar
precios, stock, fotos, y agregar o borrar perfumes. Los cambios se ven en la tienda al instante
(como mucho 1 minuto para quien ya la tenga abierta).

## 1. Crear la base de datos (gratis, una sola vez)
1. Entrá a **supabase.com** y creá una cuenta (podés usar tu Google).
2. Tocá **New project**. Nombre: `perfuluxe`. Inventá una contraseña de base de datos y guardala.
   Región: **South America (São Paulo)**. Plan: **Free**.
3. Cuando termine de crearse, entrá a **SQL Editor** (menú de la izquierda) > **New query**.
4. Abrí el archivo `supabase-setup.sql`, copiá todo, pegalo ahí y tocá **Run**. Tiene que decir "Success".

## 2. Crear tu usuario de administrador
1. Menú **Authentication** > **Sign In / Providers** > **Email**: apagá **"Allow new users to sign up"**
   y guardá. (Así nadie más puede crearse una cuenta.)
2. **Authentication** > **Users** > **Add user** > **Create new user**: poné tu email y una contraseña,
   marcá **Auto Confirm User** y creá. Ese es tu usuario para entrar al panel.

## 3. Pasarme los datos de conexión
En **Project Settings** > **API** (o **Data API / API Keys**) copiá y mandame por el chat:
- **Project URL** (algo como `https://abcdxyz.supabase.co`)
- La clave **anon public** (empieza con `eyJ...` o `sb_publishable_...`)

Esas dos son públicas, no pasa nada si se ven. **Nunca mandes la clave `service_role` / `secret`
ni tu contraseña.** Yo las pongo en `config.js`.

## 4. Publicar y cargar el catálogo
1. Publicamos la carpeta en Netlify (te paso los pasos en ese momento).
2. Entrá a `tusitio/admin.html`, iniciá sesión y tocá **"Importar catálogo inicial"**:
   se cargan todos los perfumes que ya armamos. Desde ahí editás todo desde el panel.

## Uso diario
- **Precio**: escribís el número y tocás afuera; aparece "Guardado ✓". Precio vacío = "Consultar precio".
- **Stock**: destildás "Hay stock" y en la tienda aparece "Sin stock".
- **Foto**: tocás la foto del perfume y elegís una de la galería del celular.
- **Nuevo perfume**: botón "+ Agregar perfume".
- **Borrar**: tocás "Borrar" dos veces.

## Costos de envío (en index.html, CONFIG)
- Mayorista: correo a sucursal $18.000, a domicilio $23.000
- Mayorista con 5 perfumes o más: correo a sucursal GRATIS desde el 1/1/2027 (se cambia en config.js, ENVIO_GRATIS_...)
- Minorista: correo a sucursal $6.000, a domicilio $10.000

## Nuevos ingresos ✨
- Cada perfume que cargues desde el admin aparece solo en el botón "✨ Nuevos ingresos" (junto a Ofertas y Combos) durante 30 días, y también en su marca.
- En cada perfume del admin está la casilla "✨ Nuevo ingreso" para ponerlo o sacarlo a mano.
- Si no hay ninguno nuevo, la sección no se muestra.
