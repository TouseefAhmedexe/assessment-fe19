import React, { Component } from 'react';

const AVATAR_COLORS = [
  '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444', '#06b6d4', '#6366f1'
];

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

  getInitials(name) {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  getAvatarColor(id) {
    return AVATAR_COLORS[(id - 1) % AVATAR_COLORS.length];
  }

  render() {
    const { id, name, department, salary, status, joined } = this.props;
    const { expanded } = this.state;

    return (
      <div
        className={'emp-card' + (expanded ? ' expanded' : '')}
        onClick={this.toggleExpand}
      >
        <div className="emp-card-header">
          <div
            className="emp-avatar"
            style={{ background: this.getAvatarColor(id) }}
          >
            {this.getInitials(name)}
          </div>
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

export default EmployeeCard;
