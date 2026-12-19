"use client";
import { useState } from "react";

interface ContactForm {
    name: string;
    email: string;
    message: string;
}

export default function Contact() {
    const [formData, setFormData] = useState<ContactForm>({
        name: "",
        email: "",
        message: "",
    });

    const [status, setStatus] = useState<string>("");
    const [isLoading, setIsLoading] = useState(false);

    function handleChange(
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    }


async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
        !formData.name.trim() ||
        !formData.email.trim() ||
        !formData.message.trim()
    ) {
        setStatus("Please fill in all fields.");
        return;
    }

    try {
        setIsLoading(true);
        setStatus("");

        const response = await fetch("/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        });

        const result: {
            success: boolean;
            message: string;
        } = await response.json();

        if (!response.ok) {
            setStatus(result.message);
            return;
        }

        setStatus(result.message);

        setFormData({
            name: "",
            email: "",
            message: "",
        });

    } catch {
        setStatus("Something went wrong. Please try again.");
    } finally {
        setIsLoading(false);
    }
}


    return (
        <section
            id="contact"
            className="bg-[#09090b] px-6 py-24"
        >
            <div className="mx-auto max-w-7xl">

                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
                    Get In Touch
                </p>

                <h2 className="mb-5 text-4xl font-bold text-white md:text-5xl">
                    Let&apos;s <span className="text-violet-400">Connect.</span>
                </h2>

                <p className="mb-12 max-w-2xl leading-8 text-zinc-400">
                    Interested in working together or discussing an
                    opportunity? Send me a message.
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="max-w-2xl space-y-6"
                >
                    <div>
                        <label className="mb-2 block text-sm text-zinc-300">
                            Your Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            required
                            className="w-full rounded-lg border border-white/10 bg-zinc-900 px-4 py-3 text-white outline-none focus:border-violet-400"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-zinc-300">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                            className="w-full rounded-lg border border-white/10 bg-zinc-900 px-4 py-3 text-white outline-none focus:border-violet-400"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-zinc-300">
                            Message
                        </label>

                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Write your message..."
                            rows={5}
                            required
                            className="w-full rounded-lg border border-white/10 bg-zinc-900 px-4 py-3 text-white outline-none focus:border-violet-400"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="rounded-lg bg-violet-500 px-7 py-3 font-semibold text-white transition hover:bg-violet-600 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isLoading ? "Sending..." : "Send Message"}
                    </button>

                    {status && (
                        <p className="text-sm text-violet-400" role="status">
                            {status}
                        </p>
                    )}
                </form>
            </div>
        </section>
    );
}