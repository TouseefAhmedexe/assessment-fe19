import React, { Component } from 'react';

class EmployeeCard extends Component {
  render() {
    const { name, department, salary } = this.props;
    return (
      <div>
        <h3>{name}</h3>
        <p>{department}</p>
        <p>{salary}</p>
      </div>
    );
  }
}

export default EmployeeCard;
