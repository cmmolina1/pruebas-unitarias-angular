import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Calculator} from './calculator';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('PruebasUnitarias');

  ngOnInit():void {
    /*let calculator = new Calculator();
    let result= calculator.multiply(3, 3);
    console.log(result === 9);
    console.log(result !== 6);

    let result3=calculator.divide(10,0);
    console.log(result3===null);*/
    
  
}
}