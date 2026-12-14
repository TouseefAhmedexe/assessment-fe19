import React, { Component } from 'react';

class BrokenEmployee extends Component {
  render() {
    if (this.props.shouldBreak) {
      throw new Error('BrokenEmployee: rendering failed intentionally');
    }
    return <p>Employee rendered successfully.</p>;
  }
}

export default BrokenEmployee;
