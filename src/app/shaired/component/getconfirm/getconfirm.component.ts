import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-getconfirm',
  templateUrl: './getconfirm.component.html',
  styleUrls: ['./getconfirm.component.scss'],
})
export class GetconfirmComponent implements OnInit {

  msgdata !: string
  constructor(
    private matdilogref : MatDialogRef<GetconfirmComponent>,
    @Inject(MAT_DIALOG_DATA) msg :string
  ) { 
    this.msgdata = msg
  }

  ngOnInit(): void {
  }

  onClose(msg : boolean){
    this.matdilogref.close(msg)
  }

}
