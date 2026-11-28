import React, {useState} from 'react';
import './App.css';

export function ExpenseHistory(props) {
    let propHistory = Array.from(props.history);
    return (
        <div>
            <h3>Expense History</h3>
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Category</th>
                        <th>Description</th>
                        <th>Amount</th>
                    </tr>
                </thead>
                <tbody>
                    {props.history.length === 0 ? (
                        <></>
                    ) : (
                        propHistory.reverse().map((item, index) => (
                            <tr key={index}>
                                <td>{item.date}</td>
                                <td>{item.category}</td>
                                <td>{item.description}</td>
                                <td>{item.amount}</td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
            {props.history.length === 0 && <p>You have no recent expenses</p>}
        </div>
    );
}

export function InputForm({onSubmit}) {
    // Record Variables
    var todaysDate = new Date();
    var date = todaysDate.toISOString().substring(0, 10);
    const [recordForm, setRecordForm] = useState({
        date: date,
        category: 'Miscellaneous',
        description: '',
        amount: ''
    });
    // Event Handler
    const handleInput = (event) => {
        const {name, value} = event.target;
        setRecordForm({
            ...recordForm,
            [name]: value
        })
    };
    // Input Validation
    const [errors, setErrors] = useState({});
    const [validRecordData, setValidRecordData] = useState([]);
    const validateRecordForm = () => {
        let newErrors = {}; 
        // Validate date entry
        var inputDate = new Date(recordForm.date);
        if (inputDate.setHours(0,0,0,0) > todaysDate.setHours(0,0,0,0)) {
            newErrors.date = 'You cannot set a date beyond today';
        }
        // Validate category entry
        if (!recordForm.category.trim()) {
            newErrors.category = 'Do not leave this field empty';
        }
        // Validate description entry
        if (!recordForm.description.trim()) {
            newErrors.description = 'Do not leave this field empty';
        }
        // Validate amount entry (Empty)
        if (!recordForm.amount.trim()) {
            newErrors.amount = 'Do not leave this field empty';
        }
        // Validate amount entry (less than 0)
        if (Number.parseFloat(recordForm.amount) <= 0) {
            newErrors.amount = 'You cannot input a value of 0 or below';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }
    // Handle Submit
    const handleSubmit = (event) => {
        event.preventDefault();
        if (validateRecordForm()) {
            setValidRecordData([...validRecordData, recordForm]);
            setRecordForm({
                date: date,
                category: 'Miscellaneous',
                description: '',
                amount: ''
            });
            setErrors({});
            onSubmit();
        }
    }

    return (
        <>
            <div>
                <h3>Input Expenses</h3>
                <form onSubmit={handleSubmit}>

                    {/* Date Field */}
                    <div>
                        <label htmlFor="date">Date</label>
                        <br/>
                        <input
                            type="date"
                            name="date"
                            value={recordForm.date}
                            onChange={handleInput}
                            id="date"
                            data-testid="dateInput"
                        />
                        <br/>
                        {errors.date && <span style={{ color: 'red' }}>{errors.date}</span>}
                    </div>

                    {/* Category Field */}
                    <div>
                        <label htmlFor="category">Category</label>
                        <br/>
                        <input
                            type="text"
                            name="category"
                            value={recordForm.category}
                            onChange={handleInput}
                            id="category"
                            data-testid="catInput"
                        />
                        <br/>
                        {errors.category && <span style={{ color: 'red' }}>{errors.category}</span>}
                    </div>

                    {/* Description Field */}
                    <div>
                        <label htmlFor="description">Description</label>
                        <br/>
                        <input
                            type="text"
                            name="description"
                            value={recordForm.description}
                            onChange={handleInput}
                            id="description"
                            data-testid="descInput"
                        />
                        <br/>
                        {errors.description && <span style={{ color: 'red' }}>{errors.description}</span>}
                    </div>

                    {/* Amount Field */}
                    <div>
                        <label htmlFor="amount">Amount</label>
                        <br/>
                        <input
                            type="number"
                            name="amount"
                            value={recordForm.amount}
                            onChange={handleInput}
                            id="amount"
                            data-testid="amtInput"
                        />
                        <br/>
                        {errors.amount && <span style={{ color: 'red' }}>{errors.amount}</span>}
                    </div>
                    <button type="submit" id="submit-button">Add Record</button>
                </form>
            </div>
            
            <ExpenseHistory history={validRecordData} />
        </>
    );
}

function App() {
    return (
        <>
            <InputForm />
        </>
    )
}

export default App
