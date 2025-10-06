import {describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

describe('App', () => {

test('renders an input box with placeholder', () => {
    render(<App />);
    const input = screen.getByPlaceholderText(/add new task/i);
    expect(input).toBeInTheDocument();
});

test('adds a new task item when text is entered and Enter is pressed', async () => {
    render(<App />);
    const input = screen.getByPlaceholderText(/add new task/i);

    await userEvent.type(input, 'My new task{Enter}');

    const taskItem = await screen.findByText('My new task');
    expect(taskItem).toBeInTheDocument();
});
})
