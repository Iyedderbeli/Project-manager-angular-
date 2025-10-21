import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { CommonModule } from '@angular/common';
import { TaskList } from '../taskList/task-list/task-list';  // Importation de TaskList

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule, TaskList],  // Ajout de TaskList dans les imports
  templateUrl: './project-list.html',
  styleUrls: ['./project-list.css'],
  providers: [DatePipe]
})
export class ProjectList {
  title = 'Project Manager';
  nameProj = 'Project 1';

  projects = [
  {
    name: 'Website Redesign',
    description: 'Description 1',
    manager: 'Alice',
    startDate: new Date('2023-05-10'),  // Renommé en 'startDate'
    endDate: new Date('2025-10-17'),    // Renommé en 'endDate'
    status: 'En cours',
    tasks: [
      { title: 'Tâche 1', priority: 'Haute', status: 'En attente' },
      { title: 'Tâche 2', priority: 'Moyenne', status: 'En cours' }
    ]
  },
  {
    name: 'Mobile App',
    description: 'Description 2',
    manager: 'Bob',
    startDate: new Date('2024-01-15'),  // Renommé en 'startDate'
    endDate: new Date('2026-02-10'),    // Renommé en 'endDate'
    status: 'Terminé',
    tasks: [
      { title: 'Tâche 1', priority: 'Basse', status: 'Terminé' }
    ]
  }
];

}
