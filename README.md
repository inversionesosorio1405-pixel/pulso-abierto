# Pulso Abierto

## Descripción

Pulso Abierto es una aplicación web desarrollada con React y TypeScript que permite consultar información pública y precios de Bitcoin, Ethereum y Solana mediante la API de CoinGecko.

La aplicación permite buscar criptomonedas, seleccionar la moneda de consulta, acceder a páginas de detalle y administrar favoritos, conservando las selecciones después de recargar la aplicación.

## Tecnologías utilizadas

- React
- TypeScript
- Vite
- React Router
- Zustand
- Zod
- Vitest
- React Testing Library
- API de CoinGecko

## Instalación del proyecto

Clonar el repositorio:

```bash
git clone https://github.com/inversionesosorio1405-pixel/pulso-abierto.git
```

Ingresar a la carpeta:

```bash
cd pulso-abierto
```

Instalar las dependencias:

```bash
npm install
```

## Ejecutar en desarrollo

```bash
npm run dev
```

Abrir en el navegador la dirección local que proporciona Vite.

## Ejecutar las pruebas automatizadas

```bash
npm run test
```

Las pruebas verifican el funcionamiento de favoritos, las consultas de la página de inicio y el servicio de criptomonedas.

## Generar el build productivo

```bash
npm run build
```

Los archivos optimizados se generan en la carpeta `dist`.

## Comprobar el build mediante preview

Después de generar el build, ejecutar:

```bash
npm run preview
```

Vite permitirá comprobar localmente la versión productiva de la aplicación.

## API utilizada

La aplicación utiliza la API pública de CoinGecko para consultar los precios de Bitcoin, Ethereum y Solana.

No requiere variables de entorno ni claves privadas para la configuración actual.

## Mejora de mantenibilidad realizada

Se identificó código duplicado en el formato de precios de los componentes `TarjetaCriptomoneda.tsx` y `Detalle.tsx`.

Para mejorar la mantenibilidad, se creó la función reutilizable `formatearPrecio.ts` dentro de `src/utils`. Ambos componentes utilizan ahora esta función para mostrar los precios.

La modificación se verificó ejecutando las pruebas automatizadas y la compilación productiva. Las 6 pruebas finalizaron correctamente y el comando `npm run build` se ejecutó sin errores.

## Publicación

La aplicación se encuentra publicada en Vercel:

**URL:** https://pulso-abierto-theta.vercel.app/

## Repositorio

Código fuente disponible en GitHub:

https://github.com/inversionesosorio1405-pixel/pulso-abierto

## Verificación final

- **Pruebas ejecutadas:** `npm run test`. Resultado: 6 pruebas aprobadas.
- **Build productivo:** `npm run build`. Compilación completada correctamente.
- **Preview:** `npm run preview`. Versión productiva comprobada localmente.
- **Despliegue:** realizado correctamente en Vercel.
- **URL publicada:** https://pulso-abierto-theta.vercel.app/
- **Fecha de verificación:** 10/12/2026.