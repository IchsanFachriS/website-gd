import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { Breadcrumb, PageHero } from "../_shared/PageShell";
import type { PageProps } from "../_shared/PageShell";
import { useLanguage } from "../../../i18n";

const EMAILJS_SERVICE_ID  = "service_92zc5jm";
const EMAILJS_TEMPLATE_ID = "template_bniplac";
const EMAILJS_PUBLIC_KEY  = "lKVPK-HKvvLkSP3JW";

interface FormState { from_name: string; from_email: string; subject: string; message: string; }
const INITIAL_FORM: FormState = { from_name: "", from_email: "", subject: "", message: "" };
type FieldErrors = Partial<Record<keyof FormState, string>>;
type SendStatus = "idle" | "sending" | "success" | "error";

function GoogleMapEmbed({ mapLabel }: { mapLabel: string }) {
  return (
    <div style={{ marginTop: "24px", position: "relative", overflow: "hidden", border: "1px solid var(--gray-200)", background: "var(--gray-100)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", background: "var(--navy)", borderBottom: "2px solid var(--orange)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="2" style={{ width: "16px", height: "16px", flexShrink: 0 }}>
            <path strokeLinecap="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span style={{ fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "rgba(255,255,255,.85)" }}>{mapLabel}</span>
        </div>
      </div>
      <iframe title="Lokasi Teknik Geodesi dan Geomatika ITB" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d993.5273325!2d107.6120229!3d-6.8903077!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e7c9e6514aa7%3A0xc410c08405a0eade!2sDepartment%20of%20Geodesy%20and%20Geomatics%20Engineering%20ITB!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid" width="100%" height="280" style={{ border: "none", display: "block", filter: "saturate(.85) contrast(1.05)" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
    </div>
  );
}

export function ContactPage({ onNavigate }: PageProps) {
  const { t } = useLanguage();
  const formRef                       = useRef<HTMLFormElement>(null);
  const [form, setForm]               = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus]           = useState<SendStatus>("idle");
  const [errorMsg, setErrorMsg]       = useState<string | null>(null);

  const ct = t("contact") as unknown as Record<string, unknown>;
  const fm = ct.form as Record<string, string>;
  const vl = ct.validation as Record<string, string>;

  function validate(f: FormState): FieldErrors {
    const e: FieldErrors = {};
    if (!f.from_name.trim())  e.from_name  = vl.nameRequired;
    if (!f.from_email.trim()) e.from_email = vl.emailRequired;
    else if (!/\S+@\S+\.\S+/.test(f.from_email)) e.from_email = vl.emailInvalid;
    if (!f.message.trim())    e.message    = vl.msgRequired;
    return e;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setFieldErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const errors = validate(form);
    if (Object.keys(errors).length > 0) { setFieldErrors(errors); return; }
    setStatus("sending"); setErrorMsg(null);
    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, { from_name: form.from_name, from_email: form.from_email, subject: form.subject || "(Tanpa Subjek)", message: form.message }, EMAILJS_PUBLIC_KEY);
      setStatus("success"); setForm(INITIAL_FORM);
    } catch (err) { console.error(err); setStatus("error"); setErrorMsg(fm.errorFallback); }
  };

  const handleReset = () => { setStatus("idle"); setForm(INITIAL_FORM); setFieldErrors({}); setErrorMsg(null); };

  return (
    <div>
      <Breadcrumb items={[{ label: ct.breadcrumb as string, page: "contact-us" }]} onNavigate={onNavigate} />
      <PageHero kicker={ct.kicker as string} title={ct.title as string} subtitle={ct.subtitle as string} />

      <section className="gd-contact">
        <div className="gd-container">
          <div className="gd-contact-layout">
            {/* Info */}
            <div className="gd-contact-info">
              <p className="gd-section-kicker">{ct.locationKicker as string}</p>
              <h2 className="gd-section-title">{ct.infoTitle as string}</h2>
              <div className="gd-section-divider" />
              <address className="gd-contact-address">
                <div className="gd-contact-row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path strokeLinecap="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  <div>{(ct.address as string).split("\n").map((line, i) => <span key={i}>{line}<br /></span>)}</div>
                </div>
                <div className="gd-contact-row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path strokeLinecap="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  <div><a href="tel:+62222530701">(022)-2530701</a><br /><a href="tel:+62222530702">(022)-2530702</a></div>
                </div>
                <div className="gd-contact-row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path strokeLinecap="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <a href="mailto:geodesigeomatikaitb@gmail.com">geodesigeomatikaitb@gmail.com</a>
                </div>
                <div className="gd-contact-row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path strokeLinecap="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <span>{ct.hours as string}</span>
                </div>
              </address>
              <GoogleMapEmbed mapLabel={ct.mapLabel as string} />
            </div>

            {/* Form */}
            <div className="gd-contact-form-wrap">
              {status === "success" ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "48px 24px", gap: "16px" }}>
                  <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "rgba(34,197,94,.12)", border: "2px solid rgba(34,197,94,.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: "32px", height: "32px" }}><path d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: 700, color: "var(--navy)" }}>{fm.successTitle}</h3>
                  <p style={{ fontSize: "15px", lineHeight: 1.7, color: "var(--gray-600)", maxWidth: "360px" }}>{fm.successBody}</p>
                  <button onClick={handleReset} className="gd-btn gd-btn--outline" style={{ marginTop: "8px" }}>{fm.sendAnother}</button>
                </div>
              ) : (
                <>
                  <h3 className="gd-form-title">{fm.title}</h3>
                  {status === "error" && errorMsg && (
                    <div style={{ display: "flex", gap: "10px", alignItems: "flex-start", background: "rgba(239,68,68,.08)", border: "1px solid rgba(239,68,68,.25)", borderLeft: "3px solid #ef4444", padding: "12px 16px", marginBottom: "20px" }}>
                      <svg viewBox="0 0 20 20" fill="#ef4444" style={{ width: "18px", height: "18px", flexShrink: 0, marginTop: "1px" }}><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                      <p style={{ fontSize: "14px", color: "#dc2626", lineHeight: 1.5 }}>{errorMsg}</p>
                    </div>
                  )}
                  <form ref={formRef} style={{ display: "contents" }}>
                    <div className="gd-form-row">
                      <div className="gd-form-group">
                        <label htmlFor="contact-name">{fm.name}</label>
                        <input type="text" id="contact-name" name="from_name" value={form.from_name} onChange={handleChange} placeholder={fm.namePlaceholder} style={fieldErrors.from_name ? { borderBottomColor: "#ef4444" } : undefined} />
                        {fieldErrors.from_name && <span style={{ fontSize: "12px", color: "#dc2626", marginTop: "4px" }}>{fieldErrors.from_name}</span>}
                      </div>
                      <div className="gd-form-group">
                        <label htmlFor="contact-email">{fm.email}</label>
                        <input type="email" id="contact-email" name="from_email" value={form.from_email} onChange={handleChange} placeholder={fm.emailPlaceholder} style={fieldErrors.from_email ? { borderBottomColor: "#ef4444" } : undefined} />
                        {fieldErrors.from_email && <span style={{ fontSize: "12px", color: "#dc2626", marginTop: "4px" }}>{fieldErrors.from_email}</span>}
                      </div>
                    </div>
                    <div className="gd-form-group">
                      <label htmlFor="contact-subject">{fm.subject}</label>
                      <input type="text" id="contact-subject" name="subject" value={form.subject} onChange={handleChange} placeholder={fm.subjectPlaceholder} />
                    </div>
                    <div className="gd-form-group">
                      <label htmlFor="contact-message">{fm.message}</label>
                      <textarea id="contact-message" name="message" rows={5} value={form.message} onChange={handleChange} placeholder={fm.messagePlaceholder} style={fieldErrors.message ? { borderBottomColor: "#ef4444" } : undefined} />
                      {fieldErrors.message && <span style={{ fontSize: "12px", color: "#dc2626", marginTop: "4px" }}>{fieldErrors.message}</span>}
                    </div>
                    <button onClick={handleSubmit} disabled={status === "sending"} className="gd-btn gd-btn--primary gd-btn--full" style={{ opacity: status === "sending" ? 0.7 : 1, cursor: status === "sending" ? "not-allowed" : "pointer" }}>
                      {status === "sending" ? (
                        <><svg viewBox="0 0 24 24" fill="none" style={{ width: "16px", height: "16px", animation: "gd-spin .8s linear infinite" }}><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity=".25" /><path d="M12 2a10 10 0 0110 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>{fm.sending}</>
                      ) : fm.submit}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      <style>{`@keyframes gd-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
