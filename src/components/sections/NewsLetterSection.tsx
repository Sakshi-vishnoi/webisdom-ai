"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, CheckCircle, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (email) {
      setIsSubscribed(true);

      toast({
        title: "Successfully subscribed!",
        description:
          "You'll be the first to know about our upcoming launches.",
      });

      setEmail("");
    }
  };

  if (isSubscribed) {
    return (
      <section className="relative overflow-hidden py-20 sm:py-24">
        {/* Background glow */}
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="mx-auto max-w-2xl overflow-hidden border border-blue-100/80 bg-white/90 shadow-[0_20px_70px_rgba(15,23,42,0.08)] backdrop-blur-xl">
            <CardContent className="px-6 py-12 text-center sm:px-12 sm:py-14">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 ring-1 ring-blue-200/60">
                <CheckCircle className="h-8 w-8 text-blue-600" />
              </div>

              <h3 className="mb-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                You're All Set!
              </h3>

              <p className="mx-auto max-w-lg text-sm leading-7 text-slate-500 sm:text-base">
                Thank you for joining our waitlist. We'll keep you updated
                about our upcoming Fintech and Healthcare AI solutions.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute right-[8%] top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="mx-auto max-w-4xl overflow-hidden border border-slate-200/80 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
          <CardContent className="relative px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            {/* Top accent */}
            <div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600" />

            <div className="mx-auto max-w-2xl text-center">
              {/* Icon */}
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 shadow-lg shadow-blue-600/20">
                <Mail className="h-7 w-7 text-white" />
              </div>

              {/* Heading */}
              <h3 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                Stay Updated on Our{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
                  Latest AI Solutions
                </span>
              </h3>

              {/* Description */}
              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
                Be the first to know when our Fintech and Healthcare AI
                products launch. Join our exclusive waitlist for early access
                and product updates.
              </p>

              {/* Form */}
              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
              >
                <div className="relative flex-1">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12 rounded-xl border-slate-200 bg-slate-50/80 px-4 text-sm text-slate-900 shadow-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                <Button
                  type="submit"
                  className="h-12 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-6 font-semibold text-white shadow-md shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg hover:shadow-blue-600/25"
                >
                  Join Waitlist
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>

              {/* Benefits */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                {[
                  "Fintech AI Solutions",
                  "Healthcare AI Platform",
                  "Exclusive Updates",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs font-medium text-slate-500"
                  >
                    <CheckCircle className="h-4 w-4 text-blue-500" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Privacy note */}
              <p className="mt-6 text-[11px] text-slate-400">
                No spam. Just meaningful product updates and early access.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default NewsletterSection;
