export function formatearPrecio(
  precio: number,
  moneda: string,
): string {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: moneda.toUpperCase(),
  }).format(precio);
}