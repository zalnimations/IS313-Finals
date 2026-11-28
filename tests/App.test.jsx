import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, test, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App, { ExpenseHistory, InputForm } from '../src/App.jsx';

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

describe('form tests', () => {
    render( <InputForm /> );

    const dateInput = screen.getByTestId('dateInput');
    const catInput = screen.getByTestId('catInput');
    const descInput = screen.getByTestId('descInput');
    const amtInput = screen.getByTestId('amtInput');
    const submitButton = screen.getByRole('button', {name: 'Add Record'});

    it('tests for input value change', async () => {

        userEvent.type(dateInput, '2026-11-28');
        userEvent.type(catInput, 'Miscellaneous');
        fireEvent.change(descInput, {target:{value:'Test Expense'}});
        fireEvent.change(amtInput, {target:{value:'12'}});

        expect(dateInput.value).toBe('2026-11-28');
        expect(catInput.value).toBe('Miscellaneous');
        expect(descInput.value).toBe('Test Expense');
        expect(amtInput.value).toBe('12');
    });

    it('submits valid form', async () => {

        userEvent.type(dateInput, '2026-11-28');
        userEvent.type(catInput, 'Miscellaneous');
        fireEvent.change(descInput, {target:{value:'Test Expense'}});
        fireEvent.change(amtInput, {target:{value:'12'}});
        
        fireEvent.click(submitButton);
    });

    it('submits invalid form 1', async () => {

        userEvent.type(dateInput, '2027-12-1');
        userEvent.type(catInput, ' ');
        fireEvent.change(descInput, {target:{value:' '}});
        fireEvent.change(amtInput, {target:{value:''}});
        
        fireEvent.click(submitButton);
    });

    it('submits invalid form 2', async () => {

        userEvent.type(dateInput, '2027-12-1');
        userEvent.type(catInput, ' ');
        fireEvent.change(descInput, {target:{value:' '}});
        fireEvent.change(amtInput, {target:{value:'-1'}});
        
        fireEvent.click(submitButton);
    });
});