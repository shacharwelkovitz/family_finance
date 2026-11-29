import { io } from "next/cache";
import { Suspense } from "react";
import FinanceChart from "./finance-chart";
import { addExpense, addIncome, deleteExpense, deleteIncome } from "./actions";
import { prisma } from "@/lib/prisma";

const currency = (n: number) => `₪${n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
const money = (n: { toNumber(): number }) => n.toNumber();
const monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function Home() {
  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">◒</span>
          <span>together<span className="brand-dot">.</span></span>
        </div>
        <div className="side-label">OVERVIEW</div>
        <a className="nav-item active"><span>▦</span> Dashboard</a>
        <a className="nav-item"><span>↗</span> Income &amp; expenses</a>
        <div className="side-bottom">
          <div className="avatar">F</div>
          <div><strong>Family account</strong><small>Private workspace</small></div>
          <span className="dots">···</span>
        </div>
      </aside>
      <section className="main">
        <header className="topbar">
          <div className="crumb">Your family <span>/</span> <b>Overview</b></div>
          <div className="topright">
            <span className="period">◷ &nbsp;This year</span>
            <span className="avatar small">F</span>
          </div>
        </header>
        <div className="content">
          <div className="welcome">
            <div>
              <div className="eyebrow">FAMILY FINANCES</div>
              <h1>A clearer view of<br />your money.</h1>
              <p>Track what comes in and what goes out, together.</p>
            </div>
            <div className="sun-art">
              <div className="sun" />
              <div className="hill h1" />
              <div className="hill h2" />
              <div className="hill h3" />
            </div>
          </div>
          <Suspense fallback={<div className="panel lower" role="status">Loading dashboard…</div>}>
            <DashboardContent />
          </Suspense>
          <footer>Made for your family <span>·</span> Your finances, at your pace</footer>
        </div>
      </section>
    </main>
  );
}

async function DashboardContent() {
  await io();
  const currentYear = new Date().getFullYear();
  let incomes: Awaited<ReturnType<typeof prisma.income.findMany>> = [];
  let expenses: Awaited<ReturnType<typeof prisma.expense.findMany>> = [];
  let ready = Boolean(process.env.DATABASE_URL);
  if (ready) {
    try {
      [incomes, expenses] = await Promise.all([
        prisma.income.findMany({ orderBy: { date: "desc" }, take: 8 }),
        prisma.expense.findMany({ orderBy: { date: "desc" }, take: 8 }),
      ]);
    } catch {
      ready = false;
    }
  }
  const allIncome = incomes.reduce((a, x) => a + money(x.amount), 0);
  const allExpense = expenses.reduce((a, x) => a + money(x.amount), 0);
  const chart = monthLabels.map((month, i) => ({ month, income: incomes.filter(x => x.date.getFullYear() === currentYear && x.date.getMonth() === i).reduce((a, x) => a + money(x.amount), 0), expenses: expenses.filter(x => x.date.getFullYear() === currentYear && x.date.getMonth() === i).reduce((a, x) => a + money(x.amount), 0) }));
  return <>
      {!ready && <div className="notice">Connect PostgreSQL to start saving entries. Add <code>DATABASE_URL</code> to your local environment and run the Prisma migration.</div>}
      <div className="stats"><article className="stat-card"><div className="stat-top"><span>Income recorded</span><i className="green-icon">↗</i></div><strong>{currency(allIncome)}</strong><small>Across latest entries</small></article><article className="stat-card"><div className="stat-top"><span>Expenses recorded</span><i className="orange-icon">↘</i></div><strong>{currency(allExpense)}</strong><small>Across latest entries</small></article><article className="stat-card balance"><div className="stat-top"><span>Difference</span><i>＝</i></div><strong>{currency(allIncome - allExpense)}</strong><small>Income minus expenses</small></article></div>
      <div className="grid"><section className="panel chart-panel"><div className="panel-head"><div><h2>Income &amp; expenses</h2><p>Monthly activity · {currentYear}</p></div><span className="legend"><i></i> Income <i className="leg-exp"></i> Expenses</span></div><FinanceChart data={chart}/></section>
        <section className="panel quick-panel"><div className="panel-head"><div><h2>Add an entry</h2><p>Record money in or out</p></div></div><details open><summary>＋ &nbsp;Add income</summary><form action={addIncome} className="entry-form"><input name="date" type="date" required/><select name="type"><option value="SALARY">Salary</option><option value="GIFT">Gift</option><option value="INSURANCE_PAYBACK">Insurance payback</option></select><input name="amount" type="number" min="0.01" step="0.01" placeholder="Amount (₪)" required/><button disabled={!ready}>Save income</button></form></details><details><summary>＋ &nbsp;Add expense</summary><form action={addExpense} className="entry-form"><input name="date" type="date" required/><select name="type"><option value="CREDIT_CARD">Credit card</option><option value="STANDING_ORDER">Standing order</option><option value="CHECK">Check</option></select><input name="title" placeholder="Title (e.g. Card 1589)" required/><input name="amount" type="number" min="0.01" step="0.01" placeholder="Amount (₪)" required/><button disabled={!ready}>Save expense</button></form></details></section></div>
      <div className="grid lower"><section className="panel"><div className="panel-head"><div><h2>Recent activity</h2><p>Your latest entries</p></div><span className="view-all">View all ↗</span></div><div className="activity-list">{[...incomes.map(x=>({id:x.id,date:x.date,title:x.type.replaceAll("_"," ").toLowerCase(),amount:money(x.amount),kind:"income" as const})),...expenses.map(x=>({id:x.id,date:x.date,title:x.title,amount:money(x.amount),kind:"expense" as const}))].sort((a,b)=>b.date.getTime()-a.date.getTime()).slice(0,6).map(x=><div className="activity" key={x.id}><span className={`activity-icon ${x.kind}`}>{x.kind==="income"?"↗":"↘"}</span><div className="activity-name"><strong>{x.title}</strong><small>{x.date.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}</small></div><b className={x.kind}>{x.kind==="income"?"+":"−"}{currency(x.amount)}</b><form action={x.kind==="income"?deleteIncome:deleteExpense}><input type="hidden" name="id" value={x.id}/><button className="delete" aria-label="Delete entry">×</button></form></div>)}{!incomes.length&&!expenses.length&&<div className="empty">Your entries will appear here once you add them.</div>}</div></section><section className="tip-card"><div className="tip-mark">✳</div><div className="eyebrow">A GOOD HABIT</div><h2>Small entries,<br/>clearer picture.</h2><p>Log income and bills as they happen. Your monthly view will fill in over time.</p></section></div>
  </>;
}
