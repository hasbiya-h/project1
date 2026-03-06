import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
selector:'app-trade-history',
standalone:true,
imports:[CommonModule],
templateUrl:'./trade-history.html',
styleUrl:'./trade-history.css'
})

export class TradeHistoryComponent{

trades=[
{price:64000,amount:0.2,time:"12:01"},
{price:64100,amount:0.1,time:"12:02"},
{price:64200,amount:0.3,time:"12:03"}
]

}