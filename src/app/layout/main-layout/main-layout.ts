import { Component } from '@angular/core';
import { Header } from '../header/header';
import { RouterOutlet } from '../../../../node_modules/@angular/router/types/_router_module-chunk';
import { Footer } from '../footer/footer';

@Component({
  imports: [Header, RouterOutlet, Footer],
  selector: 'app-main-layout',
  styleUrl: './main-layout.css',
  templateUrl: './main-layout.html',
})
export class MainLayout {}
