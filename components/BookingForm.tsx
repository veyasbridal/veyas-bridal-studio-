"use client";
import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";

const services = [
  "Clean up + face massage + face pack — ₹399", "De-tan + clean up — ₹499", "Fruit facial + threading — ₹449",
  "Golden facial + de-tan — ₹699", "Hydra facial — ₹2,499", "De-tan + facial — ₹499",
  "Any haircut — ₹199", "Hair spa — ₹499", "Haircut + blow dry — ₹399", "Waxing — ₹199 onwards",
  "Threading — price confirmed at studio", "Pedicure — ₹399", "Manicure — ₹299",
  "Party makeup — ₹1,499", "Reception makeup — ₹2,499", "Bridal makeup — ₹5,999 onwards", "Saree draping — ₹200"
];
const slots = ["10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM"];

export default function BookingForm() {
  const [service, setService] = useState(services[0]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");
  const [message, setMessage] = useState("");
  const minDate = useMemo(() => new Date().toLocaleDateString("en-CA", {timeZone:"Asia/Kolkata"}), []);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setStatus("loading"); setMessage("");
    try {
      const response = await fetch("/api/bookings", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({service,date,time,name,phone,email,notes}) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "We couldn't submit your booking. Please try again.");
      setStatus("success"); setMessage(data.message || "Your appointment request has been received.");
    } catch (error) {
      setStatus("error"); setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }
  if (status === "success") return <div className="booking-form success-panel"><CheckCircle2 size={42}/><p className="eyebrow">REQUEST RECEIVED</p><h3>Thank you, {name}.</h3><p>{message}</p><div className="confirmation-detail"><b>{service}</b><span>{date} · {time}</span><span>We'll contact you to confirm your appointment.</span></div><button className="button-dark" onClick={() => {setStatus("idle");setDate("");setTime("");setName("");setPhone("");setEmail("");setNotes("");}}>Book another appointment</button></div>;
  return <form className="booking-form" onSubmit={submit}>
    <div className="form-title"><span>01 / APPOINTMENT DETAILS</span><h3>Reserve your visit</h3><p>Fields marked * are required.</p></div>
    <label>Choose a service *<select required value={service} onChange={e=>setService(e.target.value)}>{services.map(s=><option key={s}>{s}</option>)}</select></label>
    <div className="form-two"><label>Preferred date *<input required type="date" min={minDate} value={date} onChange={e=>setDate(e.target.value)}/></label><label>Preferred time *<select required value={time} onChange={e=>setTime(e.target.value)}><option value="">Choose a time</option>{slots.map(s=><option key={s}>{s}</option>)}</select></label></div>
    <div className="form-divider"><span>02 / YOUR DETAILS</span></div>
    <label>Your name *<input required minLength={2} maxLength={80} value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your full name"/></label>
    <div className="form-two"><label>Mobile number *<input required type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number" value={phone} onChange={e=>setPhone(e.target.value.replace(/\D/g,"").slice(0,10))} placeholder="10-digit number"/></label><label>Email address *<input required type="email" maxLength={120} value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label></div>
    <label>Anything we should know? <textarea rows={3} maxLength={500} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Optional notes or requests"/></label>
    <div className="pay-note"><span>PAYMENT AT STUDIO</span><b>No online payment required.</b></div>
    {status==="error" && <p className="form-error" role="alert">{message}</p>}
    <button className="button-dark submit-button" disabled={status==="loading"}>{status==="loading" ? <><LoaderCircle className="spin"/> Sending request...</> : <>Request appointment <ArrowRight size={16}/></>}</button>
    <p className="form-footnote">Your appointment is a request until our studio confirms the time. We'll email you with the next steps.</p>
  </form>;
}
