# Monthly budgets

Status: Shipped in 0.4.0

## Behaviour

- **AC1.** `expenses budget food 200` sets a monthly budget of 200.00 for the food category.
- **AC2.** `expenses total --category food` prints `152.40 of 200.00` when a budget is set.
- **AC3.** Spending past the budget prints the total and `over by 12.10`.
