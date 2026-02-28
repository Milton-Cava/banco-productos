
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AlertComponent } from './global/alertas/alert.component';
import { ModalConfirmGlobalComponent } from './components/modal-confirm-global.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AlertComponent, ModalConfirmGlobalComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
