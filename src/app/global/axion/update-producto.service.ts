import { Injectable, signal } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { UpdateProducto } from '../../interfaces/producto.interface';
import { take } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class UpdateProductoService {
  loading = signal(false);
  error = signal<string | null>(null);
  success = signal(false);

  constructor(private api: ApiService) {}

  update(payload: UpdateProducto) {
    this.loading.set(true);
    this.error.set(null);
    this.success.set(false);

    this.api
      .put(`bp/products/${payload.id}`, payload.data)
      .pipe(take(1))
      .subscribe({
        next: () => {
          this.loading.set(false);
          this.success.set(true);
        },
        error: (err) => {
          console.error(err);
          this.loading.set(false);
          this.error.set('Error al actualizar producto');
        },
      });
  }
}
