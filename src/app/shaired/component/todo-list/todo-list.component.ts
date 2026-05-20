import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../modals/todo';
import { MatDialog } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input()tododata! : Array<Itodo>
  @Output() emitremoveid : EventEmitter<string> = new EventEmitter<string>()
  @Output() emitedittodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  constructor(
    private matdilog : MatDialog
  ) { }

  ngOnInit(): void {
    console.log(this.tododata)
  }

  trackByfun(index : number, item : Itodo){
    return item.todoId
  }

  onRemove(id:string){
    let getconfirm = this.matdilog.open(GetconfirmComponent, {
      width:'450px',
      disableClose : true,
      data:`Are you sure do you want to remove this todoitem with id ${id}`
    })

    getconfirm.afterClosed().subscribe({
      next:res => {
        if(res === true){
          this.emitremoveid.emit(id)
        }
      }
    })
  }

  onEdit(todo : Itodo){
    this.emitedittodo.emit(todo)
  }
}
