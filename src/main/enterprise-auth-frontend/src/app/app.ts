import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // <-- Bring in the router engine

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],                  // <-- Tell Angular to use <router-outlet>
  templateUrl: './app.html',                // <-- Verified: Points to your app.html file
  styleUrls: ['./app.css']                  // <-- Points to your app.css file
})
export class AppComponent {
  title = 'enterprise-auth-frontend';
}
