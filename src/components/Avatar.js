import React, { Component } from 'react';
import PropTypes from 'prop-types';

const AVATAR_COLORS = [
  '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b',
  '#10b981', '#ef4444', '#06b6d4', '#6366f1'
];

function getInitials(name) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

function getAvatarColor(id) {
  return AVATAR_COLORS[(id - 1) % AVATAR_COLORS.length];
}

class Avatar extends Component {
  render() {
    const { id, name, size } = this.props;
    const style = {
      background: getAvatarColor(id),
      width: size,
      height: size,
      fontSize: size === 44 ? '16px' : '13px'
    };
    return (
      <div className="emp-avatar" style={style}>
        {getInitials(name)}
      </div>
    );
  }
}

Avatar.propTypes = {
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  size: PropTypes.number
};

Avatar.defaultProps = {
  size: 44
};

export { getInitials, getAvatarColor };
export default Avatar;
