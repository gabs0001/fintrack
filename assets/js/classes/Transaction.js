export default class Transaction {
    constructor({ description, value, category }) {
        this.id = Date.now().toString();
        this.description = description;
        this.value = parseFloat(value);
        this.category = category;
    }
}