
import { HttpClient } from '@angular/common/http';
import {inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Book } from '../interfaces/book';


@Injectable({
  providedIn: 'root'
})

export class BookService {
  
  private http=inject (HttpClient)

  public BookList:Book[]=[]

  getBooks():Observable<any>{
    return this.http.get("https://openlibrary.org/subjects/computers.json")
  }

  getBookById(id:string):Observable<any>{
   
      return this.http.get(`https://openlibrary.org/works/${id}.json`)
  }
  
}
