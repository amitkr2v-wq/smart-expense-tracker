import { useMemo, useState } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { jsPDF } from "jspdf";
ChartJS.register(ArcElement,Tooltip,Legend);
const CATEGORIES=["Food","Travel","Shopping","Bills","Education","Health","Other"];
const currency=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR"}).format(n);
export default function App(){
 const [items,setItems]=useState(()=>{try{return JSON.parse(localStorage.getItem("expenses")||"[]")}catch{return[]}});
 const [form,setForm]=useState({title:"",amount:"",category:"Food",date:new Date().toISOString().slice(0,10)});
 const [month,setMonth]=useState(new Date().toISOString().slice(0,7));
 function persist(next){setItems(next);localStorage.setItem("expenses",JSON.stringify(next));}
 function add(e){e.preventDefault();const amount=Number(form.amount);if(!form.title.trim()||!Number.isFinite(amount)||amount<=0)return;persist([{...form,id:crypto.randomUUID(),amount},...items]);setForm(f=>({...f,title:"",amount:""}));}
 const filtered=items.filter(x=>x.date.startsWith(month));
 const total=filtered.reduce((s,x)=>s+x.amount,0);
 const grouped=useMemo(()=>CATEGORIES.map(category=>({category,total:filtered.filter(x=>x.category===category).reduce((s,x)=>s+x.amount,0)})).filter(x=>x.total>0),[filtered]);
 const chart={labels:grouped.map(x=>x.category),datasets:[{data:grouped.map(x=>x.total),borderWidth:1}]};
 function exportPdf(){const doc=new jsPDF();doc.setFontSize(18);doc.text("Monthly Expense Report",14,18);doc.setFontSize(11);doc.text(`Month: ${month}`,14,28);doc.text(`Total: ${currency(total)}`,14,36);let y=48;filtered.forEach(x=>{if(y>275){doc.addPage();y=20;}doc.text(`${x.date} | ${x.title} | ${x.category} | ${currency(x.amount)}`,14,y);y+=8;});doc.save(`expense-report-${month}.pdf`);}
 return <main><header><div><h1>Smart Expense Tracker</h1><p>Track spending and understand your monthly expenses.</p></div><label>Report month <input type="month" value={month} onChange={e=>setMonth(e.target.value)}/></label></header>
 <section className="summary"><div><span>Monthly total</span><strong>{currency(total)}</strong></div><div><span>Transactions</span><strong>{filtered.length}</strong></div><button onClick={exportPdf} disabled={!filtered.length}>Download PDF report</button></section>
 <div className="grid"><section className="panel"><h2>Add expense</h2><form onSubmit={add}><label>Description<input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Lunch" required maxLength="60"/></label><label>Amount (₹)<input type="number" min="0.01" step="0.01" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})} required/></label><label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select></label><label>Date<input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required/></label><button>Add expense</button></form></section>
 <section className="panel"><h2>Spending by category</h2>{grouped.length?<div className="chart"><Pie data={chart}/></div>:<p className="muted">No expenses recorded for this month yet.</p>}</section></div>
 <section className="panel"><h2>Transactions</h2>{filtered.length?<div className="table-wrap"><table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th></th></tr></thead><tbody>{filtered.map(x=><tr key={x.id}><td>{x.date}</td><td>{x.title}</td><td>{x.category}</td><td>{currency(x.amount)}</td><td><button className="delete" onClick={()=>persist(items.filter(i=>i.id!==x.id))}>Delete</button></td></tr>)}</tbody></table></div>:<p className="muted">No expenses for this month.</p>}</section>
 <p className="note">Data is saved in this browser on this device. Clearing browser storage will remove it.</p></main>;
}
