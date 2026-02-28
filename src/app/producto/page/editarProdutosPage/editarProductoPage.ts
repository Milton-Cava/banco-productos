
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SampleForm } from '../../../components/SampleForm';
import { CreateProductoComponent } from '../../components/createProducto/createProducto.component';
import { useGetProductoById } from '../../../global/axion/producto.action';

@Component({
  standalone: true,
  selector: 'app-editar-producto-page',
  imports: [CommonModule, CreateProductoComponent],
  template: `
    <div *ngIf="productoState.loading()">Cargando producto...</div>

    <div *ngIf="productoState.error()">
      {{ productoState.error() }}
    </div>

    <ng-container *ngIf="productoFormData() as producto">
      <app-create-producto
        [title]="'Editar producto'"
        [icon]="icon"
        [producto]="producto"
        [readOnlyId]="true"
        [editMode]="true"
      ></app-create-producto>
    </ng-container>
  `
})
export class EditarProductoPage {
  icon = 'assets/card-icon.png';

  private route = inject(ActivatedRoute);
  productoState = useGetProductoById(
    this.route.snapshot.paramMap.get('id')!
  );

  productoFormData = computed(() => {
    const raw = this.productoState.data();
    if (!raw) return null;

    return {
      id: raw.id ?? '',
      name: raw.name ?? '',
      description: raw.description ?? '',
      logo: raw.logo ?? '',
      date_release: raw.date_release ? raw.date_release.substring(0, 10) : '',
      date_revision: raw.date_revision ? raw.date_revision.substring(0, 10) : ''
    };
  });

}