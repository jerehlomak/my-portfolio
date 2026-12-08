"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ContactPageData } from "@/sanity/lib/types";

type Values = { name: string; email: string; interest: string; message: string };

const fieldClass =
  "w-full rounded-2xl border-2 border-ink bg-white px-5 text-base outline-none focus-visible:ring-4 focus-visible:ring-sky/50 aria-invalid:border-destructive";

export function ContactForm({ copy }: { copy: ContactPageData["form"] }) {
  const interests = copy.interestOptions;
  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(2, copy.nameError),
        email: z.string().min(1, copy.emailRequiredError).email(copy.emailInvalidError),
        interest: z.string().refine((value) => interests.includes(value), copy.interestError),
        message: z.string().trim().min(10, copy.messageError),
      }),
    [copy, interests],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { interest: "" },
  });

  // TODO: send to a real endpoint (route handler + email provider) before launch.
  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    reset();
  };

  if (isSubmitSuccessful) {
    return (
      <div role="status" className="flex flex-col items-start gap-3 py-6">
        <span className="flex size-12 items-center justify-center rounded-full bg-pop-mint text-ink">
          <Check className="size-6" />
        </span>
        <h2 className="text-3xl font-extrabold">{copy.successTitle}</h2>
        <p>{copy.successBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <Field label={copy.nameLabel} id="contact-name" error={errors.name?.message}>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={cn(fieldClass, "h-14")}
          {...register("name")}
        />
      </Field>

      <Field label={copy.emailLabel} id="contact-email" error={errors.email?.message}>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className={cn(fieldClass, "h-14")}
          {...register("email")}
        />
      </Field>

      <Field label={copy.interestLabel} id="contact-interest" error={errors.interest?.message}>
        <select
          id="contact-interest"
          aria-invalid={!!errors.interest}
          aria-describedby={errors.interest ? "contact-interest-error" : undefined}
          className={cn(fieldClass, "h-14")}
          {...register("interest")}
        >
          <option value="" disabled>
            {copy.interestPlaceholder}
          </option>
          {interests.map((interest) => (
            <option key={interest} value={interest}>
              {interest}
            </option>
          ))}
        </select>
      </Field>

      <Field label={copy.messageLabel} id="contact-message" error={errors.message?.message}>
        <textarea
          id="contact-message"
          rows={5}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={cn(fieldClass, "resize-y py-4")}
          {...register("message")}
        />
      </Field>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="mt-1 h-16 w-full self-start rounded-full bg-pop-pink px-10 text-lg font-bold text-ink hover:bg-pop-pink/90 sm:w-auto"
      >
        {isSubmitting ? copy.sendingLabel : copy.submitLabel}
      </Button>
    </form>
  );
}

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
