import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertService } from '../../global/alertas/alert.sevice';

@Component({
  standalone: true,
  selector: 'app-alert',
  imports: [CommonModule],
  template: `
    <div *ngIf="alert.visible" class="alert show" [ngClass]="'alert-' + alert.type">
      {{ alert.message }}
    </div>
  `,
  styleUrls: ['./alert.component.css']
})
export class AlertComponent {
  alert = { message: '', type: 'info', visible: false };

  constructor(private alertService: AlertService, private cdr: ChangeDetectorRef) {
    this.alertService.alert$.subscribe(alert => {
      this.alert = alert;
      this.cdr.detectChanges();
    });
  }
}
