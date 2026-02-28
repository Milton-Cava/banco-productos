import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges, effect } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { SampleForm } from '../../../components/SampleForm';
import { AlertService } from '../../../global/alertas/alert.sevice';
import { getProductoById } from '../../../global/axion/producto.action';
import { UpdateProductoService } from '../../../global/axion/update-producto.service';

@Component({
  standalone: true,
  selector: 'app-create-producto',
  imports: [SampleForm, FormsModule, NgIf],
  template: `
<div class="form-page-center">

  <app-sample-form [title]="title" [icon]="icon">

    <div class="page">
      <div class="card">

        <h2 class="title">Formulario de Registro</h2>
        <div class="divider"></div>

        <form #formRef="ngForm" class="form-grid" (ngSubmit)="onSubmit(formRef)">

          <!-- ID -->
          <div class="field">
            <label>ID</label>
            <input type="text"
              [(ngModel)]="formProducto.id"
              name="id"
              required minlength="3" maxlength="10"
              #id="ngModel"
              (blur)="verificarId()"
              [class.invalid]="(id.invalid || idExiste) && (id.touched || formRef.submitted)"
              [disabled]="readOnlyId"
            />
            <span *ngIf="id.errors?.['required'] && (id.touched || formRef.submitted)" class="error">
              Campo requerido
            </span>
            <span *ngIf="id.errors?.['minlength']" class="error">
              Mínimo 3 caracteres
            </span>
            <span *ngIf="idExiste" class="error">
              Este ID ya existe
            </span>
          </div>

          <!-- Nombre -->
          <div class="field">
            <label>Nombre</label>
            <input type="text"
              [(ngModel)]="formProducto.name"
              name="name"
              required minlength="5" maxlength="100"
              #nameCtrl="ngModel"
              [class.invalid]="nameCtrl.invalid && (nameCtrl.touched || formRef.submitted)"
            />
            <span *ngIf="nameCtrl.errors?.['required'] && (nameCtrl.touched || formRef.submitted)" class="error">
              Campo requerido
            </span>
            <span *ngIf="nameCtrl.errors?.['minlength']" class="error">
              Mínimo 5 caracteres
            </span>
          </div>

          <!-- Descripción -->
          <div class="field">
            <label>Descripción</label>
            <input type="text"
              [(ngModel)]="formProducto.description"
              name="description"
              required minlength="10" maxlength="200"
              #descCtrl="ngModel"
              [class.invalid]="descCtrl.invalid && (descCtrl.touched || formRef.submitted)"
            />
            <span *ngIf="descCtrl.errors?.['required'] && (descCtrl.touched || formRef.submitted)" class="error">
              Campo requerido
            </span>
            <span *ngIf="descCtrl.errors?.['minlength']" class="error">
              Mínimo 10 caracteres
            </span>
          </div>

          <!-- Logo -->
          <div class="field">
            <label>Logo</label>
            <input type="text"
              [(ngModel)]="formProducto.logo"
              name="logo"
              required
              #logo="ngModel"
              [class.invalid]="logo.invalid && (logo.touched || formRef.submitted)"
            />
            <span *ngIf="logo.invalid && (logo.touched || formRef.submitted)" class="error">
              Campo requerido
            </span>
          </div>

          <!-- Fecha liberación -->
          <div class="field">
            <label>Fecha Liberación</label>
            <input type="date"
              [(ngModel)]="formProducto.date_release"
              name="date_release"
              required
              [min]="today"
              (ngModelChange)="onFechaLiberacionChange($event)"
              #fechaLib="ngModel"
              [class.invalid]="fechaLib.invalid && (fechaLib.touched || formRef.submitted)"
            />
            <span *ngIf="fechaLib.errors?.['required'] && (fechaLib.touched || formRef.submitted)" class="error">
              Campo requerido
            </span>
            <span *ngIf="fechaLib.errors?.['min']" class="error">
              Debe ser hoy o mayor
            </span>
          </div>

          <!-- Fecha revisión -->
          <div class="field">
            <label>Fecha Revisión</label>
            <input type="date"
              [(ngModel)]="formProducto.date_revision"
              name="date_revision"
              required
              disabled
              #fechaRev="ngModel"
            />
          </div>

          <!-- BOTONES -->
          <div class="actions">
            <button type="button" class="btn-reset" (click)="reset(formRef)">Reiniciar</button>
            <button type="submit" class="btn-submit" [disabled]="editMode && updater.loading()">
              {{ editMode ? (updater.loading() ? 'Actualizando...' : 'Actualizar') : 'Guardar' }}
            </button>
          </div>

        </form>

      </div>
    </div>

  </app-sample-form>
</div>
  `,
  styleUrls: ['./createProducto.component.css']
})
export class CreateProductoComponent implements OnInit, OnChanges {
  @Input() readOnlyId = false;
  @Input() editMode = false;
  @Input() icon?: string;
  @Input() title = 'Banco';
  @Input() producto: any = null;
  formProducto: any = {
    id: '',
    name: '',
    description: '',
    logo: '',
    date_release: '',
    date_revision: ''
  };
  @Output() submitForm = new EventEmitter<{ producto: any, action: 'edit' | 'save' }>();

  today = new Date().toISOString().split('T')[0];
  idExiste = false;
  constructor(private alert: AlertService, private router: Router, public updater: UpdateProductoService) {
    // Reaccionar a success
    effect(() => {
      if (this.updater.success()) {
        this.alert.show('Producto actualizado correctamente', 'success');
        if (this.editMode) {
          setTimeout(() => {
            this.router.navigate(['/producto/producto-nav']);
          }, 800);
        }
      }
    });
    // Reaccionar a error
    effect(() => {
      if (this.updater.error()) {
        this.alert.show(this.updater.error()!, 'error');
      }
    });
  }


  ngOnInit() {
    this.initProducto();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['producto']) {
      this.initProducto();
    }
  }

  private initProducto() {
    if (!this.formProducto) this.formProducto = {};
    Object.assign(this.formProducto, this.producto || {
      id: '',
      name: '',
      description: '',
      logo: '',
      date_release: '',
      date_revision: ''
    });
  }

  verificarId() {
    if (!this.formProducto.id) {
      this.idExiste = false;
      return;
    }
    getProductoById(this.formProducto.id).subscribe({
      next: (res) => {
        this.idExiste = !!res;
      },
      error: () => {
        this.idExiste = false;
      }
    });
  }

  onFechaLiberacionChange(value: string) {
    if (!value) return;
    const date = new Date(value);
    date.setFullYear(date.getFullYear() + 1);
    this.formProducto.date_revision = date.toISOString().split('T')[0];
  }

  reset(form: NgForm) {
    form.resetForm();
    this.idExiste = false;
  }

  onSubmit(form: NgForm) {
    if (form.invalid || this.idExiste) {
      Object.values(form.controls).forEach((control: any) => control?.markAsTouched?.());
      this.alert.show('Formulario inválido o ID existente', 'error');
      console.log('NO SE ENVÍA: Formulario inválido o ID existente', this.producto);
      return;
    }


    if (this.editMode) {
      // Usar SIEMPRE los valores actuales del formulario
      const producto = {
        id: this.formProducto.id,
        data: {
          name: this.formProducto.name,
          description: this.formProducto.description,
          logo: this.formProducto.logo,
          date_release: this.formProducto.date_release,
          date_revision: this.formProducto.date_revision
        }
      };
      console.log('Actualizando producto (PUT):', producto);
      this.updater.update(producto);
      return;
    }

    this.submitForm.emit({ producto: this.formProducto, action: 'save' });
  }
}