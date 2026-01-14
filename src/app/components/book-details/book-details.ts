import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BookService } from '../../services/book-service';
import { Book } from '../../interfaces/book';

@Component({
  selector: 'app-book-details',
  imports: [],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css'
})
export class BookDetails implements OnInit{
  route=inject(ActivatedRoute)
  BookId:string='';
  bookService=inject(BookService)
  book:Book|null=null

  ngOnInit(): void {

    //Il capture avec snapchot ce qui est renvoyé dans l'url ici c'est id, et ceci est envoyé avec le service route
  this.BookId=this.route.snapshot.params['id']
  console.log(this.BookId); // devrait afficher OL17365W

  this.bookService.getBookById(this.BookId).subscribe(
    Response=>this.book=Response
  )
   console.log(this.book?.first_publish_year);


}
}
