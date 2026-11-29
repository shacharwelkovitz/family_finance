-- CreateEnum
CREATE TYPE "IncomeType" AS ENUM ('SALARY', 'GIFT', 'INSURANCE_PAYBACK');

-- CreateEnum
CREATE TYPE "ExpenseType" AS ENUM ('CREDIT_CARD', 'STANDING_ORDER', 'CHECK');

-- CreateTable
CREATE TABLE "Income" (
    "id" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "type" "IncomeType" NOT NULL,
    "amount" DECIMAL(12,2) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Income_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Expense" (
    "id" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "type" "ExpenseType" NOT NULL,
    "title" TEXT NOT NULL,
    "amount" DECIMAL(12,2) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Expense_pkey" PRIMARY KEY ("id")
);
