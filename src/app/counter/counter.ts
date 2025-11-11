import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  counter=0;
  showdiv=""
handleCounter(input:string){
  if(input=='plus'){
   this.counter = this.counter+1;
  }
   else if(input=='minus'){
    this.counter=this.counter-1;
    if(this.counter<=-1){
      this.counter=0;
      alert ("counter cannot go below 0");
    }
   } 
   else{
    this.counter=0;
   }
  }
  displayColor(value:string){
  this.showdiv= value;
  }
  
}

