import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StudentService } from '../../services/student.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Student } from '../../models/student.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html'
})
export class StudentFormComponent implements OnInit {
  studentForm!: FormGroup;
  editMode = false;
  studentId?: number;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.studentForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      course: ['', Validators.required],
      score: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
      status: ['Active', Validators.required],
      email: ['', [Validators.email]],
      phone: ['']
    });
    

    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      if (idParam) {
        this.editMode = true;
        this.studentId = Number(idParam);
        // this.studentId = +id;
        this.studentService.getStudent(this.studentId).subscribe(s => {
          this.studentForm.patchValue(s);
        });
      }
    });
  }

  submit() {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }
    // const data: Student = this.studentForm.value;
    // if (this.editMode && this.studentId) {
    //   this.studentService.updateStudent(this.studentId, data).subscribe(() => {
    //     Swal.fire('Updated', 'Student updated successfully', 'success');
    //     this.router.navigate(['/students']);
    //   });
    // } else {
    //   this.studentService.addStudent(data).subscribe(() => {
    //     Swal.fire('Saved', 'Student added successfully', 'success');
    //     this.router.navigate(['/students']);
    const data = this.studentForm.value;

  if (this.editMode) {
    this.studentService.updateStudent(this.studentId!, data).subscribe(() => {
      Swal.fire('Updated', 'Student updated successfully', 'success');
      this.router.navigate(['/students']);
    });
  } else {
    this.studentService.addStudent(data).subscribe(() => {
      Swal.fire('Saved', 'Student added successfully', 'success');
      this.router.navigate(['/students']);

      });
  }
}
}
