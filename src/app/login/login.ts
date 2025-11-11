import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  name = "";
  displayName="";
  email="";
getName(event:Event){
const input = (event.target as HTMLInputElement).value;
this.name=input;
}
showName(){
 this.displayName = this.name;
}
setName(){
  this.name="Ishu"
}
getEmail(val:string)
{
  console.log(val);
  this.email = val;
}
setEmail()
{
  this.email="default@gmail.com"
  console.log(this.email);
  
}
}
