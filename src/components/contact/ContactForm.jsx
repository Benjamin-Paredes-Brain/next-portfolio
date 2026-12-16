"use client";

import { useRef, Suspense, lazy, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import ReCAPTCHA from "react-google-recaptcha";
import * as Yup from "yup";
import Swal from "sweetalert2";
import emailjs from "@emailjs/browser";
const Meteors = lazy(() => import("./Meteors"));

const captchaSiteKey = process.env.NEXT_PUBLIC_CAPTCHA;
const emailService = process.env.NEXT_PUBLIC_EMAIL_SERVICE;
const emailTemplate = process.env.NEXT_PUBLIC_EMAIL_TEMPLATE;
const emailPublicKey = process.env.NEXT_PUBLIC_EMAIL_KEY;
const isConfigured = Boolean(captchaSiteKey && emailService && emailTemplate && emailPublicKey);

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [recaptchaValue, setRecaptchaValue] = useState("");
  const [recaptchaKey, setRecaptchaKey] = useState(1);
  const form = useRef();

  const sendEmail = async (_values, { resetForm }) => {
    if (!isConfigured) return;

    if (!recaptchaValue) {
      Swal.fire({
        title: "Error: Complete the captcha",
        icon: "error",
        confirmButtonText: "OK",
        allowOutsideClick: false,
      });
      return;
    }

    setLoading(true);

    try {
      await emailjs.sendForm(emailService, emailTemplate, form.current, emailPublicKey);

      Swal.fire({
        title: "Success",
        icon: "success",
        text: "Email sent successfully",
        confirmButtonText: "OK",
        allowOutsideClick: false,
      });
      resetForm();
      setRecaptchaValue("");
      setRecaptchaKey((prevKey) => prevKey + 1);
    } catch (error) {
      console.error("Failed to send email", error);

      Swal.fire({
        title: "Error",
        icon: "error",
        text: "Failed to send email",
        confirmButtonText: "OK",
        allowOutsideClick: false,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full mx-auto z-10">
      <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-customColor2 to-customColor6 transform scale-[0.80] rounded-full blur-3xl" />
      <div className="relative shadow-xl bg-customColor1 border border-customColor3 px-4 py-8 h-full overflow-hidden rounded-2xl flex flex-col justify-end items-start">
        <Formik
          initialValues={{
            name: "",
            email: "",
            message: "",
          }}
          validationSchema={Yup.object().shape({
            name: Yup.string().trim().required("Name is required"),
            email: Yup.string().trim()
              .email("Invalid email address")
              .required("Email is required"),
            message: Yup.string().trim()
              .required("Message is required")
              .min(10, "Message must be at least 10 characters"),
          })}
          onSubmit={sendEmail}
        >
          {({ errors, touched }) => (
            <Form
              ref={form}
              className="flex flex-col gap-4 text-customColor4 w-full"
            >
              <label htmlFor="name">Name:</label>
              <Field
                className="bg-transparent rounded-md border border-slate-800 p-4"
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                aria-invalid={Boolean(errors.name && touched.name)}
                aria-describedby={errors.name && touched.name ? "name-error" : undefined}
              />
              <ErrorMessage
                name="name"
                id="name-error"
                component="div"
                className="text-red-500"
              />

              <label htmlFor="email">Email:</label>
              <Field
                className="bg-transparent rounded-md border border-slate-800 p-4"
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email && touched.email)}
                aria-describedby={errors.email && touched.email ? "email-error" : undefined}
              />
              <ErrorMessage
                name="email"
                id="email-error"
                component="div"
                className="text-red-500"
              />

              <label htmlFor="message">Message:</label>
              <Field
                as="textarea"
                className="bg-transparent rounded-md border border-slate-800 p-4"
                id="message"
                name="message"
                aria-invalid={Boolean(errors.message && touched.message)}
                aria-describedby={errors.message && touched.message ? "message-error" : undefined}
                rows="4"
              />
              <ErrorMessage
                name="message"
                id="message-error"
                component="div"
                className="text-red-500"
              />

              {isConfigured ? (
                <ReCAPTCHA
                  key={recaptchaKey}
                  sitekey={captchaSiteKey}
                  onChange={(value) => setRecaptchaValue(value)}
                  onExpired={() => setRecaptchaValue("")}
                />
              ) : (
                <p id="contact-delivery-hint" className="text-sm text-customColor3">
                  The contact form is temporarily unavailable.
                </p>
              )}

              <button
                type="submit"
                className={`inline-flex h-12 animate-shimmer items-center justify-center rounded-md border border-slate-800 bg-transparent bg-[length:200%_100%] px-6 font-medium text-customColor4 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50 disabled:cursor-not-allowed`}
                disabled={!isConfigured || loading || !recaptchaValue}
                aria-describedby={isConfigured ? undefined : "contact-delivery-hint"}
              >
                {loading ? "Sending..." : "Send message"}
              </button>
            </Form>
          )}
        </Formik>
        <Suspense fallback={null}>
          <Meteors />
        </Suspense>
      </div>
    </div>
  );
}

export default ContactForm;
