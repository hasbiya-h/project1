import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
selector:'app-order-book',
standalone:true,
imports:[CommonModule],
templateUrl:'./order-book.html',
styleUrl:'./order-book.css'
})

export class OrderBookComponent{

orders=[
{price:64000,amount:0.5},
{price:63980,amount:0.8},
{price:63950,amount:1.2}
]

}