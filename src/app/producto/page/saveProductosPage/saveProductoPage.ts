
import { Component } from '@angular/core';
import { CreateProductoComponent } from '../../components/createProducto/createProducto.component';
import { AlertService } from '../../../global/alertas/alert.sevice';
import { ApiService } from '../../../services/api.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-save-producto-page',
  imports: [CreateProductoComponent],
  template: `
    <div>
      <app-create-producto [icon]="icon" [title]="title" (submitForm)="onCreate($event)"></app-create-producto>
    </div>
  `
})

export class SaveProductoPage {
  icon = 'assets/card-icon.png';
  title = 'Banco';

  constructor(private api: ApiService, private alert: AlertService, private router: Router) {}

  onCreate(event: { producto: any, action: 'edit' | 'save' }) {
    if (event.action === 'save') {
      this.api.post('bp/products', event.producto).subscribe({
        next: () => {
          this.alert.show('Producto creado correctamente', 'success');
          setTimeout(() => {
            this.router.navigate(['/producto/producto-nav']);
          }, 800);
        },
        error: () => this.alert.show('Error al crear producto', 'error')
      });
    }
  }
}
