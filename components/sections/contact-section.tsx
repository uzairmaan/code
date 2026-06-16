'use client'

import React, { useState } from 'react'

const info = [
  { label: 'Call', value: '+1 (800) 555-1234', href: 'tel:+18005551234' },
  { label: 'Email', value: 'dispatch@freightflow.com', href: 'mailto:dispatch@freightflow.com' },
  { label: 'Hours', value: '24/7 — a person, not a queue', href: null },
]

const nextSteps = [
  'A real dispatcher reads your note.',
  'We call you back — usually the same day.',
  'No pressure. We tell you straight if we’re the right fit.',
]

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    await new Promise((r) => setTimeout(r, 900))
    setStatus('sent')
    setTimeout(() => {
      setForm({ name: '', email: '', message: '' })
      setStatus('idle')
    }, 3500)
  }

  return (
    <section id="contact" className="bg-gray-50 px-4 py-28 lg:px-8">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-14 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">Get in touch</p>
          <h2 className="mt-3 font-clash text-4xl font-bold md:text-5xl">Talk to a real dispatcher.</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            No call centers, no runaround. A real person who knows freight — available 24/7.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold" htmlFor="cf-name">Name</label>
              <input
                id="cf-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-amber focus:outline-none"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold" htmlFor="cf-email">Email or phone</label>
              <input
                id="cf-email"
                type="text"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-amber focus:outline-none"
                placeholder="Best way to reach you"
                required
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold" htmlFor="cf-message">What do you run?</label>
              <textarea
                id="cf-message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={5}
                className="w-full resize-none rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-amber focus:outline-none"
                placeholder="Your truck, your lanes, and where you run."
                required
              />
            </div>
            <button
              type="submit"
              disabled={status !== 'idle'}
              className="w-full rounded-full bg-ink px-6 py-3 font-medium text-white transition-colors hover:bg-ink-dark disabled:opacity-70"
            >
              {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Message sent ✓' : 'Talk to a dispatcher'}
            </button>
          </form>

          {/* Info + what happens next */}
          <div className="space-y-5">
            {info.map((item) => {
              const inner = (
                <>
                  <p className="text-sm text-gray-500">{item.label}</p>
                  <p className="mt-1 text-lg font-bold text-ink">{item.value}</p>
                </>
              )
              return item.href ? (
                <a key={item.label} href={item.href} className="block rounded-xl border border-gray-200 bg-white p-6 transition-colors hover:border-amber/50">
                  {inner}
                </a>
              ) : (
                <div key={item.label} className="rounded-xl border border-gray-200 bg-white p-6">{inner}</div>
              )
            })}

            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-500">What happens next</p>
              <ol className="space-y-3">
                {nextSteps.map((s, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-700">
                    <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-ink text-xs font-bold text-white">{i + 1}</span>
                    <span className="leading-relaxed">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
