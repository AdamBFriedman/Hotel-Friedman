import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import App from './App.jsx';
import { RoomProvider } from './context.jsx';

function renderPage(path) {
	return render(
		<MemoryRouter initialEntries={[path]}>
			<RoomProvider>
				<App />
			</RoomProvider>
		</MemoryRouter>
	);
}

describe('hotel pages', () => {
	it('filters rooms by type and restores all rooms', async () => {
		const user = userEvent.setup();
		renderPage('/rooms');

		expect(await screen.findByText('double economy')).toBeInTheDocument();
		const type = screen.getByRole('combobox', { name: 'Room Type' });
		await user.selectOptions(type, 'single');
		expect(screen.getByText('single economy')).toBeInTheDocument();
		expect(screen.queryByText('double economy')).not.toBeInTheDocument();
		await user.selectOptions(type, 'all');
		expect(screen.getByText('double economy')).toBeInTheDocument();
		expect(screen.getByLabelText('Minimum room size')).toBeInTheDocument();
		expect(screen.getByLabelText('Maximum room size')).toBeInTheDocument();
	});

	it('renders a room from a direct link and handles unknown rooms', async () => {
		const { unmount } = renderPage('/rooms/single-economy');
		expect(await screen.findByRole('heading', { name: 'single economy room' })).toBeInTheDocument();
		expect(screen.getByText('Price: $100')).toBeInTheDocument();
		unmount();

		renderPage('/rooms/not-a-room');
		expect(await screen.findByText('No such room could be found.')).toBeInTheDocument();
	});

	it('exposes and toggles the navigation menu', async () => {
		const user = userEvent.setup();
		renderPage('/');
		const toggle = screen.getByRole('button', { name: 'Toggle navigation' });
		expect(toggle).toHaveAttribute('aria-expanded', 'false');
		await user.click(toggle);
		expect(toggle).toHaveAttribute('aria-expanded', 'true');
	});
});
