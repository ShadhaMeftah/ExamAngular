import { Component, inject } from '@angular/core';
import { BookService } from '../../services/book-service';
import id from '@angular/common/locales/extra/id';
import { FontAwesomeModule, FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';



@Component({
  selector: 'app-search-bar',
  imports: [FaIconComponent],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css'
})
export class SearchBar {

  faMagnifyingGlass = faMagnifyingGlass;

  bookService=inject(BookService)


    updateBookList(title: string) {
  this.bookService.getBooks().subscribe(
    (response: any) => {
      const works = response.works ?? []; // sécurité au cas où
      this.bookService.BookList = works.filter(
        (book: any) => book.title.toUpperCase().includes(title.toUpperCase())
      );
    }
  );
}

  updateBookListyear(year: string) {
  this.bookService.getBooks().subscribe(
    (response: any) => {
      const works = response.works ?? [];
      this.bookService.BookList = works.filter(
        (book: any) => {
          const cleanKey = book.first_publish_year.replace('/works/', '').toUpperCase();
          return cleanKey.includes(year.toUpperCase());
        }
      );
    }
  );
}



}

 

