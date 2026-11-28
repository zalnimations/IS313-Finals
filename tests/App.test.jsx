import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, test, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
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
    const mockHandleSubmit = vi.fn();
    render( <InputForm onSubmit={mockHandleSubmit} /> );

    const dateInput = screen.getByTestId('dateInput');
    const catInput = screen.getByTestId('catInput');
    const descInput = screen.getByTestId('descInput');
    const amtInput = screen.getByTestId('amtInput');
    const submitButton = screen.getByRole('button', {name: 'Add Record'});

    it('tests for input value change', () => {

        fireEvent.change(dateInput, {target:{value:'2026-11-28'}});
        fireEvent.change(catInput, {target:{value:'Miscellaneous'}});
        fireEvent.change(descInput, {target:{value:'Test Expense'}});
        fireEvent.change(amtInput, {target:{value:'12'}});

        expect(dateInput.value).toBe('2026-11-28');
        expect(catInput.value).toBe('Miscellaneous');
        expect(descInput.value).toBe('Test Expense');
        expect(amtInput.value).toBe('12');
    });

    it('submits valid form', () => {

        fireEvent.change(dateInput, {target:{value:'2026-11-28'}});
        fireEvent.change(catInput, {target:{value:'Miscellaneous'}});
        fireEvent.change(descInput, {target:{value:'Test Expense'}});
        fireEvent.change(amtInput, {target:{value:'12'}});
        
        fireEvent.click(submitButton);

        expect(mockHandleSubmit).toHaveBeenCalled();
    });

    it('submits invalid form 1', async () => {

        fireEvent.change(dateInput, {target:{value:'2026-12-01'}});
        fireEvent.change(catInput, {target:{value:''}});
        fireEvent.change(descInput, {target:{value:''}});
        fireEvent.change(amtInput, {target:{value:''}});
        
        fireEvent.click(submitButton);

        expect(mockHandleSubmit).toHaveBeenCalled();
    });

    it('submits invalid form 2', async () => {

        fireEvent.change(dateInput, {target:{value:'2026-12-01'}});
        fireEvent.change(catInput, {target:{value:''}});
        fireEvent.change(descInput, {target:{value:''}});
        fireEvent.change(amtInput, {target:{value:'-1'}});
        
        fireEvent.click(submitButton);

        expect(mockHandleSubmit).toHaveBeenCalled();
    });
});