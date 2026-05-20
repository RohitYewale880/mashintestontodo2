import { Component, OnInit } from '@angular/core';
import { Istd } from '../../modals/student';
import { stdArr } from '../../const/student';
import { SnakbarService } from '../../services/snakbar.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {

  editstd! : Istd
  stdarr !: Array<Istd>
  constructor(
    private snakbar : SnakbarService
  ) { }

  ngOnInit(): void {
    this.stdarr = stdArr
  }

  getnewobj(std : Istd){
    this.stdarr.push(std)

    this.snakbar.Opensnakbar(`The student with id ${std.id} is Added successfully!!!`)
  }

  getRemoveId(id:string){
    let getindex = this.stdarr.findIndex((ele) => ele.id === id)
    let item = this.stdarr.splice(getindex, 1)

    this.snakbar.Opensnakbar(`The student with id ${item[0].id} is Removed successfully!!!`)

  }

  geteditstd(std:Istd){
    this.editstd = std
  }

  getupdatedstd(std : Istd){
    let getindex = this.stdarr.findIndex((ele) => ele.id === std.id)
    this.stdarr[getindex] = std

    this.snakbar.Opensnakbar(`The student with id ${std.id} is Updated successfully!!!`)
  }
}
