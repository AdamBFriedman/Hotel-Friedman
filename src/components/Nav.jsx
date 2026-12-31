import React, { Component } from 'react';
import logo from '../images/logo.png';
import { FaAlignRight } from 'react-icons/fa';
import { Link } from 'react-router';

export default class Nav extends Component {
	state = {
		isOpen: false,
	};

	handleToggle = () => {
		this.setState((state) => ({ isOpen: !state.isOpen }));
	};

	render() {
		return (
			<nav className="navbar">
				<div className="nav-center">
					<div className="nav-header">
						<Link to="/">
							<img src={logo} alt="Hotel Friedman home" className="nav-logo" />
						</Link>
						<button type="button" className="nav-btn" aria-label="Toggle navigation" aria-expanded={this.state.isOpen} aria-controls="primary-navigation" onClick={this.handleToggle}>
							<FaAlignRight className="nav-icon" />
						</button>
					</div>
					<ul id="primary-navigation" className={this.state.isOpen ? 'nav-links show-nav' : 'nav-links'}>
						<li>
							<Link to="/">Home</Link>
							<Link to="/rooms">Rooms</Link>
						</li>
					</ul>
				</div>
			</nav>
		);
	}
}
