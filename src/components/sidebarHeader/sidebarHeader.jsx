/*
 * This component is used to render
 * sidebar header after a user has logged in.
 */

import React, { Component } from 'react';
import PropTypes from 'prop-types';

import './sidebarHeader.less';

class SidebarHeader extends Component {
    render() {
        return (
            <div className='sidebar-header-container'>
                <div className="header">
                    <p className="primary-heading">
                        {this.props.primaryText}
                    </p>
                    <h3 className="secondary-heading">
                        {this.props.secondaryText}
                    </h3>
                </div>
            </div>
        );
    }
}

SidebarHeader.propTypes = {
    primaryText: PropTypes.string,
    secondaryText: PropTypes.string
};

SidebarHeader.defaultProps = {
    primaryText: 'Application',
    secondaryText: 'Summary'
};

export default SidebarHeader;
