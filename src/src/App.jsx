import React, { useMemo, useState } from "react";
import {
  LayoutDashboard, FileText, FolderOpen, CreditCard, MessageCircle,
  Bell, Search, ChevronDown, ChevronRight, Check, Clock3, CircleAlert,
  GraduationCap, ArrowUpRight, UploadCloud, Download, Menu, X, Plus,
  CalendarDays, ShieldCheck, BookOpen, Users, Settings, LogOut, Sparkles,
  MoreHorizontal, CheckCircle2, CircleHelp, FileCheck2, Wallet, Activity
} from "lucide-react";

const initialApplication = {
  fullName: "Amina Hassan",
  email: "amina.hassan@example.com",
  phone: "+252 63 000 0000",
  faculty: "Faculty of Computer Science & IT",
  program: "Bachelor of Computer Science",
  intake: "Fall 2027",
  status: "Under review",
  submitted: true
};

const steps = [
  ["Account created", "Your applicant profile is ready."],
  ["Application submitted", "Your information has been received."],
  ["Documents reviewed", "The admissions team checks your documents."],
  ["Fee confirmation", "Your registration fee is confirmed."],
  ["Admission decision", "You will receive the final decision."]
];

const initialDocs = [
  { name: "High School Certificate", file: "high-school-certificate.pdf", status: "Verified", date: "Nov 20, 2026" },
  { name: "National ID / Passport", file: "national-id.pdf", status: "Under review", date: "Nov 21, 2026" },
  { name: "Passport Photo", file: "passport-photo.jpg", status: "Required", date: "Not uploaded" }
];

function Logo() {
  return <div className="brand">
    <img src="/red-sea-university-logo.jpg" alt="Red Sea University logo" />
    <div><strong>UNIFlow</strong><span>RED SEA UNIVERSITY</span></div>
  </div>;
}

