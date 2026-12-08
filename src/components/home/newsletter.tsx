"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { CmsImage } from "@/components/site/cms-image";
import type { HomePageData } from "@/sanity/lib/types";

type Values = { email: string };

export function Newsletter({ data }: { data: HomePageData["newsletter"] }) {
  const schema = useMemo(
    () =>
      z.object({
        email: z.string().min(1, data.emailRequiredError).email(data.emailInvalidError),
      }),
    [data.emailRequiredError, data.emailInvalidError],
  );
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  // TODO: wire to a real mailing-list endpoint (e.g. a route handler or provider API).
  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    reset();
  };

  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-7xl">
        <div className="grid items-center gap-8 rounded-[2rem] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-9 w-2 rounded-full bg-pop-mint" />
              <h2 className="text-3xl font-extrabold lg:text-4xl">{data.heading}</h2>
            </div>
            <p className="mt-3">{data.body}</p>

            {isSubmitSuccessful ? (
              <p role="status" className="mt-6 flex items-center gap-2 font-bold">
                <Check className="size-5 text-pop-mint" /> {data.successMessage}
              </p>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 max-w-2xl">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    autoComplete="email"
                    placeholder={data.placeholder}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "newsletter-email-error" : undefined}
                    className="h-14 w-full rounded-full sm:flex-1 border-2 border-ink/80 bg-white px-6 outline-none focus-visible:ring-4 focus-visible:ring-sky/50 aria-invalid:border-destructive"
                    {...register("email")}
                  />
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-14 rounded-full bg-pop-pink px-8 text-base font-bold text-ink hover:bg-pop-pink/90"
                  >
                    {isSubmitting ? data.sendingLabel : data.buttonLabel}
                  </Button>
                </div>
                {errors.email && (
                  <p id="newsletter-email-error" role="alert" className="mt-2 pl-6 text-sm text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </form>
            )}
          </div>
          <div className="relative hidden h-44 w-64 overflow-hidden rounded-3xl bg-sky-pale lg:block">
            <CmsImage image={data.image} fallbackAlt="" width={600} />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
