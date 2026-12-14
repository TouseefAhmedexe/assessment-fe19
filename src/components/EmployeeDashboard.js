import React, { Component } from 'react';
import PropTypes from 'prop-types';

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
      searchValue: '',
      sortKey: 'id',
      sortAsc: true,
      selectedId: null
    };
    this.searchInputRef = React.createRef();
  }

  componentDidMount() {
    this.searchInputRef.current.focus();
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
      selectedId: prev.selectedId === id ? null : prev.selectedId
    }));
    this.props.onDelete(id);
  };

  getFiltered() {
    const { employees } = this.props;
    const { searchValue, sortKey, sortAsc } = this.state;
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
    const { employees, onAddClick } = this.props;
    const { searchValue, selectedId, sortKey } = this.state;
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
              aria-label="Search employees"
            />
          </div>
          <button
            className="btn btn-outline"
            onClick={() => this.searchInputRef.current.focus()}
          >
            Focus Search
          </button>
          {onAddClick && (
            <button className="btn btn-primary" onClick={onAddClick}>
              + Add Employee
            </button>
          )}
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th className={sortKey === 'id' ? 'sorted' : ''} onClick={() => this.handleSort('id')}>
                  # {this.renderSortArrow('id')}
                </th>
                <th className={sortKey === 'name' ? 'sorted' : ''} onClick={() => this.handleSort('name')}>
                  Name {this.renderSortArrow('name')}
                </th>
                <th className={sortKey === 'department' ? 'sorted' : ''} onClick={() => this.handleSort('department')}>
                  Department {this.renderSortArrow('department')}
                </th>
                <th className={sortKey === 'salary' ? 'sorted' : ''} onClick={() => this.handleSort('salary')}>
                  Salary {this.renderSortArrow('salary')}
                </th>
                <th className={sortKey === 'status' ? 'sorted' : ''} onClick={() => this.handleSort('status')}>
                  Status {this.renderSortArrow('status')}
                </th>
                <th className={sortKey === 'joined' ? 'sorted' : ''} onClick={() => this.handleSort('joined')}>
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
          const emp = employees.find((e) => e.id === selectedId);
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

EmployeeDashboard.propTypes = {
  employees: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      department: PropTypes.string.isRequired,
      salary: PropTypes.number.isRequired,
      status: PropTypes.string.isRequired,
      joined: PropTypes.string.isRequired
    })
  ).isRequired,
  onDelete: PropTypes.func.isRequired,
  onAddClick: PropTypes.func
};

export default EmployeeDashboard;
