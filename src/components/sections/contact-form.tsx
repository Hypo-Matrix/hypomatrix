"use client";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import useContactForm from "@/hooks/use-contact-form";
import { RHFInputField, RHFTextareaField } from "@/lib/rhf";

const field = "h-12 rounded-lg border-input bg-card px-4 text-base md:text-base";

const ContactForm = () => {
  const { handleSubmit, isError, isSuccess, isLoading, options } =
    useContactForm();

  return (
    <Form {...options}>
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <RHFInputField
            name="name"
            label="Name"
            autoComplete="name"
            className={field}
          />
          <RHFInputField
            name="email"
            label="Email"
            type="email"
            autoComplete="email"
            className={field}
          />
        </div>
        <RHFInputField name="subject" label="Subject" className={field} />
        <RHFTextareaField
          name="message"
          label="Message"
          className="min-h-44 rounded-lg border-input bg-card px-4 py-3 text-base md:text-base"
        />
        <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
          {isLoading ? "Sending…" : "Send message"}
        </Button>

        <p role="status" className="min-h-6 text-center text-sm">
          {isError && (
            <span className="text-destructive">
              There was an error sending your message. Please try again.
            </span>
          )}
          {isSuccess && (
            <span className="text-emerald-400">
              Message sent successfully! Thank you for reaching out.
            </span>
          )}
        </p>
      </form>
    </Form>
  );
};

export default ContactForm;
