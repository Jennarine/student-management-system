import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private apiUrl = 'http://localhost:3000/students'; // json-server

  constructor(private http: HttpClient) {}

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl);
  }

  getStudent(id: number): Observable<Student> {
    // return this.http.get<Student>(${this.apiUrl}/${id});
    return this.http.get<Student>(`${this.apiUrl}/${id}`);
  }

  addStudent(student: Student): Observable<Student> {
    student.createdAt = new Date().toISOString();
    return this.http.post<Student>(this.apiUrl, student);
  }

  // updateStudent(id: number, student: Student): Observable<Student> {
  //   return this.http.put<Student>(`${this.apiUrl}/${id}`, student);
  // }

  updateStudent(id: number | string, data: any) {
  return this.http.put(`http://localhost:3000/students/${id}`, data);
}

  deleteStudent(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}