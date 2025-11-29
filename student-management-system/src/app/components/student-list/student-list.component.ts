import { Component, OnInit } from '@angular/core';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import Swal from 'sweetalert2/dist/sweetalert2.all.js';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  // styleUrls: ['./student-list.component.css'],
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  filtered: Student[] = [];
  q = ''; // search query
  statusFilter = ''; // Active/Inactive/All
  p = 1; // page number for ngx-pagination
  pageSize = 5;

  constructor(private studentService: StudentService, 
    private route: ActivatedRoute,
  public auth: AuthService) {}

  // ngOnInit(): void {
  //   this.load();
  // }
  ngOnInit(): void {
  this.route.paramMap.subscribe(() => {
    this.load();
    
  });
}

  load() {
    this.studentService.getStudents().subscribe(list => {
      this.students = list.sort((a,b) => (a.id || 0) - (b.id || 0));
      this.applyFilters();
    });
  }

  // applyFilters() {
  //   this.filtered = this.students.filter(s => {
  //     const matchesQuery = this.q ? (s.name.toLowerCase().includes(this.q.toLowerCase()) ||
  //       s.course.toLowerCase().includes(this.q.toLowerCase())) : true;
  //     const matchesStatus = this.statusFilter ? s.status === this.statusFilter : true;
  //     return matchesQuery && matchesStatus;
  //   });
  //   this.p = 1;
  // }

  applyFilters() {
  // this.filtered = this.students.filter(s => {
  //   const name = s.name?.toLowerCase() || '';
  //   const course = s.course?.toLowerCase() || '';
  //   const query = this.q?.toLowerCase() || '';
  //   const matchesQuery = this.q
  //     ? (name.includes(query) || course.includes(query))
  //     : true;
  //   const matchesStatus = this.statusFilter ? s.status === this.statusFilter : true;
  //   return matchesQuery && matchesStatus;
  const q = this.q.toLowerCase();

  this.filtered = this.students.filter(s => {
    const matchesQ =
      !q || s.name?.toLowerCase().includes(q) || s.course?.toLowerCase().includes(q);

    const matchesStatus =
      !this.statusFilter || s.status === this.statusFilter;

    return matchesQ && matchesStatus;

  });
  this.p = 1;
}

  deleteStudent(id?: number) {
    if (!id) return;
    Swal.fire({
      title: 'Delete?',
      text: 'Are you sure you want to delete this student?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete'
    }).then(result => {
      if (result.isConfirmed) {
        this.studentService.deleteStudent(id).subscribe(() => {
          Swal.fire('Deleted', 'Student removed', 'success');
          this.load();
          
        });
      }
    });
  }
}