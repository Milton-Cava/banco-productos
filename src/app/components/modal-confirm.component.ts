import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-modal-confirm',
  standalone: true,
  imports: [NgIf],
  template: `
    <div *ngIf="show" class="modal-overlay">
      <div class="modal">
        <p>{{ message }}</p>
        <div class="modal-actions">
          <button class="btn-cancel" (click)="cancel.emit()">Cancelar</button>
          <button class="btn-confirm" [disabled]="loading" (click)="confirm.emit()">
            {{ loading ? 'Procesando...' : confirmText }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.45);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1200;
      padding: 16px;
      box-sizing: border-box;
    }

    .modal {
      background: #fff;
      border-radius: 12px;
      padding: 24px;
      min-width: 320px;
      max-width: 520px;
      width: 100%;
      box-shadow: 0 10px 32px rgba(0, 0, 0, 0.2);
      text-align: center;
    }

    .modal-actions {
      display: flex;
      gap: 12px;
      margin-top: 20px;
      justify-content: center;
    }

    .btn-cancel,
    .btn-confirm {
      border: none;
      border-radius: 6px;
      padding: 10px 20px;
      font-weight: 600;
      cursor: pointer;
    }

    .btn-cancel {
      background: #f3f4f6;
      color: #222;
    }

    .btn-confirm {
      background: #ffe082;
      color: #222;
    }

    .btn-confirm[disabled] {
      opacity: 0.6;
      cursor: not-allowed;
    }
  `]
})
export class ModalConfirmComponent {
  @Input() show = false;
  @Input() message = '';
  @Input() confirmText = 'Confirmar';
  @Input() loading = false;
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
}
