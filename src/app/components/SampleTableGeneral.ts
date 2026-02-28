import { Component, Input, OnInit } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sample-table-general',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule],
  template: `
    <div class="table-container">
      <div class="table-toolbar">
        <input class="search-input" type="text" placeholder="Search..." [(ngModel)]="searchTerm" (input)="onSearch()" />
        <button class="add-btn" type="button" (click)="onAdd()">Agregar</button>
      </div>

      <table class="sample-table" *ngIf="filteredData && filteredData.length">
        <thead>
          <tr>
            <th *ngFor="let col of columns">{{ col.header }}</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let row of pagedData">
            <td *ngFor="let col of columns" [attr.data-label]="col.header">
              <!-- Logo -->
              <ng-container *ngIf="col.field === 'logo'; else normalCell">
                <img [src]="row[col.field]" alt="logo" style="width: 48px; height: 48px; object-fit: cover; border-radius: 50%; box-shadow: 0 1px 4px rgba(0,0,0,0.08);" />
              </ng-container>

              <!-- Acciones -->
              <ng-template #normalCell>
                <ng-container *ngIf="col.field === 'acciones'; else defaultCell">
                  <button class="btn-action edit" (click)="onEditRow ? onEditRow(row) : onEdit(row)" tooltip="Editar">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M3 17.25V21h3.75l11.06-11.06-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z"/>
                    </svg>
                  </button>
                  <button class="btn-action delete" (click)="confirmDelete(row)" tooltip="Eliminar">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M16 9v10H8V9h8m-1.5-6h-5l-1 1H5v2h14V4h-4.5l-1-1z"/>
                    </svg>
                  </button>
                </ng-container>

                <!-- Celdas normales -->
                <ng-template #defaultCell>{{ row[col.field] }}</ng-template>
              </ng-template>
            </td>
          </tr>
        </tbody>
      </table>

      <div *ngIf="!filteredData || !filteredData.length" class="no-data">No hay datos para mostrar.</div>

      <div class="results-count">{{ filteredData.length || 0 }} Resultados</div>

      <div class="pagination">
        <ng-container *ngIf="totalPages > 1">
          <button (click)="prevPage()" [disabled]="currentPage === 1">Anterior</button>
          <span>Página {{ currentPage }} de {{ totalPages }}</span>
          <button (click)="nextPage()" [disabled]="currentPage === totalPages">Siguiente</button>
        </ng-container>
        <label class="page-size-label">
          <select [(ngModel)]="pageSize" (change)="currentPage = 1">
            <option *ngFor="let size of pageSizeOptions" [value]="size">{{ size }}</option>
          </select>
          <span>por página</span>
        </label>
      </div>
    </div>
  `,
  styleUrls: ['./sample-table-general.css']
})
export class SampleTableGeneral implements OnInit {
  @Input() columns: { header: string; field: string }[] = [];
  @Input() data: any[] = [];
  @Input() pageSize = 5;
  @Input() onEditRow?: (row: any) => void;
  @Input() onDeleteRow?: (row: any) => void;

  pageSizeOptions = [5, 10, 15, 20, 50];
  currentPage = 1;
  searchTerm = '';
  filteredData: any[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    this.filteredData = this.data;
  }

  onSearch() {
    const term = this.searchTerm.trim().toLowerCase();
    this.filteredData = term
      ? this.data.filter(row => Object.values(row).some(val => String(val).toLowerCase().includes(term)))
      : this.data;
    this.currentPage = 1;
  }

  get totalPages(): number {
    return Math.ceil((this.filteredData?.length || 0) / this.pageSize) || 1;
  }

  get pagedData() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredData.slice(start, start + this.pageSize);
  }

  nextPage() { if (this.currentPage < this.totalPages) this.currentPage++; }
  prevPage() { if (this.currentPage > 1) this.currentPage--; }

  onAdd() {
    this.router.navigate(['/producto/crear']);
  }

  onEdit(row: any) {
    alert('Editar: ' + JSON.stringify(row));
  }

  confirmDelete(row: any) {
    if (this.onDeleteRow) this.onDeleteRow(row);
  }
}