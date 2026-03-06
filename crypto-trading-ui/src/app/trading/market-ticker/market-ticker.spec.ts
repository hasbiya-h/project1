import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarketTicker } from './market-ticker';

describe('MarketTicker', () => {
  let component: MarketTicker;
  let fixture: ComponentFixture<MarketTicker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarketTicker],
    }).compileComponents();

    fixture = TestBed.createComponent(MarketTicker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
