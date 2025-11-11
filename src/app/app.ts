import { Component, signal } from '@angular/core';
import { Login } from './login/login';
import { Profile } from './profile/profile';
import { Counter } from "./counter/counter";


@Component({
  selector: 'app-root',
  imports: [Counter,Login,Profile],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = "Hello World"
  name = "Payal"
  
}
