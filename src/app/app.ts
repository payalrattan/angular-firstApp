import { Component, signal } from '@angular/core';
import { Login } from './login/login';
import { Profile } from './profile/profile';


@Component({
  selector: 'app-root',
  imports: [Login,Profile],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = "Hello World"
  name = "Payal"
  
}
