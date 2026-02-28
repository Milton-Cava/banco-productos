import { Component } from '@angular/core';
import { TableProductoComponent } from '../../components/tableProducto/tableProducto.component';

@Component({
	standalone: true,
	selector: 'app-table-producto-page',
	imports: [TableProductoComponent],
	template: `
		<div>
			<app-table-producto [title]="title" [icon]="icon"></app-table-producto>
		</div>
	`
})
export class TableProductoPage {
	title = 'Banco';
	icon = 'assets/card-icon.png';
}
