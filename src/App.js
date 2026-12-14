import React, { Component } from 'react';
import './App.css';
import ErrorBoundary from './components/ErrorBoundary';
import EmployeeDashboard from './components/EmployeeDashboard';
import EmployeeCard from './components/EmployeeCard';
import EmployeeFilter from './renderProps/EmployeeFilter';
import BrokenEmployee from './components/BrokenEmployee';
import AddEmployeeForm from './components/AddEmployeeForm';
import withLogger from './hoc/withLogger';

const LoggedEmployeeCard = withLogger(EmployeeCard);

const TABS = ['Dashboard', 'Cards (HOC)', 'Filter (Render Props)', 'Error Boundary'];

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeTab: 'Dashboard',
      employees: [
        { id: 1, name: 'Ali Hassan',   department: 'Engineering', salary: 75000, status: 'Active',   joined: '2021-03-15' },
        { id: 2, name: 'Sara Khan',    department: 'Design',      salary: 65000, status: 'Active',   joined: '2020-07-01' },
        { id: 3, name: 'Umar Farooq',  department: 'Marketing',   salary: 60000, status: 'On Leave', joined: '2019-11-20' },
        { id: 4, name: 'Ayesha Malik', department: 'HR',          salary: 55000, status: 'Active',   joined: '2022-01-10' },
        { id: 5, name: 'Bilal Ahmed',  department: 'Finance',     salary: 80000, status: 'Active',   joined: '2018-05-30' },
        { id: 6, name: 'Fatima Zahra', department: 'Engineering', salary: 72000, status: 'Inactive', joined: '2023-02-14' },
        { id: 7, name: 'Hamza Tariq',  department: 'Design',      salary: 67000, status: 'Active',   joined: '2021-09-05' },
        { id: 8, name: 'Nadia Siddiq', department: 'Marketing',   salary: 58000, status: 'Active',   joined: '2020-04-22' }
      ],
      showModal: false,
      nextId: 9,
      shouldBreak: false,
      errorLog: [],
      stats: { total: 8, active: 6, onLeave: 1, inactive: 1 }
    };
    this.dashboardRef = React.createRef();
  }

  handleTabChange = (tab) => {
    this.setState({ activeTab: tab });
  };

  handleStatsChange = (employees) => {
    this.setState({
      stats: {
        total: employees.length,
        active: employees.filter((e) => e.status === 'Active').length,
        onLeave: employees.filter((e) => e.status === 'On Leave').length,
        inactive: employees.filter((e) => e.status === 'Inactive').length
      }
    });
  };

  handleAddEmployee = (newEmp) => {
    this.setState((prev) => ({
      employees: [...prev.employees, { ...newEmp, id: prev.nextId }],
      nextId: prev.nextId + 1,
      showModal: false
    }));
  };

  handleError = (message) => {
    const time = new Date().toLocaleTimeString();
    this.setState((prev) => ({
      errorLog: [{ time, message, type: 'error' }, ...prev.errorLog].slice(0, 10)
    }));
  };

  handleErrorReset = () => {
    this.setState({ shouldBreak: false });
  };

  renderStats() {
    const { stats } = this.state;
    return (
      <div className="stats-bar">
        <div className="stat-card">
          <div className="stat-label">Total Employees</div>
          <div className="stat-value">{stats.total}</div>
        </div>
        <div className="stat-card green">
          <div className="stat-label">Active</div>
          <div className="stat-value">{stats.active}</div>
        </div>
        <div className="stat-card orange">
          <div className="stat-label">On Leave</div>
          <div className="stat-value">{stats.onLeave}</div>
        </div>
        <div className="stat-card red">
          <div className="stat-label">Inactive</div>
          <div className="stat-value">{stats.inactive}</div>
        </div>
      </div>
    );
  }

  renderDashboard() {
    return (
      <div className="section">
        <div className="section-title">Employee Table</div>
        {this.renderStats()}
        <ErrorBoundary onError={this.handleError}>
          <EmployeeDashboard
            ref={this.dashboardRef}
            onStatsChange={this.handleStatsChange}
            onAddClick={() => this.setState({ showModal: true })}
          />
        </ErrorBoundary>
      </div>
    );
  }

  renderCards() {
    const { employees } = this.state;
    return (
      <div className="section">
        <div className="section-title">Employee Cards — HOC with Logger</div>
        <p style={{ fontSize: '13px', color: '#718096', marginBottom: '20px' }}>
          Each card is wrapped with <strong>withLogger</strong>. Open the browser console to see mount and update logs. Click any card to expand its details.
        </p>
        <div className="cards-grid">
          {employees.map((emp) => (
            <LoggedEmployeeCard
              key={emp.id}
              id={emp.id}
              name={emp.name}
              department={emp.department}
              salary={emp.salary}
              status={emp.status}
              joined={emp.joined}
            />
          ))}
        </div>
      </div>
    );
  }

  renderFilter() {
    const { employees } = this.state;
    return (
      <div className="section">
        <div className="section-title">Filter by Department — Render Props</div>
        <p style={{ fontSize: '13px', color: '#718096', marginBottom: '20px' }}>
          <strong>EmployeeFilter</strong> manages filter state and passes filtered data through a <strong>render prop</strong>. The parent decides how to display the results.
        </p>
        <EmployeeFilter
          employees={employees}
          render={(filtered) => (
            <div>
              <p style={{ fontSize: '13px', color: '#a0aec0', marginBottom: '12px' }}>
                {filtered.length} employee{filtered.length !== 1 ? 's' : ''} found
              </p>
              <div className="filter-results">
                {filtered.map((emp) => (
                  <div key={emp.id} className="filter-row">
                    <div
                      className="filter-row-avatar"
                      style={{ background: ['#3b82f6','#8b5cf6','#ec4899','#f59e0b','#10b981','#ef4444','#06b6d4','#6366f1'][(emp.id - 1) % 8] }}
                    >
                      {emp.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)}
                    </div>
                    <div>
                      <div className="filter-row-name">{emp.name}</div>
                      <div className="filter-row-dept">{emp.department} · Rs. {emp.salary.toLocaleString()}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        />
      </div>
    );
  }

  renderErrorDemo() {
    const { shouldBreak, errorLog } = this.state;
    return (
      <div className="section">
        <div className="section-title">Error Boundary Demo</div>
        <div className="error-demo-wrap">
          <p>
            Click <strong>Break Component</strong> to throw a render error inside{' '}
            <strong>BrokenEmployee</strong>. The <strong>ErrorBoundary</strong> catches
            it using <code>getDerivedStateFromError</code> and shows the fallback UI
            below instead of crashing the whole app. Click <strong>Try Again</strong>
            inside the fallback to recover.
          </p>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              className={'btn ' + (shouldBreak ? 'btn-outline' : 'btn-danger')}
              onClick={() => this.setState({ shouldBreak: !shouldBreak })}
            >
              {shouldBreak ? 'Fix Component' : 'Break Component'}
            </button>
          </div>

          <div style={{ marginTop: '20px' }}>
            <ErrorBoundary
              onError={this.handleError}
              onReset={this.handleErrorReset}
            >
              <BrokenEmployee shouldBreak={shouldBreak} />
            </ErrorBoundary>
          </div>
        </div>

        {errorLog.length > 0 && (
          <div style={{ marginTop: '24px', maxWidth: '520px' }}>
            <div className="log-panel">
              <div className="log-panel-title">Error Log</div>
              {errorLog.map((entry, i) => (
                <div key={i} className={'log-entry ' + entry.type}>
                  [{entry.time}] {entry.message}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  render() {
    const { activeTab, showModal } = this.state;

    return (
      <div>
        <div className="app-header">
          <h1>Employee Dashboard</h1>
          <span className="header-meta">FE19 · Class Components · React 18</span>
        </div>

        <div className="tabs">
          {TABS.map((tab) => (
            <button
              key={tab}
              className={'tab-btn' + (activeTab === tab ? ' active' : '')}
              onClick={() => this.handleTabChange(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Dashboard'              && this.renderDashboard()}
        {activeTab === 'Cards (HOC)'            && this.renderCards()}
        {activeTab === 'Filter (Render Props)'  && this.renderFilter()}
        {activeTab === 'Error Boundary'         && this.renderErrorDemo()}

        {showModal && (
          <AddEmployeeForm
            onAdd={this.handleAddEmployee}
            onClose={() => this.setState({ showModal: false })}
          />
        )}
      </div>
    );
  }
}

export default App;
