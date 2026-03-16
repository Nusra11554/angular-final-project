import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Book } from './models/book';
import { BookService } from './services/book.services';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  books: Book[] = [];

  book: Book = {
    id: 0,
    title: '',
    author: '',
    isbn: '',
    publicationDate: ''
  };

  isEditMode = false;

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.bookService.getBooks().subscribe(data => {
      this.books = data;
    });
  }

  onSubmit(): void {
    if (this.isEditMode) {
      this.bookService.updateBook(this.book).subscribe(() => {
        this.resetForm();
        this.loadBooks();
      });
    } else {
      const newBook = { ...this.book, id: 0 };
      this.bookService.addBook(newBook).subscribe(() => {
        this.resetForm();
        this.loadBooks();
      });
    }
  }

  editBook(book: Book): void {
    this.book = { ...book };
    this.isEditMode = true;
  }

  deleteBook(id: number): void {
    this.bookService.deleteBook(id).subscribe(() => {
      this.loadBooks();
    });
  }

  resetForm(): void {
    this.book = {
      id: 0,
      title: '',
      author: '',
      isbn: '',
      publicationDate: ''
    };
    this.isEditMode = false;
  }
}