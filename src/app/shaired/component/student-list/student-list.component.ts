import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istd } from '../../modals/student';
import { MatDialog } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {

  @Input()stddata! : Array<Istd>
  @Output() emitremoveId : EventEmitter<string> = new EventEmitter<string>()
  @Output() emideditstd : EventEmitter<Istd> = new EventEmitter<Istd>()
  constructor(
    private matdilog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  trackByfun(index : number, item : Istd){
    return item.id
  }

  onRemove(id:string){
    let getres = this.matdilog.open(GetconfirmComponent, {
      width:'500px',
      disableClose : true,
      data:`Are you sure do you want to remove this std with id ${id}`
    })

    getres.afterClosed().subscribe({
      next:res => {
        if(res === true){
          this.emitremoveId.emit(id)
        }
      }
    })
  }

  onEdit(std:Istd){
    this.emideditstd.emit(std)
  }

}
