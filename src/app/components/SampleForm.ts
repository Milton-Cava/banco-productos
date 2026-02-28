import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-sample-form',
  standalone: true,
  imports: [NgIf],
  template: `
    <h1 class="title">
      <span>{{ title }}</span>
      <img *ngIf="icon" [src]="icon" class="icon" />
    </h1>
    <div *ngIf="errorMessage" class="error-alert" role="alert">
      {{ errorMessage }}
    </div>
    <ng-content></ng-content>
  `,
  styleUrls: ['./SampleForm.css']
})
export class SampleForm {
  @Input() title = '';
  /**
   * Path to the icon image (e.g., 'assets/card-icon.png').
   */
  @Input() icon?: string;
  /**
   * Error message to display (backend or validation).
   */
  @Input() errorMessage?: string;
}