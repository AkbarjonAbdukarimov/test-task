import { Args, Info, Query, Resolver } from '@nestjs/graphql';
import { UserModel } from '../graphql/schemas.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { AccountService } from '../account/account.service.js';
import * as graphql from 'graphql';
import { User } from '../generated/prisma/client.js';
const sum = (txs: { amount: number }[]) =>
  txs.reduce((s, t) => s + t.amount, 0);
const round2 = (n: number) => Math.round(n * 100) / 100;
@Resolver(() => UserModel)
export class UserResolver {
  constructor(
    private readonly prisma: PrismaService,
    private accService: AccountService,
  ) {}
  @Query(() => UserModel, { nullable: true })
  async user(@Args('name', { type: () => String }) name: string) {
    const user = await this.prisma.user.findFirst({
      where: { name },
      include: {
        accounts: {
          orderBy: { id: 'asc' },
          include: {
            outgoing: { where: { status: { in: ['COMPLETED', 'HELD'] } } },
            incoming: { where: { status: 'COMPLETED' } },
          },
        },
      },
    });
    if (!user) return null;
    const sum = (txs: { amount: number }[]) =>
      txs.reduce((s, t) => s + t.amount, 0);
    const round2 = (n: number) => Math.round(n * 100) / 100;
    const res = {
      ...user,
      accounts: user.accounts.map(({ outgoing, incoming, ...account }) => {
        const completedOut = outgoing.filter((t) => t.status === 'COMPLETED');
        const heldOut = outgoing.filter((t) => t.status === 'HELD');

        const balance = sum(incoming) - sum(completedOut);
        const available = balance - sum(heldOut);
        const stats = new Map<
          string,
          {
            income: number;
            expense: number;
            count: number;
            month: string;
          }
        >();
        outgoing.concat(incoming).forEach((t) => {
          const date = t.createdAt;
          const key = `${date.getMonth() + 1}-${date.getFullYear()}`;
          const currentMonth = stats.get(key);

          if (!currentMonth) {
            stats.set(key, {
              income: t.accountFromId === account.id ? 0 : t.amount,
              expense: t.accountFromId === account.id ? t.amount : 0,
              count: 1,
              month: key,
            });
            return;
          }
          currentMonth.count++;
          if (t.accountFromId === account.id) {
            currentMonth.expense = round2(currentMonth.expense + t.amount);
          } else {
            currentMonth.income = round2(currentMonth.income + t.amount);
          }
        });
        return {
          ...account,
          balance: round2(balance),
          available: round2(available),
          monthlyStats: Array.from(stats.values() ?? []),
          transactions: [
            ...incoming.map((t) => ({ ...t, type: 'credit' })),
            ...outgoing.map((t) => ({ ...t, type: 'debit' })),
          ].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()),
        };
      }),
    };

    return res;
  }
}
