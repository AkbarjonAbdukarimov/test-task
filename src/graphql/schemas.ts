import {
  Field,
  Float,
  GraphQLISODateTime,
  ID,
  Int,
  ObjectType,
  registerEnumType,
} from '@nestjs/graphql';
import { TransactionStatus } from '../generated/prisma/enums.js';

registerEnumType(TransactionStatus, {
  name: 'TransactionStatus',
});

@ObjectType('User')
export class UserModel {
  @Field(() => ID)
  id!: number;

  @Field()
  name!: string;

  @Field(() => [AccountModel])
  accounts?: AccountModel[];
}
@ObjectType('MonthlyStats')
export class MonthlyStats {
  @Field()
  month!: string;
  @Field()
  income!: number;
  @Field()
  expense!: number;
  @Field()
  count!: number;
}
@ObjectType('Account')
export class AccountModel {
  @Field(() => ID)
  id!: number;

  @Field(() => Int)
  userId!: number;

  @Field({ description: 'ISO 4217 currency code (3 chars)' })
  currency!: string;
  @Field(() => Float)
  balance?: number;

  @Field(() => Float)
  available?: number;

  @Field(() => UserModel)
  user?: UserModel;

  @Field(() => [TransactionModel])
  outgoing?: TransactionModel[];

  @Field(() => [TransactionModel])
  incoming?: TransactionModel[];
  @Field(() => [TransactionModel])
  transactions?: TransactionModel[];

  @Field(() => [MonthlyStats])
  monthlyStats?: MonthlyStats[];
}

@ObjectType('Transaction')
export class TransactionModel {
  @Field(() => ID)
  id!: number;

  @Field(() => Int, { nullable: true })
  accountFromId!: number | null;

  @Field(() => Int, { nullable: true })
  accountToId!: number | null;

  @Field(() => Float)
  amount!: number;

  @Field(() => TransactionStatus)
  status!: TransactionStatus;

  @Field(() => Int, { nullable: true })
  parentId!: number | null;

  @Field(() => GraphQLISODateTime)
  createdAt!: Date;

  @Field(() => AccountModel, { nullable: true })
  accountFrom?: AccountModel | null;

  @Field(() => AccountModel, { nullable: true })
  accountTo?: AccountModel | null;

  @Field(() => TransactionModel, { nullable: true })
  parent?: TransactionModel | null;

  @Field(() => [TransactionModel])
  children?: TransactionModel[];
  @Field()
  type!: 'debit' | 'credit';
}
