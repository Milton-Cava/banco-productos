import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ModalConfirmData {
  show: boolean;
  message?: string;
  loading?: boolean;
  confirmText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

@Injectable({ providedIn: 'root' })
export class ModalConfirmService {
  private modalState = new BehaviorSubject<ModalConfirmData>({ show: false });
  modalState$ = this.modalState.asObservable();

  open(data: Omit<ModalConfirmData, 'show'>) {
    this.modalState.next({ ...data, show: true });
  }

  close() {
    this.modalState.next({ show: false });
  }

  confirm() {
    const current = this.modalState.getValue();
    if (current.onConfirm) current.onConfirm();
    this.close();
  }

  cancel() {
    const current = this.modalState.getValue();
    if (current.onCancel) current.onCancel();
    this.close();
  }
}
