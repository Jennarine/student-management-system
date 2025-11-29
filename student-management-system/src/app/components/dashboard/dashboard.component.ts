// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-dashboard',
//   templateUrl: './dashboard.component.html',
//   styleUrls: ['./dashboard.component.css']
// })
// export class DashboardComponent {

// }
import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  students: Student[] = [];
  total = 0;
  active = 0;
  inactive = 0;
  avgScore = 0;

  constructor(private studentService: StudentService, private route: ActivatedRoute) {}

  // ngOnInit(): void {
  //   this.studentService.getStudents().subscribe(list => {
  //     this.students = list;
  //     this.total = list.length;
  //     this.active = list.filter(s => s.status === 'Active').length;
  //     this.inactive = list.filter(s => s.status === 'Inactive').length;
  //     this.avgScore = list.length ? Math.round(list.reduce((a,b)=> a + (b.score||0),0) / list.length) : 0;
  ngOnInit(): void {
  this.route.paramMap.subscribe(() => {
    this.loadDashboard();
  });
}

loadDashboard() {
  this.studentService.getStudents().subscribe(list => {
    this.students = list;
    this.total = list.length;
    this.active = list.filter(s => s.status === 'Active').length;
    this.inactive = list.filter(s => s.status === 'Inactive').length;
    this.avgScore = list.length ? Math.round(list.reduce((a,b)=> a + (b.score||0),0) / list.length) : 0;

    });
  }
}