Wallet
======

Backend for a wallet: NestJS + Prisma + GraphQL + Docker.

The full task description is provided separately. You are responsible for
everything in your final repository, including what came with this template.

Before submitting, answer every `<!-- OWNER: ... -->` block in
[`DECISIONS.md`](DECISIONS.md) yourself, in your own words.


## Getting started

```bash
make up     # docker compose up (database + app replicas behind nginx)
make down   # stop and remove containers and volumes
```



### Alice
{
  "data": {
    "user": {
      "name": "Alice",
      "accounts": [
        {
          "currency": "USD",
          "balance": 5723.68,
          "available": 5273.01,
          "monthlyStats": [
            {
              "income": 2550.4,
              "expense": 1291.33,
              "count": 8,
              "month": "1-2026"
            },
            {
              "income": 125.54,
              "expense": 1232.33,
              "count": 9,
              "month": "2-2026"
            },
            {
              "income": 3100.1,
              "expense": 469.5,
              "count": 7,
              "month": "3-2026"
            },
            {
              "income": 0,
              "expense": 9.97,
              "count": 1,
              "month": "12-2026"
            },
            {
              "income": 2500.1,
              "expense": 0,
              "count": 1,
              "month": "12-2025"
            }
          ]
        },
        {
          "currency": "USD",
          "balance": 501.23,
          "available": 301.23,
          "monthlyStats": [
            {
              "income": 0,
              "expense": 500,
              "count": 1,
              "month": "3-2026"
            },
            {
              "income": 0,
              "expense": 200,
              "count": 1,
              "month": "4-2026"
            },
            {
              "income": 1000,
              "expense": 0,
              "count": 1,
              "month": "1-2026"
            },
            {
              "income": 1.23,
              "expense": 0,
              "count": 1,
              "month": "2-2026"
            }
          ]
        },
        {
          "currency": "EUR",
          "balance": 972.62,
          "available": 972.62,
          "monthlyStats": [
            {
              "income": 1012,
              "expense": 59.97,
              "count": 4,
              "month": "2-2026"
            },
            {
              "income": 20.69,
              "expense": 0.1,
              "count": 3,
              "month": "3-2026"
            }
          ]
        },
        {
          "currency": "GBP",
          "balance": 0,
          "available": 0,
          "monthlyStats": []
        }
      ]
    }
  }
}

### Bob
{
  "data": {
    "user": {
      "name": "Bob",
      "accounts": [
        {
          "currency": "USD",
          "balance": 620.57,
          "available": 560.57,
          "monthlyStats": [
            {
              "income": 125,
              "expense": 575.25,
              "count": 3,
              "month": "2-2026"
            },
            {
              "income": 1800,
              "expense": 250,
              "count": 2,
              "month": "1-2026"
            },
            {
              "income": 10,
              "expense": 549.18,
              "count": 7,
              "month": "3-2026"
            },
            {
              "income": 400,
              "expense": 400,
              "count": 2,
              "month": "4-2026"
            }
          ]
        },
        {
          "currency": "EUR",
          "balance": 309.4,
          "available": 309.4,
          "monthlyStats": [
            {
              "income": 50.1,
              "expense": 0.7,
              "count": 3,
              "month": "3-2026"
            },
            {
              "income": 460,
              "expense": 200,
              "count": 2,
              "month": "2-2026"
            }
          ]
        },
        {
          "currency": "EUR",
          "balance": 150,
          "available": 116.67,
          "monthlyStats": [
            {
              "income": 0,
              "expense": 83.33,
              "count": 2,
              "month": "3-2026"
            },
            {
              "income": 200,
              "expense": 0,
              "count": 1,
              "month": "2-2026"
            }
          ]
        }
      ]
    }
  }
}

### Charlie
{
  "data": {
    "user": {
      "name": "Charlie",
      "accounts": [
        {
          "currency": "USD",
          "balance": 1047.23,
          "available": 927.23,
          "monthlyStats": [
            {
              "income": 0,
              "expense": 365,
              "count": 3,
              "month": "2-2026"
            },
            {
              "income": 1250,
              "expense": 77.77,
              "count": 3,
              "month": "1-2026"
            },
            {
              "income": 120,
              "expense": 0,
              "count": 1,
              "month": "3-2026"
            }
          ]
        },
        {
          "currency": "GBP",
          "balance": 0,
          "available": 0,
          "monthlyStats": []
        }
      ]
    }
  }
}
