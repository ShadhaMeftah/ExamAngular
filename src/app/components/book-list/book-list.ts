import { Component, inject, OnInit} from '@angular/core';
import { BookService } from '../../services/book-service';
import {Book} from '../../interfaces/book';
import { Router } from '@angular/router';


@Component({
  selector: 'app-book-list',
  imports: [],
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css']
})
export class BookList implements OnInit {
  bookService=inject(BookService)

  router=inject(Router)

 // Donc ici la liste des books dans service aura le résultat de l'API
   ngOnInit(): void {

     this.bookService.getBooks().subscribe(
      data => {
        console.log("API data:", data);
        this.bookService.BookList = data.works;
      },
      error => console.error(error)
    );
      // this.bookService.getBooks().subscribe(
        //(data)=>{ this.bookService.BookList=data.works; } )
  }

navigateTo(key:string){
  const cleanedKey = key.replace('/works/', '');
  this.router.navigate(['works', cleanedKey]);

}


}
