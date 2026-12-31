import React from 'react';
import './App.css';
import { Route, Routes } from 'react-router';

import Home from './routes/Home';
import Rooms from './routes/Rooms';
import SingleRoom from './routes/SingleRoom';
import Error from './routes/Error';

import Nav from './components/Nav';

function App() {
	return (
		<>
			<Nav />
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/rooms" element={<Rooms />} />
				<Route path="/rooms/:slug" element={<SingleRoom />} />
				<Route path="*" element={<Error />} />
			</Routes>
		</>
	);
}

export default App;
