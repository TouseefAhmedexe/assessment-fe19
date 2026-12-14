import React, { Component } from 'react';
import PropTypes from 'prop-types';

const DEPARTMENTS = ['Engineering', 'Design', 'Marketing', 'HR', 'Finance'];
const STATUSES = ['Active', 'Inactive', 'On Leave'];

class AddEmployeeForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      department: 'Engineering',
      salary: '',
      status: 'Active',
      joined: '',
      errors: {}
    };
    this.nameInputRef = React.createRef();
  }

  componentDidMount() {
    this.nameInputRef.current.focus();
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState((prev) => ({
      [name]: value,
      errors: { ...prev.errors, [name]: '' }
    }));
  };

  validate() {
    const { name, salary, joined } = this.state;
    const errors = {};
    if (!name.trim()) errors.name = 'Name is required.';
    if (!salary || isNaN(salary) || Number(salary) <= 0) errors.salary = 'Enter a valid salary.';
    if (!joined) errors.joined = 'Joining date is required.';
    return errors;
  }

  handleSubmit = (e) => {
    e.preventDefault();
    const errors = this.validate();
    if (Object.keys(errors).length > 0) {
      this.setState({ errors });
      return;
    }
    this.props.onAdd({
      name: this.state.name.trim(),
      department: this.state.department,
      salary: Number(this.state.salary),
      status: this.state.status,
      joined: this.state.joined
    });
  };

  render() {
    const { name, department, salary, status, joined, errors } = this.state;

    return (
      <div className="modal-backdrop">
        <div className="modal">
          <div className="modal-title">Add New Employee</div>
          <form onSubmit={this.handleSubmit}>
            <div className="form-group">
              <label htmlFor="emp-name">Full Name</label>
              <input
                id="emp-name"
                ref={this.nameInputRef}
                name="name"
                type="text"
                placeholder="e.g. Ahmed Raza"
                value={name}
                onChange={this.handleChange}
              />
              {errors.name && <div className="form-error">{errors.name}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="emp-department">Department</label>
              <select
                id="emp-department"
                name="department"
                value={department}
                onChange={this.handleChange}
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="emp-salary">Salary (Rs.)</label>
              <input
                id="emp-salary"
                name="salary"
                type="number"
                placeholder="e.g. 70000"
                value={salary}
                onChange={this.handleChange}
              />
              {errors.salary && <div className="form-error">{errors.salary}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="emp-status">Status</label>
              <select
                id="emp-status"
                name="status"
                value={status}
                onChange={this.handleChange}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="emp-joined">Joining Date</label>
              <input
                id="emp-joined"
                name="joined"
                type="date"
                value={joined}
                onChange={this.handleChange}
              />
              {errors.joined && <div className="form-error">{errors.joined}</div>}
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-outline"
                onClick={this.props.onClose}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Add Employee
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }
}

AddEmployeeForm.propTypes = {
  onAdd: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired
};

export default AddEmployeeForm;
