import { describe, it, expect, beforeEach } from 'vitest';
import { useFavoritosStore } from '../store/favoritosStore';

describe('Store de favoritos', () => {
  beforeEach(() => {
    useFavoritosStore.setState({ favoritos: [] });
  });

  it('debe agregar una criptomoneda a favoritos', () => {
    useFavoritosStore.getState().alternarFavorito('bitcoin');

    expect(useFavoritosStore.getState().favoritos).toContain('bitcoin');
  });

  it('debe quitar una criptomoneda de favoritos', () => {
    useFavoritosStore.setState({ favoritos: ['bitcoin'] });

    useFavoritosStore.getState().alternarFavorito('bitcoin');

    expect(useFavoritosStore.getState().favoritos).not.toContain('bitcoin');
  });
});