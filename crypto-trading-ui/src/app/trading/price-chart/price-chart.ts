import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-price-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './price-chart.html',
  styleUrls: ['./price-chart.css']
})
export class PriceChartComponent {

  prices = [64000, 64200, 64100, 64500, 64800];

}