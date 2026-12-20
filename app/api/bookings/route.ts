import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

export const runtime = "nodejs";

const required = ["NEXT_PUBLIC_SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY", "RESEND_API_KEY", "BOOKING_FROM_EMAIL"] as const;

export async function POST(request: Request) {
  try {
    for (const key of required) if (!process.env[key]) return NextResponse.json({error:"Online booking is not configured yet. Please contact the studio directly at 8428364037."},{status:503});
    const body = await request.json();
    const {service,date,time,name,phone,email,notes} = body ?? {};
    if (![service,date,time,name,phone,email].every(v => typeof v === "string" && v.trim())) return NextResponse.json({error:"Please complete all required fields."},{status:400});
    if (name.length > 80 || email.length > 120 || notes?.length > 500) return NextResponse.json({error:"One or more fields are too long."},{status:400});
    if (!/^[6-9]\d{9}$/.test(phone)) return NextResponse.json({error:"Please enter a valid 10-digit Indian mobile number."},{status:400});
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({error:"Please enter a valid email address."},{status:400});
    const dateObj = new Date(`${date}T00:00:00+05:30`);
    const today = new Date(new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Kolkata"})+"T00:00:00+05:30");
    if (Number.isNaN(dateObj.getTime()) || dateObj < today) return NextResponse.json({error:"Please choose today or a future date."},{status:400});
    const allowedTimes = ["10:00 AM","11:00 AM","12:00 PM","01:00 PM","02:00 PM","03:00 PM","04:00 PM","05:00 PM","06:00 PM"];
    if (!allowedTimes.includes(time)) return NextResponse.json({error:"Please select one of the available time options."},{status:400});

    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
    const {data,error} = await supabase.from("appointments").insert({
      service: service.trim(), appointment_date: date, time_slot: time,
      customer_name: name.trim(), phone, email: email.trim().toLowerCase(),
      notes: typeof notes === "string" ? notes.trim() : "", status:"pending"
    }).select("id").single();
    if (error) {
      if (error.code === "23505") return NextResponse.json({error:"Sorry, that time has just been requested by someone else. Please choose another time."},{status:409});
      console.error("Supabase booking error:", error);
      return NextResponse.json({error:"We couldn't save your appointment. Please try again or call the studio."},{status:500});
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const from = process.env.BOOKING_FROM_EMAIL!;
    const studioEmail = process.env.STUDIO_NOTIFICATION_EMAIL;
    const safe = (s: string) => s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));
    const details = `<p><b>Service:</b> ${safe(service)}</p><p><b>Date:</b> ${safe(date)}</p><p><b>Time:</b> ${safe(time)}</p><p><b>Name:</b> ${safe(name)}</p><p><b>Phone:</b> ${safe(phone)}</p><p><b>Email:</b> ${safe(email)}</p><p><b>Notes:</b> ${safe(notes || "—")}</p>`;
    const customerMail = await resend.emails.send({from,to:email.trim(),subject:"We received your Veyas Bridal Studio appointment request",html:`<div style="font-family:Arial,sans-serif;color:#493b37;line-height:1.7"><h2 style="color:#9c6268">Veyas Bridal Studio</h2><p>Hi ${safe(name)},</p><p>Thank you for choosing us. We have received your appointment request. Your time is not confirmed until our studio contacts you.</p>${details}<p>Payment can be made at the studio. For help, call 8428364037.</p><p>With care,<br/>Veyas Bridal Studio · Salem</p></div>`});
    if (customerMail.error) console.error("Customer email error:", customerMail.error);
    if (studioEmail) {
      const studioMail = await resend.emails.send({from,to:studioEmail,subject:`New appointment request: ${name} — ${date} ${time}`,html:`<h2>New appointment request</h2>${details}<p>Booking ID: ${data.id}</p>`});
      if (studioMail.error) console.error("Studio email error:", studioMail.error);
    }
    return NextResponse.json({message:"Your request has been saved. Please check your email for the acknowledgement. The studio will contact you to confirm the appointment.",bookingId:data.id});
  } catch (error) {
    console.error("Booking API error:", error);
    return NextResponse.json({error:"Something went wrong. Please try again later."},{status:500});
  }
}
