import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators'
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private apiUrl = 'http://localhost:3000/students'; // json-server

  // BehaviorSubject to notify list about changes
  private studentsChanged = new BehaviorSubject<void>(undefined);
  studentsChanged$ = this.studentsChanged.asObservable();

  constructor(private http: HttpClient) {}

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl);
  }

  getStudent(id: number): Observable<Student> {
    // return this.http.get<Student>(${this.apiUrl}/${id});
    return this.http.get<Student>(`${this.apiUrl}/${id}`);
  }

  // addStudent(student: Student): Observable<Student> {
  //   student.createdAt = new Date().toISOString();
  //   return this.http.post<Student>(this.apiUrl, student);
  // }
  addStudent(student: Student): Observable<Student> {
    student.createdAt = new Date().toISOString();
    return new Observable(observer => {
      this.http.post<Student>(this.apiUrl, student).subscribe(res => {
        this.studentsChanged.next(); // notify subscribers
        observer.next(res);
        observer.complete();
      }, err => observer.error(err));
    });
  }

  // updateStudent(id: number, student: Student): Observable<Student> {
  //   return this.http.put<Student>(`${this.apiUrl}/${id}`, student);
  // }

//   updateStudent(id: number | string, data: any) {
//   return this.http.put(`http://localhost:3000/students/${id}`, data);
// }
updateStudent(id: number | string, data: any): Observable<any> {
    return this.http.put(`http://localhost:3000/students/${id}`, data).pipe(
      tap(() => 
        this.studentsChanged.next()) // notify list
    );
  }

  // deleteStudent(id: number): Observable<any> {
  //   return this.http.delete(`${this.apiUrl}/${id}`);
  // }
  deleteStudent(id: number): Observable<any> {
    return this.http.delete(`http://localhost:3000/students/${id}`).pipe(
      tap(() => this.studentsChanged.next()) // notify list
    );
  }
}