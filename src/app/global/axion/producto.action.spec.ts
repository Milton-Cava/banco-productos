import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { ApiService } from '../../services/api.service';
import {
  createProducto,
  deleteProducto,
  updateProducto,
  useCreateProducto,
  useDeleteProducto,
  useUpdateProducto,
} from './producto.action';
import { Producto, UpdateProducto } from '../../interfaces/producto.interface';

describe('producto.action', () => {
  const producto: Producto = {
    id: 'p-1',
    name: 'Producto 1',
    description: 'Descripción del producto 1',
    logo: 'https://logo.png',
    date_release: '2026-01-01',
    date_revision: '2027-01-01',
  };

  let apiMock: jest.Mocked<
    Pick<ApiService, 'post' | 'delete' | 'put'>
  >;

  beforeEach(() => {
    apiMock = {
      post: jest.fn(),
      delete: jest.fn(),
      put: jest.fn(),
    };

    TestBed.configureTestingModule({
      providers: [{ provide: ApiService, useValue: apiMock }],
    });
  });

  it('createProducto debe llamar endpoint correcto', () => {
    apiMock.post.mockReturnValue(of({}));

    createProducto(producto, apiMock as unknown as ApiService).subscribe();

    expect(apiMock.post).toHaveBeenCalledWith('bp/products', producto);
  });

  it('deleteProducto debe llamar endpoint correcto', () => {
    apiMock.delete.mockReturnValue(of({}));

    deleteProducto('p-1', apiMock as unknown as ApiService).subscribe();

    expect(apiMock.delete).toHaveBeenCalledWith('bp/products/p-1');
  });

  it('updateProducto debe llamar endpoint correcto', () => {
    const payload: UpdateProducto = {
      id: 'p-1',
      data: { name: 'Nombre actualizado' },
    };
    apiMock.put.mockReturnValue(of({}));

    updateProducto(payload, apiMock as unknown as ApiService).subscribe();

    expect(apiMock.put).toHaveBeenCalledWith('bp/products/p-1', payload.data);
  });

  it('useDeleteProducto marca success en eliminación exitosa', () => {
    apiMock.delete.mockReturnValue(of({}));

    const hook = TestBed.runInInjectionContext(() => useDeleteProducto());
    hook.remove('p-1');

    expect(apiMock.delete).toHaveBeenCalledWith('bp/products/p-1');
    expect(hook.success()).toBe(true);
    expect(hook.loading()).toBe(false);
    expect(hook.error()).toBeNull();
  });

  it('useDeleteProducto marca error en eliminación fallida', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    apiMock.delete.mockReturnValue(throwError(() => new Error('boom')));

    const hook = TestBed.runInInjectionContext(() => useDeleteProducto());
    hook.remove('p-1');

    expect(hook.success()).toBe(false);
    expect(hook.loading()).toBe(false);
    expect(hook.error()).toBe('Error al eliminar producto');

    consoleSpy.mockRestore();
  });

  it('useCreateProducto y useUpdateProducto marcan success en éxito', () => {
    apiMock.post.mockReturnValue(of({}));
    apiMock.put.mockReturnValue(of({}));

    const createHook = TestBed.runInInjectionContext(() => useCreateProducto());
    createHook.create(producto);

    const updateHook = TestBed.runInInjectionContext(() => useUpdateProducto());
    updateHook.update({ id: 'p-1', data: { name: 'Nuevo nombre' } });

    expect(createHook.success()).toBe(true);
    expect(createHook.error()).toBeNull();
    expect(updateHook.success()).toBe(true);
    expect(updateHook.error()).toBeNull();
  });
});
