import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Avatar from './Avatar';

const STATUS_COLORS = {
  Active: 'status-active',
  Inactive: 'status-inactive',
  'On Leave': 'status-on-leave'
};

class EmployeeCard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      expanded: false
    };
  }

  toggleExpand = () => {
    this.setState((prev) => ({ expanded: !prev.expanded }));
  };

  render() {
    const { id, name, department, salary, status, joined } = this.props;
    const { expanded } = this.state;

    return (
      <div
        className={'emp-card' + (expanded ? ' expanded' : '')}
        onClick={this.toggleExpand}
      >
        <div className="emp-card-header">
          <Avatar id={id} name={name} size={44} />
          <div>
            <div className="emp-card-name">{name}</div>
            <div className="emp-card-dept">{department}</div>
          </div>
          <span
            className={'status-badge ' + (STATUS_COLORS[status] || '')}
            style={{ marginLeft: 'auto' }}
          >
            {status}
          </span>
        </div>

        {expanded && (
          <div className="emp-card-details">
            <span>
              <span>Salary</span>
              <strong>Rs. {salary.toLocaleString()}</strong>
            </span>
            <span>
              <span>Joined</span>
              <strong>{joined}</strong>
            </span>
            <span>
              <span>Employee ID</span>
              <strong>#{id}</strong>
            </span>
          </div>
        )}
      </div>
    );
  }
}

EmployeeCard.propTypes = {
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  department: PropTypes.string.isRequired,
  salary: PropTypes.number.isRequired,
  status: PropTypes.string.isRequired,
  joined: PropTypes.string.isRequired
};

export default EmployeeCard;
