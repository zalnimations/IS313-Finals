import React, { useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import App, { ExpenseHistory } from '../src/App.jsx';

describe('renders the input and history title', () => {
    const html = renderToStaticMarkup(<App />);
    expect(html).toContain('Input Expenses');
    expect(html).toContain('Expense History');
});

describe('displays record properly', () => {
    const html = renderToStaticMarkup(<ExpenseHistory history={[{
        date:"2026-11-27",
        category:"Miscellaneous",
        description: "Test Expense",
        amount: "21"
    }]} />);
    expect(html).toContain('Test Expense');
    expect(html).toContain('21');
});

describe('form tests', () => {
    let dateInput, catInput, descInput, amtInput;
    let submitButton;

    beforeEach(() => {
        render(<App />);
        
        dateInput = screen.getByTestId('dateInput');
        catInput = screen.getByTestId('catInput');
        descInput = screen.getByTestId('descInput');
        amtInput = screen.getByTestId('amtInput');
        submitButton = screen.getByTestId('submit-button');
    });

    afterEach(() => {
        cleanup();
    });

    it('tests input changes and submission', () => {
        fireEvent.change(dateInput, { target: { value: '2026-11-27' }});
        fireEvent.change(catInput, { target: { value: 'Miscellaneous' }});
        fireEvent.change(descInput, { target: { value: 'Test Expense' }});
        fireEvent.change(amtInput, { target: { value: '12' }});

        fireEvent.click(submitButton);

        expect(screen.getByText('Test Expense')).toBeInTheDocument();
    });

    it('should return errors if submitted with missing variables', () => {
        fireEvent.click(submitButton);
        expect(screen.queryByText('Test Expense')).not.toBeInTheDocument();
    });
});