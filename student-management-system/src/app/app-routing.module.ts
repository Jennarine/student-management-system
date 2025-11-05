import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentListComponent } from './components/student-list/student-list.component';
import { StudentFormComponent } from './components/student-form/student-form.component';
import { StudentProfileComponent } from './components/student-profile/student-profile.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';

// const routes: Routes = [
//   { path: '', component: DashboardComponent },
//   { path: 'students', component: StudentListComponent },
//   { path: 'student/add', component: StudentFormComponent },
//   { path: 'student/edit/:id', component: StudentFormComponent },
//   { path: 'student/:id', component: StudentProfileComponent },
//   { path: '', redirectTo: '' }
// ];
const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }, // 👈 fixed
  { path: 'dashboard', component: DashboardComponent },
  { path: 'students', component: StudentListComponent },
  { path: 'student/:id', component: StudentProfileComponent },
  { path: 'student-form', component: StudentFormComponent },
   { path: 'students/edit/:id', component: StudentFormComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }