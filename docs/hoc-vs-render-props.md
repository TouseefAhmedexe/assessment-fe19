# HOC vs Render Props

## Higher-Order Components (HOC)

A HOC is a function that takes a component and returns a new component.

```js
function withLogger(WrappedComponent) {
  class WithLogger extends Component {
    componentDidMount() {
      console.log(WrappedComponent.name + ' mounted');
    }
    render() {
      return <WrappedComponent {...this.props} />;
    }
  }
  return WithLogger;
}

const LoggedCard = withLogger(EmployeeCard);
```

- Logic is added by wrapping the component outside.
- Props are passed through using `{...this.props}`.
- The wrapped component does not know it is inside a HOC.
- Useful for cross-cutting concerns like logging, authentication, and analytics.

## Render Props

A component receives a `render` prop which is a function. That function is called inside `render()` and returns JSX.

```js
<EmployeeFilter
  employees={employees}
  render={(filtered) =>
    filtered.map((emp) => <p key={emp.id}>{emp.name}</p>)
  }
/>
```

- Logic lives inside the component with the render prop.
- The caller decides what to render with the data the component provides.
- More explicit — the parent can see exactly what will be rendered.

## Differences

| Point            | HOC                              | Render Props                        |
|------------------|----------------------------------|-------------------------------------|
| Reuse mechanism  | Wraps the component              | Passes a function as a prop         |
| Where logic sits | Inside the HOC wrapper           | Inside the component with the prop  |
| Prop visibility  | Props flow through transparently | Props are passed to the render fn   |
| Nesting          | Can cause wrapper hell           | Can cause callback nesting          |
| Debugging        | displayName needed for clarity   | Stack is easier to follow           |
