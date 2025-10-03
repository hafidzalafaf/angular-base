# Getting Started Guide

## For React Developers

Welcome to Angular! This guide will help you understand Angular concepts by comparing them to familiar React patterns.

## Quick Comparison

### Component Definition

**React:**
```jsx
function MyComponent({ title, onSave }) {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <h1>{title}</h1>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>
    </div>
  );
}
```

**Angular:**
```typescript
@Component({
  selector: 'app-my-component',
  template: `
    <div>
      <h1>{{ title }}</h1>
      <button (click)="increment()">
        Count: {{ count }}
      </button>
    </div>
  `
})
export class MyComponent {
  @Input() title!: string;
  @Output() save = new EventEmitter();
  
  count = 0;
  
  increment() {
    this.count++;
  }
}
```

## Key Differences

1. **Classes vs Functions**: Angular uses class components with decorators
2. **Templates**: Separate HTML templates with Angular-specific syntax
3. **State**: Class properties instead of useState
4. **Props**: @Input() decorator instead of function parameters
5. **Events**: @Output() + EventEmitter instead of callback props

## Next Steps

1. Run `npm start` to see the app
2. Explore the Counter component
3. Check out the UserList for HTTP examples
4. Read the full README.md for detailed comparisons
