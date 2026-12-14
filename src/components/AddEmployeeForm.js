import React, { Component } from 'react';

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
    this.setState({ [name]: value, errors: { ...this.state.errors, [name]: '' } });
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
    this.props.onClose();
  };

  render() {
    const { name, department, salary, status, joined, errors } = this.state;

    return (
      <div className="modal-backdrop">
        <div className="modal">
          <div className="modal-title">Add New Employee</div>
          <form onSubmit={this.handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input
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
              <label>Department</label>
              <select name="department" value={department} onChange={this.handleChange}>
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Salary (Rs.)</label>
              <input
                name="salary"
                type="number"
                placeholder="e.g. 70000"
                value={salary}
                onChange={this.handleChange}
              />
              {errors.salary && <div className="form-error">{errors.salary}</div>}
            </div>

            <div className="form-group">
              <label>Status</label>
              <select name="status" value={status} onChange={this.handleChange}>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Joining Date</label>
              <input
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

export default AddEmployeeForm;
