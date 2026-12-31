import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { RoomProvider } from './context.jsx';
import { BrowserRouter as Router } from 'react-router';

createRoot(document.getElementById('root')).render(
	<RoomProvider>
		<Router>
			<App />
		</Router>
	</RoomProvider>
);
