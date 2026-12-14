import React, { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
      errorStack: ''
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error.message,
      errorStack: error.stack || ''
    };
  }

  componentDidCatch(error, info) {
    console.log('Error caught by ErrorBoundary:', error.message);
    console.log('Component stack:', info.componentStack);
    if (this.props.onError) {
      this.props.onError(error.message);
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: '', errorStack: '' });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-box">
          <div className="error-icon">⚠</div>
          <h3>Component crashed</h3>
          <p>An error occurred while rendering this component.</p>
          <div className="error-detail">{this.state.errorMessage}</div>
          <button className="btn btn-primary" onClick={this.handleReset}>
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
