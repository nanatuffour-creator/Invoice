import { Component } from '@angular/core';
import { Navbar } from "../navbar/navbar";
import { Shared } from '../../shared/shared';

@Component({
  selector: 'app-layout',
  imports: [Navbar, ...Shared],
  standalone: true,
  templateUrl: './layout.html',
  styleUrls: ['./layout.css'],
})
export class Layout {

}
