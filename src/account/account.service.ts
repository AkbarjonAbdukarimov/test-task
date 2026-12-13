import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class AccountService {
  constructor(private readonly prisma: PrismaService) {}
  async getAccountBalanceByUserId(id: number) {
    const accountBalance = await this.prisma.$queryRaw<
      { id: number; balance: number; available: number; currency: string }[]
    >`SELECT
	ID,CURRENCY,
	CREDIT - DEBIT AS BALANCE,
	CREDIT - DEBIT - HELD_OUT AS AVAILABLE
FROM
	(
		SELECT
			A.ID,A.CURRENCY,
			COALESCE(
				SUM(T.AMOUNT) FILTER (
					WHERE
						T.ACCOUNT_FROM = A.ID
						AND T.STATUS = 'COMPLETED'
				),
				0
			) AS DEBIT,
			COALESCE(
				SUM(T.AMOUNT) FILTER (
					WHERE
						T.ACCOUNT_FROM = A.ID
						AND T.STATUS = 'HELD'
				),
				0
			) AS HELD_OUT,
			COALESCE(
				SUM(T.AMOUNT) FILTER (
					WHERE
						T.ACCOUNT_TO = A.ID
						AND T.STATUS = 'COMPLETED'
				),
				0
			) AS CREDIT
		FROM
			ACCOUNTS A
			LEFT JOIN TRANSACTIONS T ON A.ID IN (T.ACCOUNT_FROM, T.ACCOUNT_TO)
		WHERE
			A.USER_ID = ${id}
		GROUP BY
			A.ID
	)`;

    return accountBalance;
  }
}
