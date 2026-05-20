import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../modals/todo';
import { todoArr } from '../../const/todo';
import { SnakbarService } from '../../services/snakbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  editobjholder !: Itodo
  todoarr !: Array<Itodo>
  constructor(
    private _snakbar : SnakbarService
  ) { }
  
  ngOnInit(): void {
    this.todoarr = todoArr
  }

  getnewobj(todo :Itodo){
    this.todoarr.push(todo)

    this._snakbar.Opensnakbar(`The todo item with id ${todo.todoId} is added successfully!!!`)
  }

  getRemoveId(id:string){
    let getindex = this.todoarr.findIndex((ele) => ele.todoId === id)
    let item = this.todoarr.splice(getindex, 1)

    this._snakbar.Opensnakbar(`The todo item with id ${item[0].todoId} is removed successfully!!!`)

  }

  geteditdata(todo:Itodo){
    this.editobjholder = todo
  }

  getupdatedtodo(todo : Itodo){
    let getindex = this.todoarr.findIndex((ele) => ele.todoId === todo.todoId)
    this.todoarr[getindex] = todo

    this._snakbar.Opensnakbar(`The todo item with id ${todo.todoId} is Updated successfully!!!`)

  }
}
