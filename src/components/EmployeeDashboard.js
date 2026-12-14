import React, { Component } from 'react';

const DEPT_COLORS = {
  Engineering: 'badge-engineering',
  Design: 'badge-design',
  Marketing: 'badge-marketing',
  HR: 'badge-hr',
  Finance: 'badge-finance'
};

const STATUS_COLORS = {
  Active: 'status-active',
  Inactive: 'status-inactive',
  'On Leave': 'status-on-leave'
};

class EmployeeDashboard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      employees: [
        { id: 1, name: 'Ali Hassan',    department: 'Engineering', salary: 75000, status: 'Active',   joined: '2021-03-15' },
        { id: 2, name: 'Sara Khan',     department: 'Design',      salary: 65000, status: 'Active',   joined: '2020-07-01' },
        { id: 3, name: 'Umar Farooq',   department: 'Marketing',   salary: 60000, status: 'On Leave', joined: '2019-11-20' },
        { id: 4, name: 'Ayesha Malik',  department: 'HR',          salary: 55000, status: 'Active',   joined: '2022-01-10' },
        { id: 5, name: 'Bilal Ahmed',   department: 'Finance',     salary: 80000, status: 'Active',   joined: '2018-05-30' },
        { id: 6, name: 'Fatima Zahra',  department: 'Engineering', salary: 72000, status: 'Inactive', joined: '2023-02-14' },
        { id: 7, name: 'Hamza Tariq',   department: 'Design',      salary: 67000, status: 'Active',   joined: '2021-09-05' },
        { id: 8, name: 'Nadia Siddiq',  department: 'Marketing',   salary: 58000, status: 'Active',   joined: '2020-04-22' }
      ],
      searchValue: '',
      sortKey: 'id',
      sortAsc: true,
      selectedId: null,
      nextId: 9
    };
    this.searchInputRef = React.createRef();
  }

  componentDidMount() {
    this.searchInputRef.current.focus();
    if (this.props.onStatsChange) {
      this.props.onStatsChange(this.state.employees);
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.employees !== this.state.employees && this.props.onStatsChange) {
      this.props.onStatsChange(this.state.employees);
    }
  }

  handleSearch = (e) => {
    this.setState({ searchValue: e.target.value, selectedId: null });
  };

  handleSort = (key) => {
    this.setState((prev) => ({
      sortKey: key,
      sortAsc: prev.sortKey === key ? !prev.sortAsc : true
    }));
  };

  handleRowClick = (id) => {
    this.setState((prev) => ({ selectedId: prev.selectedId === id ? null : id }));
  };

  handleDelete = (id, e) => {
    e.stopPropagation();
    this.setState((prev) => ({
      employees: prev.employees.filter((emp) => emp.id !== id),
      selectedId: prev.selectedId === id ? null : prev.selectedId
    }));
  };

  handleAdd = (newEmp) => {
    this.setState((prev) => ({
      employees: [...prev.employees, { ...newEmp, id: prev.nextId }],
      nextId: prev.nextId + 1
    }));
  };

  getFiltered() {
    const { employees, searchValue, sortKey, sortAsc } = this.state;
    const term = searchValue.toLowerCase();
    const filtered = employees.filter(
      (emp) =>
        emp.name.toLowerCase().includes(term) ||
        emp.department.toLowerCase().includes(term) ||
        emp.status.toLowerCase().includes(term)
    );
    filtered.sort((a, b) => {
      let aVal = a[sortKey];
      let bVal = b[sortKey];
      if (typeof aVal === 'string') aVal = aVal.toLowerCase();
      if (typeof bVal === 'string') bVal = bVal.toLowerCase();
      if (aVal < bVal) return sortAsc ? -1 : 1;
      if (aVal > bVal) return sortAsc ? 1 : -1;
      return 0;
    });
    return filtered;
  }

  renderSortArrow(key) {
    const { sortKey, sortAsc } = this.state;
    if (sortKey !== key) return <span className="sort-arrow">↕</span>;
    return <span className="sort-arrow">{sortAsc ? '↑' : '↓'}</span>;
  }

  render() {
    const { searchValue, selectedId } = this.state;
    const filtered = this.getFiltered();

    return (
      <div>
        <div className="toolbar">
          <div className="search-wrap">
            <span className="search-icon">⌕</span>
            <input
              ref={this.searchInputRef}
              type="text"
              placeholder="Search by name, department or status..."
              value={searchValue}
              onChange={this.handleSearch}
            />
          </div>
          <button className="btn btn-outline" onClick={() => this.searchInputRef.current.focus()}>
            Focus Search
          </button>
          {this.props.onAddClick && (
            <button className="btn btn-primary" onClick={this.props.onAddClick}>
              + Add Employee
            </button>
          )}
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th className={this.state.sortKey === 'id' ? 'sorted' : ''} onClick={() => this.handleSort('id')}>
                  # {this.renderSortArrow('id')}
                </th>
                <th className={this.state.sortKey === 'name' ? 'sorted' : ''} onClick={() => this.handleSort('name')}>
                  Name {this.renderSortArrow('name')}
                </th>
                <th className={this.state.sortKey === 'department' ? 'sorted' : ''} onClick={() => this.handleSort('department')}>
                  Department {this.renderSortArrow('department')}
                </th>
                <th className={this.state.sortKey === 'salary' ? 'sorted' : ''} onClick={() => this.handleSort('salary')}>
                  Salary {this.renderSortArrow('salary')}
                </th>
                <th className={this.state.sortKey === 'status' ? 'sorted' : ''} onClick={() => this.handleSort('status')}>
                  Status {this.renderSortArrow('status')}
                </th>
                <th className={this.state.sortKey === 'joined' ? 'sorted' : ''} onClick={() => this.handleSort('joined')}>
                  Joined {this.renderSortArrow('joined')}
                </th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="7" className="no-results">No employees found.</td>
                </tr>
              ) : (
                filtered.map((emp) => (
                  <tr
                    key={emp.id}
                    className={selectedId === emp.id ? 'selected' : ''}
                    onClick={() => this.handleRowClick(emp.id)}
                  >
                    <td>{emp.id}</td>
                    <td><strong>{emp.name}</strong></td>
                    <td>
                      <span className={'badge ' + (DEPT_COLORS[emp.department] || 'badge-default')}>
                        {emp.department}
                      </span>
                    </td>
                    <td>Rs. {emp.salary.toLocaleString()}</td>
                    <td>
                      <span className={'status-badge ' + (STATUS_COLORS[emp.status] || '')}>
                        {emp.status}
                      </span>
                    </td>
                    <td>{emp.joined}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={(e) => this.handleDelete(emp.id, e)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {selectedId && (() => {
          const emp = this.state.employees.find((e) => e.id === selectedId);
          if (!emp) return null;
          return (
            <div style={{ marginTop: '12px', background: '#eff6ff', borderRadius: '10px', padding: '14px 18px', fontSize: '13px', color: '#1e40af' }}>
              Selected: <strong>{emp.name}</strong> — {emp.department} — Rs. {emp.salary.toLocaleString()} — Joined {emp.joined}
            </div>
          );
        })()}
      </div>
    );
  }
}

export default EmployeeDashboard;
