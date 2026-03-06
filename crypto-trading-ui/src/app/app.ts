import { Component } from '@angular/core';

import { MarketTickerComponent } from './trading/market-ticker/market-ticker';
import { PriceChartComponent } from './trading/price-chart/price-chart';
import { OrderBookComponent } from './trading/order-book/order-book';
import { OrderPanelComponent } from './trading/order-panel/order-panel';
import { TradeHistoryComponent } from './trading/trade-history/trade-history';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    MarketTickerComponent,
    PriceChartComponent,
    OrderBookComponent,
    OrderPanelComponent,
    TradeHistoryComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}