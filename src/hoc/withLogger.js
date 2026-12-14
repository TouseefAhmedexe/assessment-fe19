import React, { Component } from 'react';

function withLogger(WrappedComponent) {
  class WithLogger extends Component {
    componentDidMount() {
      console.log(WrappedComponent.name + ' mounted with props:', this.props);
    }

    componentDidUpdate(prevProps) {
      console.log(WrappedComponent.name + ' updated. Previous props:', prevProps, 'Current props:', this.props);
    }

    componentWillUnmount() {
      console.log(WrappedComponent.name + ' will unmount');
    }

    render() {
      return <WrappedComponent {...this.props} />;
    }
  }

  WithLogger.displayName = 'WithLogger(' + WrappedComponent.name + ')';

  return WithLogger;
}

export default withLogger;
