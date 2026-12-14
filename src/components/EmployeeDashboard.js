import React, { Component } from 'react';

class EmployeeDashboard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      employees: [
        { id: 1, name: 'Ali Hassan', department: 'Engineering', salary: 75000 },
        { id: 2, name: 'Sara Khan', department: 'Design', salary: 65000 },
        { id: 3, name: 'Umar Farooq', department: 'Marketing', salary: 60000 }
      ],
      searchValue: ''
    };
    this.searchInputRef = React.createRef();
  }

  componentDidMount() {
    this.searchInputRef.current.focus();
  }

  handleSearch = (e) => {
    this.setState({ searchValue: e.target.value });
  };

  handleFocusButton = () => {
    this.searchInputRef.current.focus();
  };

  render() {
    const { employees, searchValue } = this.state;
    const filtered = employees.filter((emp) =>
      emp.name.toLowerCase().includes(searchValue.toLowerCase())
    );

    return (
      <div>
        <h2>Employee Dashboard</h2>
        <input
          ref={this.searchInputRef}
          type="text"
          placeholder="Search employee"
          value={searchValue}
          onChange={this.handleSearch}
        />
        <button onClick={this.handleFocusButton}>Focus Search</button>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Salary</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.department}</td>
                <td>{emp.salary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}

export default EmployeeDashboard;
