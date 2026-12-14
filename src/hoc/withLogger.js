import React, { Component } from 'react';

function withLogger(WrappedComponent) {
  class WithLogger extends Component {
    componentDidMount() {
      if (process.env.NODE_ENV !== 'production') {
        console.log(WrappedComponent.name + ' mounted with props:', this.props);
      }
    }

    componentDidUpdate(prevProps) {
      if (process.env.NODE_ENV !== 'production') {
        console.log(WrappedComponent.name + ' updated. Previous props:', prevProps, 'Current props:', this.props);
      }
    }

    componentWillUnmount() {
      if (process.env.NODE_ENV !== 'production') {
        console.log(WrappedComponent.name + ' will unmount');
      }
    }

    render() {
      return <WrappedComponent {...this.props} />;
    }
  }

  WithLogger.displayName = 'WithLogger(' + WrappedComponent.name + ')';

  return WithLogger;
}

export default withLogger;
