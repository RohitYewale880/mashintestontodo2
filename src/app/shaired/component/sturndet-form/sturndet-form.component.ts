import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Istd } from '../../modals/student';

@Component({
  selector: 'app-sturndet-form',
  templateUrl: './sturndet-form.component.html',
  styleUrls: ['./sturndet-form.component.scss']
})
export class SturndetFormComponent implements OnInit, OnChanges{

  isineditmode: boolean = false

  @ViewChild('fname') fname!: ElementRef
  @ViewChild('lname') lname!: ElementRef
  @ViewChild('email') email!: ElementRef
  @ViewChild('contact') contact!: ElementRef
  @ViewChild('isActive') isActive!: ElementRef

  @Output() emitnewobj:EventEmitter<Istd> = new EventEmitter<Istd>()
  @Output() emitupdatedobj:EventEmitter<Istd> = new EventEmitter<Istd>()
  @Input() geteditobj !:Istd

  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['geteditobj'].currentValue){
      this.isineditmode = true
      this.fname.nativeElement.value = this.geteditobj.fname
      this.lname.nativeElement.value = this.geteditobj.lname
      this.email.nativeElement.value = this.geteditobj.email
      this.contact.nativeElement.value = this.geteditobj.contact
      this.isActive.nativeElement.value = this.geteditobj.isActive
    }
  }

  ngOnInit(): void {
  }

  onAddstd() {
    if (this.fname.nativeElement.value &&
      this.lname.nativeElement.value &&
      this.email.nativeElement.value &&
      this.contact.nativeElement.value &&
      this.isActive.nativeElement.value
    ) {
      let newobj: Istd = {
        id: Date.now().toString(),
        fname: this.fname.nativeElement.value,
        lname: this.lname.nativeElement.value,
        email: this.email.nativeElement.value,
        contact: this.contact.nativeElement.value,
        isActive: this.isActive.nativeElement.value === 'true' ? true : false
      }

      this.emitnewobj.emit(newobj)

      this.fname.nativeElement.value = ''
      this.lname.nativeElement.value = ''
      this.email.nativeElement.value = ''
      this.contact.nativeElement.value = ''
      this.isActive.nativeElement.value = 'true'
    }
  }

   onUpdate(){
      if (this.fname.nativeElement.value &&
      this.lname.nativeElement.value &&
      this.email.nativeElement.value &&
      this.contact.nativeElement.value &&
      this.isActive.nativeElement.value
    ) {
      let updated_obj: Istd = {
        id: this.geteditobj.id,
        fname: this.fname.nativeElement.value,
        lname: this.lname.nativeElement.value,
        email: this.email.nativeElement.value,
        contact: this.contact.nativeElement.value,
        isActive: this.isActive.nativeElement.value === 'true' ? true : false
      }

      this.emitupdatedobj.emit(updated_obj)

      this.fname.nativeElement.value = ''
      this.lname.nativeElement.value = ''
      this.email.nativeElement.value = ''
      this.contact.nativeElement.value = ''
      this.isActive.nativeElement.value = 'true'
      this.isineditmode = false
    }
    }

}
