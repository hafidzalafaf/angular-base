import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  title = 'Welcome to Angular!';
  features = [
    {
      title: 'Component-Based Architecture',
      description: 'Similar to React, Angular uses components to build UIs',
      icon: '🧩'
    },
    {
      title: 'TypeScript First',
      description: 'Built with TypeScript for better developer experience',
      icon: '📝'
    },
    {
      title: 'Dependency Injection',
      description: 'Powerful DI system for managing services and dependencies',
      icon: '🔧'
    },
    {
      title: 'RxJS Observables',
      description: 'Reactive programming with observables for async operations',
      icon: '🔄'
    }
  ];
}
