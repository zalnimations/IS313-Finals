import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import App, { ExpenseHistory } from '../src/App.jsx';

test('renders the input and history title', () => {
    const html = renderToStaticMarkup(<App />);
    expect(html).toContain('Input Expenses');
    expect(html).toContain('Expense History');
});

test('displays record properly', () => {
    const html = renderToStaticMarkup(<ExpenseHistory history={[{
        date:"2026-11-27",
        category:"Miscellaneous",
        description: "Test Expense",
        amount: "21"
    }]} />);
    expect(html).toContain('Test Expense');
    expect(html).toContain('21');
});