function App() {
  const [page, setPage] = useState("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [role, setRole] = useState("Student");
  const [application, setApplication] = useState(() => {
    try { return JSON.parse(localStorage.getItem("uniflow-application")) || initialApplication; }
    catch { return initialApplication; }
  });
  const [docs, setDocs] = useState(initialDocs);
  const [toast, setToast] = useState("");
  const [showApply, setShowApply] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([{ from: "ai", text: "Hello! I’m the UNIFlow admission guide. Ask me about application steps, required documents, programs, or fees." }]);

  const notify = (msg) => { setToast(msg); window.setTimeout(() => setToast(""), 2800); };
  const saveApplication = (next) => {
    setApplication(next);
    localStorage.setItem("uniflow-application", JSON.stringify(next));
    setShowApply(false);
    notify("Application details saved in this demo.");
  };

  const nav = role === "Student"
    ? [
      ["Overview", LayoutDashboard], ["My Application", FileText], ["Documents", FolderOpen],
      ["Payments", CreditCard], ["Admission Guide", MessageCircle]
    ]
    : [
      ["Overview", LayoutDashboard], ["Applications", FileText], ["Documents", FolderOpen],
      ["Payments", CreditCard], ["Analytics", Activity]
    ];

  const sendQuestion = () => {
    if (!question.trim()) return;
    const q = question.trim();
    setMessages(m => [...m, { from: "user", text: q }, { from: "ai", text: answerFor(q) }]);
    setQuestion("");
  };

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? "mobile-visible" : ""}`}>
      <div className="sidebar-top"><Logo /><button className="icon-btn mobile-close" onClick={() => setMobileOpen(false)}><X size={19}/></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <div className="role-switch">
        <div className="role-icon"><GraduationCap size={17}/></div>
        <div><small>PORTAL VIEW</small><select value={role} onChange={e => {setRole(e.target.value);setPage("Overview");}}><option>Student</option><option>Admin</option></select></div>
        <ChevronDown size={15}/>
      </div>
      <div className="nav-label">MENU</div>
      <nav>{nav.map(([label, Icon]) => <button key={label} className={`nav-item ${page===label ? "active" : ""}`} onClick={() => {setPage(label);setMobileOpen(false);}}><Icon size={18}/><span>{label}</span>{label==="My Application" && <i className="nav-dot"/>}</button>)}</nav>
      <div className="sidebar-bottom">
        <div className="help-card"><div className="help-icon"><CircleHelp size={18}/></div><b>Need assistance?</b><p>Our admission team is ready to help.</p><button onClick={() => setAssistantOpen(true)}>Open help center <ArrowUpRight size={14}/></button></div>
        <button className="nav-item muted" onClick={() => notify("Settings are part of the next development phase.")}><Settings size={18}/><span>Settings</span></button>
        <div className="profile-mini"><div className="avatar">AH</div><div><b>{role==="Student" ? "Amina Hassan" : "Admissions Team"}</b><small>{role==="Student" ? "Applicant · 2027 intake" : "University staff"}</small></div><MoreHorizontal size={18}/></div>
      </div>
    </aside>

    <main className="main">
      <header className="topbar">
        <button className="icon-btn mobile-menu" onClick={() => setMobileOpen(true)}><Menu size={20}/></button>
        <div className="crumb">Portal <ChevronRight size={14}/> <b>{page}</b></div>
        <div className="top-actions"><div className="search-box"><Search size={16}/><input placeholder="Search anything..." /></div><button className="icon-btn notification" onClick={() => notify("You’re all caught up.")}><Bell size={18}/><i/></button><div className="top-avatar">AH</div></div>
      </header>

      <div className="content">
        {page === "Overview" && <Overview role={role} application={application} setPage={setPage} onApply={() => setShowApply(true)} notify={notify}/>}
        {page === "My Application" && <ApplicationPage application={application} onEdit={() => setShowApply(true)} />}
        {page === "Applications" && <AdminApplications notify={notify}/>}
        {page === "Documents" && <Documents docs={docs} setDocs={setDocs} notify={notify}/>}
        {page === "Payments" && <Payments notify={notify}/>}
        {page === "Admission Guide" && <Guide onOpen={() => setAssistantOpen(true)}/>}
        {page === "Analytics" && <Analytics/>}
      </div>
      <footer className="footer"><span>© 2026 Red Sea University</span><span>UNIFlow <b>·</b> Digital Admission Portal <b>·</b> Demo environment</span></footer>
    </main>

    <button className="assistant-fab" onClick={() => setAssistantOpen(true)}><Sparkles size={18}/> <span>Ask UNIFlow AI</span></button>
    {showApply && <ApplicationModal application={application} onClose={() => setShowApply(false)} onSave={saveApplication}/>}
    {assistantOpen && <Assistant messages={messages} question={question} setQuestion={setQuestion} sendQuestion={sendQuestion} onClose={() => setAssistantOpen(false)}/>}
    {toast && <div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
  </div>;
}

function PageHeading({eyebrow, title, desc, action}) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{desc}</p></div>{action}</div>;
}

function Overview({role, application, setPage, onApply, notify}) {
  if (role === "Admin") return <AdminOverview setPage={setPage}/>;
  const complete = application.submitted ? 80 : 35;
  return <>
    <PageHeading eyebrow="STUDENT PORTAL / 2027 INTAKE" title="Welcome back, Amina" desc="Your university journey starts here. Keep your application moving forward." action={<button className="btn btn-primary" onClick={onApply}><Plus size={17}/> {application.submitted ? "Update application" : "Start application"}</button>}/>
    <div className="hero-banner"><div className="hero-copy"><div className="pill-light"><span/> ADMISSIONS · FALL 2027</div><h2>Your future starts<br/>with one application.</h2><p>Complete your admission journey online, from wherever you are.</p><button className="btn btn-white" onClick={() => setPage("My Application")}>View my application <ArrowUpRight size={16}/></button></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-cap"><GraduationCap size={66}/></div><div className="floating-card"><ShieldCheck size={17}/><span><b>Secure application</b><small>Your information is protected</small></span></div></div></div>
    <div className="section-title"><div><h2>Application overview</h2><p>A quick look at your admission progress.</p></div><button className="text-btn" onClick={() => setPage("My Application")}>Full details <ChevronRight size={15}/></button></div>
    <div className="stats-grid">
      <Stat icon={FileText} label="Application status" value={application.status} note="Last updated today" tone="blue"/>
      <Stat icon={FolderOpen} label="Documents" value="2 of 3" note="One document required" tone="violet"/>
      <Stat icon={CreditCard} label="Payment status" value="Pending" note="Awaiting fee confirmation" tone="orange"/>
      <Stat icon={Activity} label="Profile completion" value={`${complete}%`} note="Almost there" tone="green"/>
    </div>
    <div className="dashboard-grid">
      <div className="panel journey-panel"><div className="panel-head"><div><h3>Admission journey</h3><p>Follow each step to complete your application.</p></div><span className="status-badge blue">In progress</span></div><div className="journey-list">{steps.map((s,i)=><div className={`journey-step ${i<2?"done":i===2?"current":""}`} key={s[0]}><div className="step-marker">{i<2?<Check size={15}/>:i+1}</div><div className="step-text"><b>{s[0]}</b><small>{s[1]}</small></div>{i===2&&<span className="current-label">CURRENT</span>}</div>)}</div><button className="btn btn-outline full" onClick={() => setPage("My Application")}>View application timeline <ArrowUpRight size={15}/></button></div>
      <div className="right-stack"><div className="panel completion-panel"><div className="panel-head"><div><h3>Application checklist</h3><p>Complete these items to move forward.</p></div><span className="check-count">2/3</span></div><div className="progress-track"><span style={{width:"67%"}}/></div><ChecklistItem done title="Personal information" detail="Profile details completed"/><ChecklistItem done title="High school certificate" detail="Document uploaded"/><ChecklistItem title="Passport-size photo" detail="Upload a clear recent photo"/><button className="text-btn" onClick={() => setPage("Documents")}>Manage documents <ChevronRight size={15}/></button></div>
      <div className="notice-card"><div className="notice-symbol"><CalendarDays size={19}/></div><div><b>Application deadline</b><p>Make sure you submit all required items before the closing date.</p><span>Confirm official dates with the Admissions Office.</span></div></div></div>
    </div>
  </>;
}

function Stat({icon:Icon,label,value,note,tone}) {return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div>}
function ChecklistItem({done,title,detail}) {return <div className="check-item"><div className={`check-circle ${done?"checked":""}`}>{done?<Check size={13}/>:<CircleAlert size={13}/>}</div><div><b>{title}</b><small>{detail}</small></div></div>}

function ApplicationPage({application,onEdit}) {
  return <><PageHeading eyebrow="STUDENT PORTAL / APPLICATION" title="My application" desc="Review your submitted information and track your admission status." action={<button className="btn btn-primary" onClick={onEdit}>Edit details</button>}/>
    <div className="application-layout"><div className="panel"><div className="panel-head"><div><h3>Applicant information</h3><p>Your personal and academic details.</p></div><span className="status-badge blue">{application.status}</span></div><div className="details-grid">{[["Full name",application.fullName],["Email address",application.email],["Phone number",application.phone],["Faculty",application.faculty],["Program",application.program],["Intake",application.intake]].map(([k,v])=><div className="detail" key={k}><small>{k}</small><b>{v || "Not provided"}</b></div>)}</div></div>
    <div className="panel timeline-panel"><h3>Application timeline</h3><p>Updates from the admissions office.</p><div className="timeline"><div className="timeline-row done"><i/><div><b>Application submitted</b><small>Received successfully · Nov 21, 2026</small></div></div><div className="timeline-row active"><i/><div><b>Initial review</b><small>Your application is being reviewed.</small></div></div><div className="timeline-row"><i/><div><b>Final decision</b><small>Pending review completion.</small></div></div></div></div></div>
  </>;
}

function Documents({docs,setDocs,notify}) {
  const upload = (index,file) => { if(!file)return; setDocs(old=>old.map((d,i)=>i===index?{...d,file:file.name,status:"Under review",date:"Just now"}:d)); notify("Demo upload recorded. Connect secure storage for real uploads."); };
  return <><PageHeading eyebrow="STUDENT PORTAL / FILES" title="Document center" desc="Upload and manage the documents required for your admission." action={<span className="status-badge green"><ShieldCheck size={14}/> Secure document area</span>}/>
    <div className="upload-callout"><div className="upload-icon"><UploadCloud size={25}/></div><div><b>Keep your documents ready</b><p>Accepted formats: PDF, JPG or PNG. Maximum size: 10 MB per file in the production system.</p></div></div>
    <div className="panel table-panel"><div className="panel-head"><div><h3>Required documents</h3><p>Upload each item and track its review status.</p></div><span className="status-badge blue">{docs.filter(d=>d.status==="Verified").length} verified</span></div><div className="doc-list">{docs.map((d,i)=><div className="doc-row" key={d.name}><div className="file-icon"><FileText size={20}/></div><div className="doc-info"><b>{d.name}</b><small>{d.file} · {d.date}</small></div><Status status={d.status}/><label className="btn btn-outline btn-small">{d.status==="Required"?"Upload file":"Replace"}<input type="file" accept=".pdf,.jpg,.jpeg,.png" hidden onChange={e=>upload(i,e.target.files?.[0])}/></label></div>)}</div></div>
  </>;
}
function Status({status}) {const cls=status==="Verified"?"green":status==="Required"?"orange":"blue";return <span className={`status-badge ${cls}`}>{status}</span>}

function Payments({notify}) {
  return <><PageHeading eyebrow="STUDENT PORTAL / FINANCE" title="Payments" desc="Review your admission fees and payment history." action={<span className="status-badge orange"><Clock3 size={14}/> Demo payment area</span>}/>
    <div className="payment-grid"><div className="panel fee-panel"><div className="panel-head"><div><h3>Fee summary</h3><p>Illustrative amounts — confirm official fees with the university.</p></div><Wallet size={20} className="subtle-icon"/></div><div className="fee-line"><span>Application fee</span><b>$10.00</b></div><div className="fee-line"><span>Registration fee</span><b>$40.00</b></div><div className="fee-line"><span>Student ID fee</span><b>$5.00</b></div><div className="fee-total"><span>Total due</span><b>$55.00</b></div><button className="btn btn-primary full" onClick={()=>notify("Demo only: no payment was taken. A verified payment provider must be integrated.")}>Continue to payment <ArrowUpRight size={16}/></button><small className="fine-print">This prototype does not collect or process real payments.</small></div><div className="panel payment-info"><div className="info-illustration"><CreditCard size={38}/></div><h3>Simple, transparent payments</h3><p>In the live system, you will be able to select an approved payment method, submit your transaction reference and download a receipt after confirmation.</p><div className="secure-line"><ShieldCheck size={16}/> Payment verification by university finance staff</div></div></div>
    <div className="panel table-panel history"><h3>Payment history</h3><div className="empty-state"><div><CreditCard size={25}/></div><b>No payments yet</b><p>Your confirmed transactions will appear here.</p></div></div>
  </>;
}

function Guide({onOpen}) {return <><PageHeading eyebrow="STUDENT PORTAL / SUPPORT" title="Admission guide" desc="Find the information you need to complete your application." action={<button className="btn btn-primary" onClick={onOpen}><Sparkles size={16}/> Ask AI guide</button>}/><div className="guide-grid">{[["Before you apply","Prepare your contact information and academic details.",BookOpen],["Required documents","Have your certificate, identification and recent photo ready.",FolderOpen],["After submission","Track your status and respond to any document requests.",Activity],["Need an answer?","Ask the UNIFlow guide for help navigating the portal.",MessageCircle]].map(([t,d,I])=><div className="panel guide-card" key={t}><div className="guide-icon"><I size={21}/></div><h3>{t}</h3><p>{d}</p><button className="text-btn" onClick={onOpen}>Learn more <ArrowUpRight size={14}/></button></div>)}</div></>}
function AdminOverview({setPage}) {return <><PageHeading eyebrow="ADMINISTRATION / OVERVIEW" title="Admissions command center" desc="Monitor applicant activity and manage the admission workflow." action={<button className="btn btn-primary" onClick={()=>setPage("Applications")}>Review applications <ArrowUpRight size={16}/></button>}/><div className="stats-grid"><Stat icon={Users} label="Total applicants" value="248" note="+18 this week" tone="blue"/><Stat icon={Clock3} label="Pending review" value="36" note="Requires staff action" tone="orange"/><Stat icon={CheckCircle2} label="Approved" value="172" note="Across all faculties" tone="green"/><Stat icon={Wallet} label="Payments pending" value="24" note="Awaiting verification" tone="violet"/></div><div className="admin-lower"><div className="panel"><div className="panel-head"><div><h3>Recent applications</h3><p>Latest student submissions.</p></div><button className="text-btn" onClick={()=>setPage("Applications")}>View all <ChevronRight size={14}/></button></div><AdminTable/></div><div className="panel admin-side"><h3>Admissions snapshot</h3><p>Illustrative demo analytics</p><div className="bar-metric"><div><span>Computer Science & IT</span><b>78</b></div><i><em style={{width:"78%"}}/></i></div><div className="bar-metric"><div><span>Business & Management</span><b>62</b></div><i><em style={{width:"62%"}}/></i></div><div className="bar-metric"><div><span>Health Sciences</span><b>48</b></div><i><em style={{width:"48%"}}/></i></div><div className="bar-metric"><div><span>Other programs</span><b>60</b></div><i><em style={{width:"60%"}}/></i></div></div></div></>}
function AdminApplications({notify}) {return <><PageHeading eyebrow="ADMINISTRATION / ADMISSIONS" title="Applications" desc="Review applicants and manage admission decisions." action={<button className="btn btn-outline" onClick={()=>notify("Export will be enabled with the backend.")}><Download size={16}/> Export list</button>}/><div className="panel table-panel"><div className="panel-head"><div><h3>Applicant queue</h3><p>Sample records for the prototype.</p></div><span className="status-badge orange">36 pending</span></div><AdminTable actionable notify={notify}/></div></>}
function AdminTable({actionable=false,notify=()=>{}}) {const rows=[["AH","Amina Hassan","Computer Science","Nov 21, 2026","Under review"],["MO","Mohamed Omar","Business Admin","Nov 21, 2026","Pending"],["FA","Fatima Ali","Public Health","Nov 20, 2026","Approved"],["YA","Yusuf Ahmed","Information Technology","Nov 19, 2026","Under review"]];return <div className="table-wrap"><table><thead><tr><th>APPLICANT</th><th>PROGRAM</th><th>SUBMITTED</th><th>STATUS</th>{actionable&&<th>ACTION</th>}</tr></thead><tbody>{rows.map(r=><tr key={r[1]}><td><div className="table-person"><span>{r[0]}</span><b>{r[1]}</b></div></td><td>{r[2]}</td><td>{r[3]}</td><td><Status status={r[4]}/></td>{actionable&&<td><button className="text-btn" onClick={()=>notify("Demo action only. Staff workflow will be connected to the backend.")}>Review <ArrowUpRight size={13}/></button></td>}</tr>)}</tbody></table></div>}
function Analytics() {return <><PageHeading eyebrow="ADMINISTRATION / REPORTS" title="Analytics" desc="Understand application trends and admission activity."/><div className="stats-grid"><Stat icon={Users} label="Applicants this intake" value="248" note="Sample data" tone="blue"/><Stat icon={FileCheck2} label="Completion rate" value="82%" note="Sample data" tone="green"/><Stat icon={Clock3} label="Average review time" value="3.2 days" note="Sample data" tone="violet"/><Stat icon={Activity} label="Applications this month" value="94" note="Sample data" tone="orange"/></div><div className="panel analytics-panel"><h3>Application activity</h3><p>Illustrative weekly application volume.</p><div className="chart-bars">{[38,55,43,72,61,88,66,96,75,83,57,91].map((v,i)=><div key={i}><span style={{height:`${v}%`}}/><small>{["M","T","W","T","F","S","S","M","T","W","T","F"][i]}</small></div>)}</div></div></>}
function ApplicationModal({application,onClose,onSave}) {const [form,setForm]=useState(application);const change=e=>setForm({...form,[e.target.name]:e.target.value});return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><div className="modal"><div className="modal-head"><div><div className="eyebrow">ADMISSION / FALL 2027</div><h2>Applicant information</h2><p>Enter your details carefully. Fields marked * are required.</p></div><button className="icon-btn" onClick={onClose}><X size={19}/></button></div><form onSubmit={e=>{e.preventDefault();onSave({...form,submitted:true,status:"Under review"});}}><div className="form-grid"><label>Full name *<input required name="fullName" value={form.fullName||""} onChange={change} placeholder="Your full legal name"/></label><label>Email address *<input required type="email" name="email" value={form.email||""} onChange={change} placeholder="name@example.com"/></label><label>Phone number *<input required name="phone" value={form.phone||""} onChange={change} placeholder="+252 ..."/></label><label>Intake<select name="intake" value={form.intake||"Fall 2027"} onChange={change}><option>Fall 2027</option><option>Spring 2027</option><option>Fall 2028</option></select></label><label className="wide">Faculty<select name="faculty" value={form.faculty||""} onChange={change}><option>Faculty of Computer Science & IT</option><option>Faculty of Business & Management</option><option>Faculty of Health Sciences</option><option>Faculty of Education</option><option>Other / To be confirmed</option></select></label><label className="wide">Program<input name="program" value={form.program||""} onChange={change} placeholder="Program you wish to study"/></label></div><div className="form-note"><CircleAlert size={15}/> This is a front-end prototype. Submitted details are saved locally in this browser only.</div><div className="modal-actions"><button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button><button type="submit" className="btn btn-primary">Save application <ArrowUpRight size={15}/></button></div></form></div></div>}
function Assistant({messages,question,setQuestion,sendQuestion,onClose}) {return <div className="assistant-panel"><div className="assistant-head"><div className="ai-avatar"><Sparkles size={18}/></div><div><b>UNIFlow AI Guide</b><small><i/> Demo assistant · Not connected to live university data</small></div><button className="icon-btn" onClick={onClose}><X size={18}/></button></div><div className="assistant-messages">{messages.map((m,i)=><div className={`chat-bubble ${m.from}`} key={i}>{m.text}</div>)}</div><div className="suggestions"><button onClick={()=>setQuestion("What documents do I need?")}>Required documents</button><button onClick={()=>setQuestion("How do I track my application?")}>Track application</button></div><div className="chat-input"><input value={question} onChange={e=>setQuestion(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendQuestion()} placeholder="Ask an admission question..."/><button onClick={sendQuestion}><ArrowUpRight size={17}/></button></div></div>}
function answerFor(q) {const s=q.toLowerCase();if(s.includes("document"))return "The prototype checklist includes a high school certificate, national ID or passport, and a recent passport-size photo. Please confirm the official requirements with Red Sea University Admissions.";if(s.includes("track")||s.includes("status"))return "Open My Application to view your current status and admission journey. In this demo, updates are sample data; live status updates require the university backend.";if(s.includes("fee")||s.includes("pay"))return "Open Payments to view the illustrative fee summary. The amounts shown are placeholders, and no real payment can be made in this prototype.";if(s.includes("faculty")||s.includes("program"))return "The application form contains sample faculty options. Please confirm available programs and entry requirements with the university.";return "I can guide you through the demo portal. For official admission dates, fees, requirements, and decisions, please contact the Red Sea University Admissions Office.";}

export default App;
