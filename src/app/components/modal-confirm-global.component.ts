import { Component, ChangeDetectorRef } from '@angular/core';
import { ModalConfirmService } from '../global/modal-confirm.service';
import { NgIf } from '@angular/common';
import { ModalConfirmComponent } from './modal-confirm.component';

@Component({
  selector: 'app-modal-confirm-global',
  standalone: true,
  imports: [NgIf, ModalConfirmComponent],
  template: `
    <app-modal-confirm
      *ngIf="modal.show"
      [show]="modal.show"
      [message]="modal.message || ''"
      [loading]="modal.loading || false"
      [confirmText]="modal.confirmText || 'Confirmar'"
      (confirm)="service.confirm()"
      (cancel)="service.cancel()"
    ></app-modal-confirm>
  `
})
export class ModalConfirmGlobalComponent {
  modal: any = { show: false, message: '', loading: false, confirmText: 'Confirmar', onConfirm: undefined, onCancel: undefined };
  constructor(public service: ModalConfirmService, private cdr: ChangeDetectorRef) {
    this.service.modalState$.subscribe((state: any) => {
      console.log('Modal state changed:', state);
      this.modal = { ...this.modal, ...state };
      this.cdr.detectChanges();
    });
  }
}
