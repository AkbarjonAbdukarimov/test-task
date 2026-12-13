import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { toCents } from '../utils/number.js';
type Tx = Prisma.TransactionClient;
type LockedAccount = { id: number; currency: string };
@Injectable()
export class TransactionsService {
  constructor(private readonly prisma: PrismaService) {}

  deposit(accountId: number, amount: number) {
    this.assertAmount(amount);

    return this.run(async (tx) => {
      await this.lock(tx, [accountId]);
      return tx.transaction.create({
        data: {
          accountToId: accountId,
          amount,
          status: 'COMPLETED',
          createdAt: new Date(),
        },
      });
    });
  }

  withdraw(accountId: number, amount: number) {
    this.assertAmount(amount);

    return this.run(async (tx) => {
      await this.lock(tx, [accountId]);
      await this.assertFunds(tx, accountId, amount);

      return tx.transaction.create({
        data: {
          accountFromId: accountId,
          amount,
          status: 'COMPLETED',
          createdAt: new Date(),
        },
      });
    });
  }

  transfer(fromId: number, toId: number, amount: number) {
    this.assertAmount(amount);
    if (fromId === toId) {
      throw new BadRequestException('Cannot transfer to the same account');
    }

    return this.run(async (tx) => {
      const accounts = await this.lock(tx, [fromId, toId]);
      if (accounts.get(fromId)!.currency !== accounts.get(toId)!.currency) {
        throw new BadRequestException('Currency mismatch');
      }
      await this.assertFunds(tx, fromId, amount);

      return tx.transaction.create({
        data: {
          accountFromId: fromId,
          accountToId: toId,
          amount,
          status: 'COMPLETED',
          createdAt: new Date(),
        },
      });
    });
  }

  private run<T>(fn: (tx: Tx) => Promise<T>) {
    return this.prisma.$transaction(fn, {
      isolationLevel: Prisma.TransactionIsolationLevel.ReadCommitted,
      maxWait: 5_000,
      timeout: 10_000,
    });
  }

  private async lock(tx: Tx, ids: number[]) {
    const unique = [...new Set(ids)].sort((a, b) => a - b);

    const rows = await tx.$queryRaw<LockedAccount[]>`
      SELECT id, currency
      FROM accounts
      WHERE id = ANY(${unique})
      ORDER BY id
      FOR UPDATE`;

    if (rows.length !== unique.length) {
      const found = new Set(rows.map((r) => r.id));
      const missing = unique.filter((id) => !found.has(id));
      throw new NotFoundException(`Account not found: ${missing.join(', ')}`);
    }
    return new Map(rows.map((r) => [r.id, r]));
  }

    private async assertFunds(tx: Tx, accountId: number, amount: number) {
    const [{ available }] = await tx.$queryRaw<{ available: number }[]>`
      SELECT
          COALESCE(SUM(amount) FILTER (WHERE status = 'COMPLETED'            AND account_to   = ${accountId}), 0)
        - COALESCE(SUM(amount) FILTER (WHERE status IN ('COMPLETED','HELD') AND account_from = ${accountId}), 0)
        AS available
      FROM transactions
      WHERE ${accountId} IN (account_from, account_to)`;

    if (toCents(available) < toCents(amount)) {
      throw new BadRequestException('Insufficient funds');
    }
  }

  private assertAmount(amount: number) {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new BadRequestException('Amount must be positive');
    }
    if (Math.abs(amount * 100 - toCents(amount)) > 1e-6) {
      throw new BadRequestException(
        'Amount must have at most 2 decimal places',
      );
    }
  }
}
