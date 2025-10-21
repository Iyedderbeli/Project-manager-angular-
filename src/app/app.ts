import { Component, signal } from '@angular/core';
import { ProjectList } from './components/project-list/project-list';
import { CommonModule } from '@angular/common'; // Import CommonModule for *ngFor and ngClass
import { DatePipe } from '@angular/common'; // Import DatePipe to handle date formatting

@Component({
  selector: 'app-root',
  imports: [CommonModule, ProjectList], // Add CommonModule here to handle directives like *ngFor
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  providers: [DatePipe] // Add DatePipe to the providers
})
export class App {
  protected readonly title = signal('project_manager');
}
