import React, { Component } from 'react';

class EmployeeFilter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      filterText: ''
    };
  }

  handleChange = (e) => {
    this.setState({ filterText: e.target.value });
  };

  render() {
    const { employees, render } = this.props;
    const { filterText } = this.state;

    const filtered = employees.filter((emp) =>
      emp.department.toLowerCase().includes(filterText.toLowerCase())
    );

    return (
      <div>
        <input
          type="text"
          placeholder="Filter by department"
          value={filterText}
          onChange={this.handleChange}
        />
        {render(filtered)}
      </div>
    );
  }
}

export default EmployeeFilter;
