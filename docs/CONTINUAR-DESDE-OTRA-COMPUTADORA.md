# Continuar SecureVault desde otra computadora

## Resumen para retomar

Proyecto del laboratorio Node.js + OWASP. La aplicacion local esta implementada y publicada en este repositorio publico:

- Repositorio: https://github.com/kevinob03/Laboratorio_NodeJS_OWASP_Deploy
- Rama: `main`
- Commit de implementacion inicial: `7fb63fd`
- El codigo local esta en la carpeta del repositorio; no hay secretos incluidos.

## Estado de despliegue al 2 de diciembre de 2026

- Render esta desplegado y accesible en `https://laboratorio-nodejs-owasp-deploy.onrender.com`.
- Vercel esta desplegado en `https://laboratorio-node-js-owasp-deploy.vercel.app`.
- Supabase sigue siendo el proyecto indicado arriba. Las instancias de Render y Vercel muestran las notas existentes, por lo que hay conectividad funcional al menos en algunas solicitudes.
- El commit mas reciente es `af20b85` (`Fix rate limit query parameter typing`), que corrige un error SQL de parametros que se habia visto en Vercel.
- Problema pendiente: guardar notas (`POST /notes`) falla intermitentemente tanto en Render como en Vercel con `timeout exceeded when trying to connect` y HTTP 500, tras unos 5 segundos. Las notas previas aparecen al recargar. Esto apunta a fallo/latencia al abrir la conexion PostgreSQL, pero los logs disponibles no prueban la causa exacta.
- Revisar en Render `DATABASE_URL` con el pooler de sesiones de Supabase (shared pooler, puerto 5432); en Vercel usar el pooler de transacciones (shared pooler, puerto 6543). Confirmar password vigente, host y usuario copiados desde Supabase > Connect, que el proyecto este activo y que Network Restrictions permita la conexion. No pedir ni copiar secretos al chat.
- Tras cualquier cambio de variables, redeplegar el servicio afectado y probar una nota nueva con titulo unico desde ambos dominios. Si persiste, revisar logs de DB y conectividad, no declarar entregable verificado.
- URL principal de Render: `https://laboratorio-nodejs-owasp-deploy.onrender.com`; Vercel: `https://laboratorio-node-js-owasp-deploy.vercel.app`.
- El usuario va a cerrar Antigravity y necesita poder retomar desde otra computadora leyendo este archivo.

El objetivo de despliegue es:

1. Render: servicio principal Node/Express.
2. Supabase: PostgreSQL.
3. Vercel: segunda instancia del mismo proyecto.

## Estado del proyecto y verificaciones

- La aplicacion, migracion SQL, `render.yaml`, `vercel.json`, GitHub Actions y guias estan en el repositorio.
- Verificaciones locales ejecutadas anteriormente: 9 pruebas aprobadas, `npm audit --audit-level=high` con 0 vulnerabilidades y chequeo local de `/health` correcto.
- El workflow de GitHub corre verificaciones en `main`; revisar su estado actual antes de afirmar que CI esta verde.
- Supabase: proyecto nuevo `securevault-nodejs-owasp`, ref `jkqsmzoifktzzlkfqudf`, organizacion `orquestAI`, region `us-east-1`, estado `ACTIVE_HEALTHY`.
- La migracion `securevault_initial_schema` ya esta aplicada. Existen seis tablas (`users`, `notes`, `password_resets`, `security_events`, `rate_limits`, `user_sessions`); RLS esta habilitado y la API publica no tiene permisos.
- La cotizacion de creacion fue US$0/mes y el usuario la confirmo.
- Render y Vercel ya tienen servicios publicados, pero el guardado de notas aun requiere estabilizarse.
- Variables y credenciales viven en los paneles de los proveedores, no en Git. No pedir que el usuario pegue cadenas o claves en el chat.
- No asumir que las sesiones CLI estan disponibles; guiar al usuario por los dashboards si hace falta.
- El repositorio remoto es publico: nunca subir `.env`, claves, contrasenas, `DATABASE_URL` ni tokens.

## Siguiente paso exacto

Retomar resolviendo el timeout intermitente al guardar notas:

1. Verificar la configuracion de conexion en Render y Vercel segun los poolers y puertos del estado de despliegue anterior, sin mostrar secretos.
2. Confirmar salud del proyecto Supabase y sus Network Restrictions.
3. Probar guardar una nota unica en Render y en Vercel, revisar logs y comprobar que ambos sitios leen la misma base de datos.
4. Luego terminar evidencias del laboratorio y actualizar `docs/security-report.md` solo con comprobaciones realmente realizadas.

## Guia y archivos utiles

- `README.md`: instalacion, variables y despliegue.
- `render.yaml`: Blueprint Render, incluye claves con `sync: false`.
- `vercel.json`: despliegue Vercel.
- `supabase/migrations/20261125191624_securevault.sql`: esquema PostgreSQL.
- `.github/workflows/security-deploy.yml`: CI y despliegue condicionado.
- `docs/guia-para-la-exposicion.md`: demostracion y guion para el profesor.
- `docs/security-report.md`: mitigaciones y verificaciones pendientes.
- `docs/deep-research.md` y `output/pdf/deep-research.pdf`: investigacion.

## Frase para retomar

En la misma conversacion desde la otra computadora, decir: **"Sigue donde quedaste con SecureVault; lee docs/CONTINUAR-DESDE-OTRA-COMPUTADORA.md"**.

Si es una conversacion nueva, enviar el enlace del repositorio y pedir que lean este archivo. No copiar secretos en la conversacion.
