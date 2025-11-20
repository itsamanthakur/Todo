import { Component } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLink } from '@angular/router';
import { TodosComponent } from "./MyComponents/todos/todos.component";
import { AboutComponent } from './MyComponents/about/about.component';

@Component({
  selector: 'app-root',
    standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkWithHref],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'cwh-todo-list';
}

