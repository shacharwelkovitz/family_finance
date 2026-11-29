"use client";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
export default function FinanceChart({ data }: { data: { month: string; income: number; expenses: number }[] }) {
  return <div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={data} barGap={8}><CartesianGrid vertical={false} stroke="#edf0ec" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#92988f", fontSize: 11 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: "#92988f", fontSize: 11 }} tickFormatter={(v) => `${Math.round(v / 1000)}k`} /><Tooltip formatter={(v) => `${Number(v).toLocaleString()} ₪`} /><Bar dataKey="income" name="Income" fill="#34735a" radius={[5, 5, 0, 0]} /><Bar dataKey="expenses" name="Expenses" fill="#e8a55b" radius={[5, 5, 0, 0]} /></BarChart></ResponsiveContainer></div>;
}
