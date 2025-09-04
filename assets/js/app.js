// execução da lógica do 'data' e do 'view'
// listeners, chamada de funções

import { dataController } from "./utils/dataController.js";
import { renderAllTransactions } from "./utils/viewController.js";
import validateTransactionForm from "./utils/validator.js";

const DOM = {
    transactionForm: document.getElementById('transaction-form'),
    transactionsList: document.getElementById('transactions-list'),
    descriptionInput: document.getElementById('description'),
    valueInput: document.getElementById('amount'),
    categoryInput: document.getElementById('category'),
    balance: document.getElementById('balance'),
    incomeTotal: document.getElementById('income-total'),
    expenseTotal: document.getElementById('expense-total'),
    errorMessages: document.getElementById('error-messages')
}

function updateUI() {
    updateFinancialSummary();
    renderAllTransactions(dataController.transactions);
}

function formatCurrency(value) { return `R$ ${value.toFixed(2)}`; }

document.addEventListener('DOMContentLoaded', () => {
    dataController.loadTransactions();
    updateUI();
});

function updateFinancialSummary() {
    let newBalance = dataController.calculateBalance();
    DOM.balance.textContent = `${ formatCurrency(newBalance) }`;
    
    let newIncome = dataController.calculateIncome();
    DOM.incomeTotal.textContent = `${ formatCurrency(newIncome) }`;
    
    let newExpense = dataController.calculateExpense();
    DOM.expenseTotal.textContent = `${ formatCurrency(newExpense) }`;
}

DOM.transactionForm.addEventListener('submit', evt => {
    evt.preventDefault();
    
    const transactionData = {
        description: DOM.descriptionInput.value,
        value: DOM.valueInput.value,
        category: DOM.categoryInput.value
    };

    const erros = validateTransactionForm(transactionData);

    if(erros.length > 0) {
        DOM.errorMessages.innerHTML = '';
        DOM.errorMessages.style.display = 'block';

        erros.forEach(erro => {
            const msgErro = document.createElement('p');
            msgErro.textContent = erro;
            DOM.errorMessages.appendChild(msgErro);
        });
        
        return;
    } 
    else {
        DOM.errorMessages.style.display = 'none';
        DOM.errorMessages.innerHTML = '';
    }

    const newTransaction = dataController.addTransaction(transactionData);

    if(newTransaction) {
        updateUI();
        DOM.transactionForm.reset();
    }
});

DOM.transactionsList.addEventListener('click', evt => {
    if(evt.target.classList.contains('transaction-item__remove-btn')) {
        const transactionItem = evt.target.closest('.transaction-item');
        const transactionId = transactionItem.getAttribute('data-id');

        if(!transactionId) {
            console.error('ID da transação não encontrado.');
            return;
        }

        dataController.removeTransaction(transactionId);
        transactionItem.remove();
        updateFinancialSummary();
    }
});