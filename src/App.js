import React, { Component } from 'react';
import ErrorBoundary from './components/ErrorBoundary';
import EmployeeDashboard from './components/EmployeeDashboard';
import EmployeeCard from './components/EmployeeCard';
import EmployeeFilter from './renderProps/EmployeeFilter';
import BrokenEmployee from './components/BrokenEmployee';
import withLogger from './hoc/withLogger';

const LoggedEmployeeCard = withLogger(EmployeeCard);

const employees = [
  { id: 1, name: 'Ali Hassan', department: 'Engineering', salary: 75000 },
  { id: 2, name: 'Sara Khan', department: 'Design', salary: 65000 },
  { id: 3, name: 'Umar Farooq', department: 'Marketing', salary: 60000 }
];

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      triggerError: false
    };
  }

  render() {
    return (
      <div>
        <h1>Employee Dashboard</h1>

        <ErrorBoundary>
          <EmployeeDashboard />
        </ErrorBoundary>

        <hr />

        <h2>Employee Cards (HOC with Logger)</h2>
        {employees.map((emp) => (
          <LoggedEmployeeCard
            key={emp.id}
            name={emp.name}
            department={emp.department}
            salary={emp.salary}
          />
        ))}

        <hr />

        <h2>Filter by Department (Render Props)</h2>
        <EmployeeFilter
          employees={employees}
          render={(filtered) =>
            filtered.map((emp) => (
              <p key={emp.id}>{emp.name} - {emp.department}</p>
            ))
          }
        />

        <hr />

        <h2>Error Boundary Demo</h2>
        <button onClick={() => this.setState({ triggerError: !this.state.triggerError })}>
          {this.state.triggerError ? 'Fix Component' : 'Break Component'}
        </button>
        <ErrorBoundary>
          <BrokenEmployee shouldBreak={this.state.triggerError} />
        </ErrorBoundary>
      </div>
    );
  }
}

export default App;
