"use server";

import { revalidatePath } from "next/cache";
import { ExpenseType, IncomeType } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const amountValue = (value: FormDataEntryValue | null) => {
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount <= 0) throw new Error("Enter an amount greater than zero.");
  return amount.toFixed(2);
};
const dateValue = (value: FormDataEntryValue | null) => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error("Enter a valid date.");
  const date = new Date(`${value}T12:00:00.000Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) throw new Error("Enter a valid date.");
  return date;
};

export async function addIncome(form: FormData) {
  const type = String(form.get("type")) as IncomeType;
  if (!Object.values(IncomeType).includes(type)) throw new Error("Choose an income type.");
  await prisma.income.create({ data: { date: dateValue(form.get("date")), type, amount: amountValue(form.get("amount")) } });
  revalidatePath("/");
}

export async function addExpense(form: FormData) {
  const type = String(form.get("type")) as ExpenseType;
  const title = String(form.get("title") ?? "").trim();
  if (!Object.values(ExpenseType).includes(type)) throw new Error("Choose an expense type.");
  if (!title) throw new Error("Enter a title.");
  await prisma.expense.create({ data: { date: dateValue(form.get("date")), type, title, amount: amountValue(form.get("amount")) } });
  revalidatePath("/");
}

export async function deleteIncome(form: FormData) {
  await prisma.income.delete({ where: { id: String(form.get("id")) } });
  revalidatePath("/");
}
export async function deleteExpense(form: FormData) {
  await prisma.expense.delete({ where: { id: String(form.get("id")) } });
  revalidatePath("/");
}
