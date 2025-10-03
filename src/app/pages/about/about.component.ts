import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  comparisons = [
    {
      concept: 'Components',
      react: 'Function components with hooks',
      angular: 'Class-based components with decorators',
      example: 'State management, lifecycle methods'
    },
    {
      concept: 'State Management',
      react: 'useState hook',
      angular: 'Class properties',
      example: 'Local component state'
    },
    {
      concept: 'Side Effects',
      react: 'useEffect hook',
      angular: 'Lifecycle hooks (ngOnInit, ngOnDestroy)',
      example: 'API calls, subscriptions'
    },
    {
      concept: 'Routing',
      react: 'React Router',
      angular: 'Angular Router (built-in)',
      example: 'Navigation between views'
    },
    {
      concept: 'HTTP Requests',
      react: 'fetch or axios',
      angular: 'HttpClient service',
      example: 'API calls with observables'
    },
    {
      concept: 'Dependency Injection',
      react: 'Context API or props',
      angular: 'Built-in DI system',
      example: 'Services, providers'
    }
  ];
}
