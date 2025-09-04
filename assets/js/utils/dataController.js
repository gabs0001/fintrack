// lidar com persistencia de dados no localStorage, classe, objetos, array e o CRUD

import Transaction from '../classes/Transaction.js'

export const dataController = {
    transactions : [],

    saveTransactions() {
        localStorage.setItem('transactions', JSON.stringify(this.transactions));
    },

    loadTransactions() {
        const transactionsString = localStorage.getItem('transactions');

        if(transactionsString) {
            const storedTransactions = JSON.parse(transactionsString);
            this.transactions = storedTransactions.map(transactionData => new Transaction(transactionData));
        }
    },

    addTransaction(transactionData) {        
        if(transactionData.category == 'expense') transactionData.value *= -1;
        
        const newTransaction = new Transaction(transactionData);
        
        this.transactions.push(newTransaction);

        this.saveTransactions();

        return newTransaction;
    },

    removeTransaction(transactionId) {
        this.transactions = this.transactions.filter(item => item.id !== transactionId);
        this.saveTransactions();
    },

    getTransactionsByCategory(transactionCategory) {
        return this.transactions.filter(item => item.category === transactionCategory);
    },

    calculateTotalByCategory(transactionCategory) {
        let filtered = this.getTransactionsByCategory(transactionCategory);

        return filtered.reduce((accumulator, currentItem) => accumulator + currentItem.value, 0);
    },

    calculateIncome() {
        return this.calculateTotalByCategory('income');
    },

    calculateExpense() {
        return this.calculateTotalByCategory('expense');
    },

    calculateBalance() {
        return this.calculateIncome() + this.calculateExpense();
    }
};