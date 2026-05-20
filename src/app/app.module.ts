import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatDialogModule} from '@angular/material/dialog';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatIconModule} from '@angular/material/icon';
import { TodoListComponent } from './shaired/component/todo-list/todo-list.component';
import { TodoDashboardComponent } from './shaired/component/todo-dashboard/todo-dashboard.component';
import { TodoFormComponent } from './shaired/component/todo-form/todo-form.component';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { GetconfirmComponent } from './shaired/component/getconfirm/getconfirm.component';
import { StudentDashboardComponent } from './shaired/component/student-dashboard/student-dashboard.component';
import { StudentListComponent } from './shaired/component/student-list/student-list.component';
import { SturndetFormComponent } from './shaired/component/sturndet-form/sturndet-form.component';



@NgModule({
  declarations: [
    AppComponent,
    TodoListComponent,
    TodoDashboardComponent,
    TodoFormComponent,
    GetconfirmComponent,
    StudentDashboardComponent,
    StudentListComponent,
    SturndetFormComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatCardModule,
    MatDialogModule,
    MatSnackBarModule,
    MatIconModule,
    MatCheckboxModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
