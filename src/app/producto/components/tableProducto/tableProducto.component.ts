import { Component, Input, computed, effect } from '@angular/core';
import { SampleForm } from '../../../components/SampleForm';
import { SampleTableGeneral } from '../../../components/SampleTableGeneral';
import { ModalConfirmComponent } from '../../../components/modal-confirm.component';
import { columnsProductoTable } from '../../hooks';
import { useGetProductos } from '../../../global';
import { useDeleteProducto } from '../../../global/axion/producto.action';
import { AlertService } from '../../../global/alertas/alert.sevice';
import { NgIf, NgForOf, CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IData, Producto } from '../../../interfaces/producto.interface';

@Component({
  standalone: true,
  selector: 'app-table-producto',
  imports: [SampleForm, SampleTableGeneral, ModalConfirmComponent, NgIf, CommonModule],
  template: `
    <app-sample-form [title]="title" [icon]="icon" [errorMessage]="errorMessage">

      <div *ngIf="productos.loading()">Cargando productos...</div>

      <div *ngIf="productos.error()">
        {{ productos.error() }}
      </div>

      <app-sample-table-general
        *ngIf="productos.data()"
        [columns]="columns"
        [data]="tableData()"
        [pageSize]="5"
        [onEditRow]="onEdit.bind(this)"
        [onDeleteRow]="onDelete.bind(this)">
      </app-sample-table-general>

      <app-modal-confirm
        [show]="showDeleteModal"
        [message]="'¿Estás seguro de eliminar el producto ' + (productoAEliminar?.name || '') + '?'"
        [confirmText]="'Confirmar'"
        [loading]="deleteHook.loading()"
        (confirm)="confirmarEliminar()"
        (cancel)="cancelarEliminar()"
      ></app-modal-confirm>
    </app-sample-form>
  `
})
export class TableProductoComponent {

  @Input() title = 'Banco';
  @Input() icon?: string;
  @Input() errorMessage?: string;

  columns = columnsProductoTable;

  //  Hook correcto
  productos = useGetProductos({ page: 1, pageSize: 50 });

  //Adaptador de datos
  tableData = computed(() => {
    const res = this.productos.data();
    if (!res) return [];
     
    return res.data.map(p => ({
      id: p.id,
      logo: p.logo,
      name: p.name,
      description: p.description,
      date_release: this.formatDate(p.date_release),
      date_revision: this.formatDate(p.date_revision),
      acciones: true // Necesario para que la columna de acciones funcione
    }));
  });

  private formatDate(date: string) {
    if (!date) return '';
    return new Date(date).toLocaleDateString();
  }

  showDeleteModal = false;
  productoAEliminar: Producto | null = null;
  deleteHook = useDeleteProducto();

  constructor(private router: Router, private alert: AlertService) {
    effect(() => {
      if (this.deleteHook.success()) {
        this.alert.show('Producto eliminado correctamente', 'success');
        this.showDeleteModal = false;
        this.productoAEliminar = null;
        // Recargar productos (opcional: puedes mejorar con un refresh real)
        window.location.reload();
      }
      if (this.deleteHook.error()) {
        this.alert.show(this.deleteHook.error()!, 'error');
      }
    });
  }

  onEdit(row: Producto) {
    this.router.navigate(['/producto/editar', row.id]);
  }

  // DEBUG: Verifica que el método se ejecuta
  onDelete(row: Producto) {
    this.productoAEliminar = row;
    this.showDeleteModal = true;
  }

  cancelarEliminar() {
    this.showDeleteModal = false;
    this.productoAEliminar = null;
  }

  confirmarEliminar() {
    if (this.productoAEliminar) {
      this.deleteHook.remove(this.productoAEliminar.id);
    }
  }
  // ...existing code...

// Agrega el modal de confirmación al template
// (puedes ajustar el estilo según tu modal real)
}