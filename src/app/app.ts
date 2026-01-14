import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { SearchBar} from './components/search-bar/search-bar';
import { HeadBar } from './components/head-bar/head-bar';
import { BookList } from "./components/book-list/book-list";
import { HttpClientModule } from '@angular/common/http';
import { RouterOutlet } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';





@Component({
  selector: 'app-root',
  imports: [ HeadBar, SearchBar, RouterOutlet,
  HttpClientModule, FontAwesomeModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('open-library-app');
}
