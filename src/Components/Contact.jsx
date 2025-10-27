import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    time: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "First name is required";
    if (!form.lastName.trim()) e.lastName = "Last name is required";
    if (!form.email) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.phone) e.phone = "Phone is required";
    else if (!/^\+?[0-9\-\s]{7,20}$/.test(form.phone)) e.phone = "Enter a valid phone number";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Password must be at least 6 characters";
    if (!form.time) e.time = "Please select a preferred time";
    return e;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const eobj = validate();
    setErrors(eobj);
    if (Object.keys(eobj).length === 0) {
      // In a real app you'd send this to a server
      console.log("Contact form submitted", form);
      setSubmitted(true);
      // reset after a moment
      setTimeout(() => {
        setForm({ firstName: "", lastName: "", email: "", phone: "", password: "", time: "" });
        setSubmitted(false);
      }, 2500);
    }
  }

  function fillSample() {
    setForm({
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      phone: "+1234567890",
      password: "password123",
      time: "14:30",
    });
    setErrors({});
  }

  return (
    // Use the global #contact styles (dark radial theme from index.css)
    <section id="contact" className="relative z-30" aria-labelledby="contact-heading">
      <div className="content container mx-auto">
        <h2 id="contact-heading">Contact Us</h2>
        <p className="lead">Enter your details and preferred time — we'll get back to you.</p>

        <div className="contact-card relative z-20 mx-auto w-full max-w-3xl bg-black bg-opacity-60 rounded-2xl p-6">
          <form className="contact-form flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col text-white">
                <span className="text-sm opacity-80 mb-1">First name</span>
                <input
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  placeholder="First name"
                  className="p-3 rounded-md bg-white/5 border border-white/10 text-white"
                />
                {errors.firstName && <div className="text-red-400 text-sm mt-1">{errors.firstName}</div>}
              </label>

              <label className="flex flex-col text-white">
                <span className="text-sm opacity-80 mb-1">Last name</span>
                <input
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  placeholder="Last name"
                  className="p-3 rounded-md bg-white/5 border border-white/10 text-white"
                />
                {errors.lastName && <div className="text-red-400 text-sm mt-1">{errors.lastName}</div>}
              </label>
            </div>

            <label className="flex flex-col text-white">
              <span className="text-sm opacity-80 mb-1">Email</span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="p-3 rounded-md bg-white/5 border border-white/10 text-white"
              />
              {errors.email && <div className="text-red-400 text-sm mt-1">{errors.email}</div>}
            </label>

            <label className="flex flex-col text-white">
              <span className="text-sm opacity-80 mb-1">Phone</span>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="+1 555 555 5555"
                className="p-3 rounded-md bg-white/5 border border-white/10 text-white"
              />
              {errors.phone && <div className="text-red-400 text-sm mt-1">{errors.phone}</div>}
            </label>

            <label className="flex flex-col text-white">
              <span className="text-sm opacity-80 mb-1">Password</span>
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="At least 6 characters"
                className="p-3 rounded-md bg-white/5 border border-white/10 text-white"
              />
              {errors.password && <div className="text-red-400 text-sm mt-1">{errors.password}</div>}
            </label>

            <label className="flex flex-col text-white">
              <span className="text-sm opacity-80 mb-1">Preferred time</span>
              <input
                name="time"
                type="time"
                value={form.time}
                onChange={handleChange}
                className="p-3 rounded-md bg-white/5 border border-white/10 text-white"
              />
              {errors.time && <div className="text-red-400 text-sm mt-1">{errors.time}</div>}
            </label>

            <div className="flex flex-wrap gap-3 items-center mt-2">
              <button type="submit" className="px-4 py-2 rounded-md bg-yellow-300 text-black font-medium">Send</button>
              <button type="button" onClick={fillSample} className="px-4 py-2 rounded-md bg-white/10 text-white">Fill sample</button>
              {submitted && <div className="text-green-400 ml-2">Thanks — we received your request.</div>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
