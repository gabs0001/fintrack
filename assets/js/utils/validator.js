export default function validateTransactionForm({ description, value, category }) {
    const errors = [];

    if(!description || !value || !category) {
        errors.push('Preencha todos os campos para concluir a transação!');
    } 

    const parsedValue = parseFloat(value);
    
    if(isNaN(parsedValue)) {
        errors.push('Você deve inserir apenas números no campo valor!');
    } 
    
    if(parsedValue <= 0) {
        errors.push('Você deve inserir um valor maior do que zero!');
    }

    return errors;
}