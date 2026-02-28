import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type AlertType = 'success' | 'error' | 'info' | 'warning';

export interface AlertState {
  message: string;
  type: AlertType;
  visible: boolean;
}

@Injectable({ providedIn: 'root' })
export class AlertService {

  private _alert = new BehaviorSubject<AlertState>({
    message: '',
    type: 'info',
    visible: false
  });

  alert$ = this._alert.asObservable();

  show(message: string, type: AlertType = 'info') {
    this._alert.next({ message, type, visible: true });

    setTimeout(() => {
      this.hide();
    }, 1000); // 300 milisegundos
  }

  hide() {
    this._alert.next({ message: '', type: 'info', visible: false });
  }
}