import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Itodo } from '../../modals/todo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges{

  isineditmode:boolean = false
  @ViewChild('todoItem') todoItem !: ElementRef
  @ViewChild('isConfirm') isConfirm !: ElementRef
  @Output() emitnewobj:EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @Output() emitUpdatedObj:EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @Input() geteditobj! : Itodo

  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['geteditobj'].currentValue){
      this.isineditmode = true
      this.todoItem.nativeElement.value = this.geteditobj.todoItem
      this.isConfirm.nativeElement.value = this.geteditobj.isConfirm
    }
  }

  ngOnInit(): void {
  }

  onaddtodo(){
    if(this.todoItem.nativeElement.value && this.isConfirm.nativeElement.value){
      let newobj :Itodo = {
        todoId : Date.now().toString(),
        todoItem : this.todoItem.nativeElement.value,
        isConfirm : this.isConfirm.nativeElement.value === 'true' ? true : false
      }

      this.emitnewobj.emit(newobj)

      this.todoItem.nativeElement.value = ''
      this.isConfirm.nativeElement.value = 'true'
    }
  }

  onUpdatetodo(){
    if(this.todoItem.nativeElement.value && this.isConfirm.nativeElement.value){
      let updated_obj :Itodo = {
        todoId : this.geteditobj.todoId,
        todoItem : this.todoItem.nativeElement.value,
        isConfirm : this.isConfirm.nativeElement.value === 'true' ? true : false
      }

      this.emitUpdatedObj.emit(updated_obj)

      this.todoItem.nativeElement.value = ''
      this.isConfirm.nativeElement.value = 'true'
      this.isineditmode = false
    }
  }
}
