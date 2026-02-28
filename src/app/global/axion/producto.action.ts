// -------------------- CREATE --------------------
export function createProducto(producto: Producto, apiService: ApiService) {
  return apiService.post('bp/products', producto);
}

export function useCreateProducto() {
  const apiService = inject(ApiService);
  const loading = signal(false);
  const error = signal<string | null>(null);
  const success = signal(false);

  function create(producto: Producto) {
    loading.set(true);
    error.set(null);
    success.set(false);
    createProducto(producto, apiService)
      .pipe(take(1))
      .subscribe({
        next: () => {
          loading.set(false);
          success.set(true);
        },
        error: (err) => {
          console.error(err);
          loading.set(false);
          error.set('Error al crear producto');
        }
      });
  }

  return { create, loading, error, success };
}

// -------------------- DELETE --------------------
export function deleteProducto(id: string, apiService: ApiService) {
  return apiService.delete(`bp/products/${id}`);
}

export function useDeleteProducto() {
  const apiService = inject(ApiService);
  const loading = signal(false);
  const error = signal<string | null>(null);
  const success = signal(false);

  function remove(id: string) {
    loading.set(true);
    error.set(null);
    success.set(false);
    deleteProducto(id, apiService)
      .pipe(take(1))
      .subscribe({
        next: () => {
          loading.set(false);
          success.set(true);
        },
        error: (err) => {
          console.error(err);
          loading.set(false);
          error.set('Error al eliminar producto');
        }
      });
  }

  return { remove, loading, error, success };
}

import { inject, signal } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Producto, IData, UpdateProducto } from '../../interfaces/producto.interface';
import { take } from 'rxjs/operators';

// Instancia de API
const api = () => inject(ApiService);

// -------------------- GET ALL --------------------
export function getProductos(params: { page: number; pageSize: number }) {
  const query = `?page=${params.page}&pageSize=${params.pageSize}`;
  return api().get<IData>(`bp/products${query}`);
}

export function useGetProductos(params: { page: number; pageSize: number }) {
  const data = signal<IData | null>(null);
  const loading = signal(true);
  const error = signal<string | null>(null);

  getProductos(params)
    .pipe(take(1))
    .subscribe({
      next: (res) => {
        data.set(res);
        loading.set(false);
      },
      error: (err) => {
        console.error(err);
        error.set('Error al cargar productos');
        loading.set(false);
      }
    });

  return { data, loading, error };
}

// -------------------- GET BY ID --------------------
export function getProductoById(id: string) {
  return api().get<Producto>(`bp/products/${id}`);
}

export function useGetProductoById(id: string) {
  const data = signal<Producto | null>(null);
  const loading = signal(true);
  const error = signal<string | null>(null);

  getProductoById(id)
    .pipe(take(1))
    .subscribe({
      next: (res) => {
        data.set(res);
        loading.set(false);
      },
      error: () => {
        error.set('Error al cargar producto');
        loading.set(false);
      }
    });

  return { data, loading, error };
}

// -------------------- UPDATE --------------------
export function updateProducto(payload: UpdateProducto, apiService: ApiService) {
  return apiService.put(`bp/products/${payload.id}`, payload.data);
}

export function useUpdateProducto() {
  const apiService = inject(ApiService);
  const loading = signal(false);
  const error = signal<string | null>(null);
  const success = signal(false);

  function update(payload: UpdateProducto) {
    loading.set(true);
    error.set(null);
    success.set(false);

    updateProducto(payload, apiService)
      .pipe(take(1))
      .subscribe({
        next: () => {
          loading.set(false);
          success.set(true);
        },
        error: (err) => {
          console.error(err);
          loading.set(false);
          error.set('Error al actualizar producto');
        }
      });
  }

  return { update, loading, error, success };
}