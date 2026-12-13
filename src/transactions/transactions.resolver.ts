import { Args, Mutation, Resolver } from '@nestjs/graphql';


import { TransactionModel } from '../graphql/schemas.js';
import { TransactionsService } from './transactions.service.js';
import { DepositInput, TransferInput, WithdrawInput } from '../graphql/mutations.js';


@Resolver(() => TransactionModel)
export class TransactionsResolver {
  constructor(private readonly money: TransactionsService) {}

  @Mutation(() => TransactionModel)
  deposit(@Args('input') { accountId, amount }: DepositInput) {
    return this.money.deposit(accountId, amount);
  }

  @Mutation(() => TransactionModel)
  withdraw(@Args('input') { accountId, amount }: WithdrawInput) {
    return this.money.withdraw(accountId, amount);
  }

  @Mutation(() => TransactionModel)
  transfer(
    @Args('input') { fromAccountId, toAccountId, amount }: TransferInput,
  ) {
    return this.money.transfer(fromAccountId, toAccountId, amount);
  }
}