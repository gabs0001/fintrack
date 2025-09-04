// criação de elementos, definir propriedades, fazer append e tudo mais relacionado com o DOM
function renderTransaction({ id, description, value, category }) {
    const transactionList = document.getElementById('transactions-list');

    const listItem = document.createElement('li');
    listItem.className = 'transaction-item';
    listItem.setAttribute('data-id', id);

    listItem.innerHTML = `
        <div class="transaction-details">
            <span class="transaction-item__description">${ description }</span>
            <span class="transaction-item__value transaction-item__value--${ category == 'expense' ? 'expense' : 'income' }">
                R$ ${ value.toFixed(2) }
            </span>
        </div>
        <button class="transaction-item__remove-btn" aria-label="Remover transação">
            X
        </button>
    `;

    transactionList.appendChild(listItem);
}
    
export function renderAllTransactions(transactions) {
    const transactionList = document.getElementById('transactions-list');

    transactionList.innerHTML = '';

    transactions.forEach(transaction => renderTransaction(transaction));
}