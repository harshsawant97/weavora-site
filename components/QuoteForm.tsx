"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Loader2, CheckCircle2 } from "lucide-react";
import { contact, products } from "@/lib/content";

type FormState = {
  name: string;
  business: string;
  email: string;
  phone: string;
  city: string;
  businessType: string;
  quantity: string;
  product: string;
  branding: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  business: "",
  email: "",
  phone: "",
  city: "",
  businessType: "",
  quantity: "",
  product: "",
  branding: "",
  message: "",
};

type Status = "idle" | "submitting" | "success" | "error";

function validate(values: FormState) {
  const errors: Partial<Record<keyof FormState, string>> = {};

  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.business.trim()) errors.business = "Please enter your business name.";

  if (!values.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (!/^[+]?[\d\s-]{8,15}$/.test(values.phone)) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!values.city.trim()) errors.city = "Please enter your city.";

  if (values.quantity && !/^[\d,]+$/.test(values.quantity.trim())) {
    errors.quantity = "Please enter quantity as a number.";
  }

  return errors;
}

const inputCls =
  "w-full bg-transparent border-b border-forest/25 focus:border-forest py-3 font-sans text-sm placeholder:text-charcoal/40 outline-none transition-colors";
const labelCls = "font-sans text-xs uppercase tracking-widest text-earth/80 mb-2 block";

export default function QuoteForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const update = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setValues((v) => ({ ...v, [field]: e.target.value }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");

    try {
      if (contact.formEndpoint) {
        const res = await fetch(contact.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error("Request failed");
      } else {
        // Development fallback — no endpoint configured yet.
        console.info("[Weavora QuoteForm] NEXT_PUBLIC_FORM_ENDPOINT is not set. Submission:", values);
        await new Promise((r) => setTimeout(r, 600));
      }
      setStatus("success");
      setValues(initialState);
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-16 px-6"
      >
        <CheckCircle2 className="mx-auto text-forest" size={44} />
        <h3 className="mt-5 font-display text-2xl text-forest">Thank you.</h3>
        <p className="mt-2 font-sans text-charcoal/65 max-w-sm mx-auto">
          We&rsquo;ve received your enquiry and will get back to you shortly.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 font-sans text-xs uppercase tracking-widest text-earth link-underline"
        >
          Submit another enquiry
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      {!contact.formEndpoint && (
        <p className="font-sans text-xs text-terracotta/90 bg-terracotta/10 border border-terracotta/20 rounded-lg px-4 py-3">
          Dev mode: NEXT_PUBLIC_FORM_ENDPOINT isn&rsquo;t configured yet, so submissions are only
          logged to the browser console. See the README to connect a real endpoint before launch.
        </p>
      )}

      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-7">
        <div>
          <label className={labelCls} htmlFor="name">Name *</label>
          <input id="name" className={inputCls} value={values.name} onChange={update("name")} aria-invalid={!!errors.name} aria-describedby="name-err" />
          {errors.name && <p id="name-err" className="mt-1.5 text-xs text-terracotta">{errors.name}</p>}
        </div>
        <div>
          <label className={labelCls} htmlFor="business">Business Name *</label>
          <input id="business" className={inputCls} value={values.business} onChange={update("business")} aria-invalid={!!errors.business} />
          {errors.business && <p className="mt-1.5 text-xs text-terracotta">{errors.business}</p>}
        </div>
        <div>
          <label className={labelCls} htmlFor="email">Email *</label>
          <input id="email" type="email" className={inputCls} value={values.email} onChange={update("email")} aria-invalid={!!errors.email} />
          {errors.email && <p className="mt-1.5 text-xs text-terracotta">{errors.email}</p>}
        </div>
        <div>
          <label className={labelCls} htmlFor="phone">Phone *</label>
          <input id="phone" type="tel" className={inputCls} value={values.phone} onChange={update("phone")} aria-invalid={!!errors.phone} />
          {errors.phone && <p className="mt-1.5 text-xs text-terracotta">{errors.phone}</p>}
        </div>
        <div>
          <label className={labelCls} htmlFor="city">City *</label>
          <input id="city" className={inputCls} value={values.city} onChange={update("city")} aria-invalid={!!errors.city} />
          {errors.city && <p className="mt-1.5 text-xs text-terracotta">{errors.city}</p>}
        </div>
        <div>
          <label className={labelCls} htmlFor="businessType">Business Type</label>
          <input id="businessType" className={inputCls} placeholder="e.g. Boutique, Kirana store" value={values.businessType} onChange={update("businessType")} />
        </div>
        <div>
          <label className={labelCls} htmlFor="quantity">Required Quantity</label>
          <input id="quantity" className={inputCls} placeholder="e.g. 5000" value={values.quantity} onChange={update("quantity")} aria-invalid={!!errors.quantity} />
          {errors.quantity && <p className="mt-1.5 text-xs text-terracotta">{errors.quantity}</p>}
        </div>
        <div>
          <label className={labelCls} htmlFor="product">Preferred Product</label>
          <select id="product" className={inputCls} value={values.product} onChange={update("product")}>
            <option value="">Select a product</option>
            {products.map((p) => (
              <option key={p.id} value={p.name}>{p.name}</option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="branding">Custom Branding</label>
          <input id="branding" className={inputCls} placeholder="Do you need your logo printed?" value={values.branding} onChange={update("branding")} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="message">Message</label>
          <textarea id="message" rows={4} className={inputCls} value={values.message} onChange={update("message")} />
        </div>
      </div>

      {status === "error" && (
        <p className="font-sans text-sm text-terracotta">
          Something went wrong sending your enquiry. Please try again, or reach us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-forest text-ivory font-sans text-sm uppercase tracking-wide px-8 py-4 hover:bg-charcoal transition-colors duration-500 ease-organic disabled:opacity-60"
      >
        {status === "submitting" && <Loader2 className="animate-spin" size={16} />}
        Request a Quote
      </button>
    </form>
  );
}
