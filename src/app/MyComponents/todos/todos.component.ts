import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo } from "../../Todo";
import { TodoItemComponent } from "../todo-item/todo-item.component";
import { AddTodoComponent } from "../add-todo/add-todo.component";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    AddTodoComponent,
    TodoItemComponent
  ],
  templateUrl: './todos.component.html',
  styleUrls: ['./todos.component.css']
})
export class TodosComponent {
  // addTodo($event: Todo) {
  // throw new Error('Method not implemented.');
localItem: string | null;
todos!: Todo[];
  localStorage: any;
constructor() {
   this.localItem = localStorage.getItem("todos");
   if(this.localItem == null){
  this.todos = []
   }
   else{
    this.todos = JSON.parse(this.localItem);
   }
}

deleteTodo(todo: Todo) {
  console.log(todo);
  const index = this.todos.indexOf(todo);
  this.todos.splice(index, 1);
  localStorage.setItem("todos", JSON.stringify(this.todos));
}

addTodo(todo: Todo) {
  console.log(todo);
  const index = this.todos.indexOf(todo);
  this.todos.push(todo);
  localStorage.setItem("todos", JSON.stringify(this.todos));
}
toggleTodo(todo: Todo) {
   const index = this.todos.indexOf(todo);
  this.todos[index].active = !this.todos[index].active;
  localStorage.setItem("todos", JSON.stringify(this.todos));
}
}
