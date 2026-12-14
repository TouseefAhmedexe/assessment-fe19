# Class Component Refs

## What is a Ref

A ref gives direct access to a DOM element or class component instance. It is used when you need to do something that cannot be done through state and props, such as focusing an input or reading the scroll position.

## createRef

`React.createRef()` creates a ref object. You attach it to an element using the `ref` attribute. After the component mounts, `ref.current` points to the DOM node.

```js
class EmployeeDashboard extends Component {
  constructor(props) {
    super(props);
    this.searchInputRef = React.createRef();
  }

  componentDidMount() {
    this.searchInputRef.current.focus();
  }

  render() {
    return <input ref={this.searchInputRef} type="text" />;
  }
}
```

## Callback Refs

Instead of `createRef`, you pass a function to the `ref` attribute. React calls that function with the DOM node when the component mounts, and with `null` when it unmounts.

```js
class Example extends Component {
  setInputRef = (node) => {
    this.inputNode = node;
  };

  render() {
    return <input ref={this.setInputRef} type="text" />;
  }
}
```

## Forwarding Refs

By default, refs do not pass through function components or class component wrappers. `React.forwardRef` lets a parent attach a ref to a DOM node inside a child component.

```js
const FancyInput = React.forwardRef((props, ref) => (
  <input ref={ref} {...props} />
));
```

## Error Boundaries vs try/catch

| Point           | Error Boundary                            | try/catch                          |
|-----------------|-------------------------------------------|------------------------------------|
| Works in        | Component render and lifecycle methods    | Imperative JavaScript code         |
| Cannot catch    | Event handlers, async code, its own errors| Render-phase errors                |
| Recovery        | Shows fallback UI, app keeps running      | You handle it manually             |
| Setup           | Class component with getDerivedStateFromError | Wrap any JS block               |

Error boundaries use `static getDerivedStateFromError` to update state and show fallback UI, and `componentDidCatch` to log the error. A regular `try/catch` inside `render()` will not work because React controls the rendering process and errors bubble up through the component tree, not through a synchronous call stack that try/catch can intercept.
