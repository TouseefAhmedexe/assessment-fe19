import React, { Component } from 'react';

const ALL_DEPARTMENTS = ['All', 'Engineering', 'Design', 'Marketing', 'HR', 'Finance'];

class EmployeeFilter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeDept: 'All'
    };
  }

  handleChip = (dept) => {
    this.setState({ activeDept: dept });
  };

  render() {
    const { employees, render } = this.props;
    const { activeDept } = this.state;

    const filtered =
      activeDept === 'All'
        ? employees
        : employees.filter((emp) => emp.department === activeDept);

    return (
      <div>
        <div className="chips">
          {ALL_DEPARTMENTS.map((dept) => (
            <button
              key={dept}
              className={'chip' + (activeDept === dept ? ' active' : '')}
              onClick={() => this.handleChip(dept)}
            >
              {dept}
              {dept !== 'All' && (
                <span style={{ marginLeft: '5px', opacity: 0.7 }}>
                  ({employees.filter((e) => e.department === dept).length})
                </span>
              )}
            </button>
          ))}
        </div>
        {render(filtered)}
      </div>
    );
  }
}

export default EmployeeFilter;
