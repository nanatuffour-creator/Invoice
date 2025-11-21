import { Component, signal } from '@angular/core';
import { Shared } from '../shared/shared';
import { Layout } from "../components/layout/layout";

@Component({
  selector: 'app-root',
  imports: [...Shared, Layout],
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('Invoice');
}
