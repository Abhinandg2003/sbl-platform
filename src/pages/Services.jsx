import PageHeader from "../components/common/PageHeader";
import SectionTitle from "../components/common/SectionTitle";
import { services } from "../data/siteData";
import { useState,useEffect } from "react";
import Button from "../components/common/Button";
import toast from "react-hot-toast";
import ServicesShowcase from "../components/layout/ServicesShowcase";

import {
  Home,
  Building2,
  Wrench,
  Paintbrush,
  ShieldCheck,
  ClipboardList,
  Hammer,
  Sparkles,
  Users,
} from "lucide-react";

const serviceIcons = {
  "Residential Construction": Home,
  "Commercial Construction": Building2,
  "Turnkey Projects": ClipboardList,
  "Renovation & Remodeling": Wrench,
  "Interior & Finishing Works": Paintbrush,
  "Project Consultation": ShieldCheck,
};


const faqs = [
  {
    q: "What type of projects do you handle?",
    a: "We specialize in premium residential and commercial construction, including turnkey projects from planning to final handover.",
  },
  {
    q: "Do you provide turnkey construction services?",
    a: "Yes. We manage the complete project end-to-end, including materials, skilled labor, supervision, and timely delivery.",
  },
  {
    q: "How do you ensure quality and safety?",
    a: "We follow strict quality checks, use reliable materials, and ensure safe site practices at every stage of construction.",
  },
  {
    q: "Can I customize the design as per my needs?",
    a: "Absolutely. We work closely with you to match your vision, budget, and functional requirements with transparent planning.",
  },
  {
    q: "What makes Unity Heights Constructions different from others?",
    a: "Our focus on premium-quality materials, transparent pricing, strict safety standards, and single-point accountability sets us apart. We combine professional management with hands-on supervision to deliver reliable, long-lasting results.",
  },
  {
    q: "How can I get a quote or start a project?",
    a: "Just click “Get in Touch” and share your requirements. We’ll schedule a call or site visit and provide a clear, detailed estimate.",
  },
];

function FAQItem({ item, isOpen, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="w-full text-left rounded-sm border border-[rgb(var(--text))]/20 bg-[rgb(var(--bg))]/40 p-5 transition hover:bg-[rgb(var(--text))]/5"
    >
      <div className="flex items-center justify-between gap-4">
        <h4 className="text-base sm:text-lg font-semibold text-[rgb(var(--text))]">
          {item.q}
        </h4>

        <span
          className={`text-xl text-[rgb(var(--text))]/70 transition-transform ${isOpen ? "rotate-90" : "rotate-0"
            }`}
        >
          ›
        </span>
      </div>

      {isOpen && (
        <p className="mt-3 text-sm sm:text-base text-[rgb(var(--text))]/75 leading-relaxed max-w-3xl">
          {item.a}
        </p>
      )}
    </button>
  );
}
export default function Services() {
  const [showSuccess, setShowSuccess] = useState(false);



   const [submittedOnce, setSubmittedOnce] = useState(false);






  const [form, setForm] = useState({
  name: "",
  email: "",
  phone: "",
  details: "",
});

const [errors, setErrors] = useState({});

function validate(values) {
  const newErrors = {};

  if (!values.name.trim()) newErrors.name = "Please enter your name.";

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) newErrors.email = "Please enter your email.";
  else if (!emailRegex.test(values.email))
    newErrors.email = "Please enter a valid email address.";

  const phoneDigits = values.phone.replace(/\D/g, "");
  if (!values.phone.trim()) newErrors.phone = "Please enter your phone number.";
  else if (phoneDigits.length !== 10)
    newErrors.phone = "Phone number must be exactly 10 digits.";

  if (!values.details.trim())
    newErrors.details = "Please enter project details.";
  else if (values.details.trim().length < 10)
    newErrors.details = "Project details must be at least 10 characters.";

  return newErrors;
}

function handleChange(e) {
  const { name, value } = e.target;

  setForm((prev) => ({
    ...prev,
    [name]: name === "phone" ? value.replace(/[^\d]/g, "") : value,
  }));

  setErrors((prev) => ({
    ...prev,
    [name]: undefined,
  }));
}

async function onSubmit(e) {
  e.preventDefault();

  const newErrors = validate(form);
  setErrors(newErrors);

  if (Object.keys(newErrors).length > 0) {
    toast.error("Please fix the form errors");
    return;
  }

  setSubmittedOnce(true);
  toast.loading("Submitting...", { id: "consultation-toast" });

  try {
    const res = await fetch("https://formsubmit.co/ajax/abhinandgangadharan17@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (data.success === "true") {
  toast.success("Request submitted successfully", {
    id: "consultation-toast",
  });

  setForm({
    name: "",
    email: "",
    phone: "",
    details: "",
  });

  setShowSuccess(true);

  setTimeout(() => {
    setShowSuccess(false);
  }, 5000); 
    } else {
      throw new Error("Submission failed");
    }
  } catch (err) {
    toast.error("Something went wrong. Try again", {
      id: "consultation-toast",
    });
  }

  setSubmittedOnce(false);
}









  const [openIndex, setOpenIndex] = useState(null);


  const scrollToConsultation = () => {
  const section = document.getElementById("consultation");
  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};



  return (
    <div className="w-full  bg-[rgb(var(--bg))]">
      {/* HERO */}
      <section className="relative overflow-hidden min-h-[110vh] sm:min-h-[90vh] md:min-h-[110vh] mb-20">


        <img
          className="absolute inset-0 h-full w-full object-cover"
          src="/images/gallery/services 4.jpg"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/0" />

        {/* Optional: Extra dark overlay for readability */}

        {/* Bottom fade overlay (video fades into page bg) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 sm:h-56 bg-gradient-to-b from-transparent to-[rgb(var(--bg))]" />



        <div className="relative z-10 max-w-7xl mt-7 md:mt-10 lg:mt-10 mx-auto px-6 pt-50 pb-16 ">
          <h1 className=" text-center  mt-0 text-5xl md:text-6xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-white text-shadow-lg text-shadow-black/5 ">
            Services that
            <span className="text-[rgb(var(--color-secondary))] "> deliver</span>{" "} <br />
            <span>premium spaces.</span>{" "}
          </h1>

          {/* <p className="mt-6 sm:text-md md:text-lg font-semibold text-[rgb(var(--text))]/80 max-w-3xl leading-relaxed">
            Unity Heights Constructions delivers premium residential and
            commercial spaces with precision and care. We specialize in turnkey
            projects, combining quality, skilled workmanship, and timely
            delivery to create safe, lasting, and thoughtfully built structures.
            <br />
            <br />
            Trust, transparency, and excellence guide every project we undertake
          </p> */}

          <div className="mt-10 flex pb-10  lg:pb-30 flex-col sm:flex-row gap-4">
            {/* <Button variant="primary" onClick={scrollToConsultation}>
  Get in Touch →
</Button> */}
          </div>
        </div>
      </section>




      <ServicesShowcase/>

      {/* ABOUT + STANDARDS + WHY CHOOSE (same as Strengths style) */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 space-y-14">
          {/* Block 1: About Us */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>

              <h3 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-[rgb(var(--text))]">
                Premium residential & commercial construction — built to last.
              </h3>

              <p className="mt-5 text-[rgb(var(--text))]/75 leading-relaxed text-md">
                Unity Heights Constructions delivers premium residential and commercial
                spaces with precision and care. We specialize in turnkey projects —
                combining quality materials, skilled workmanship, and timely delivery
                to create safe, lasting, and thoughtfully built structures.
              </p>

              <p className="mt-4 text-[rgb(var(--text))]/75 leading-relaxed text-md">
                Trust, transparency, and excellence guide every project we undertake.
              </p>

            </div>

            <div className="relative">
              <div className="overflow-hidden ">
                <img
                  src="/images/service 1 comp.jpg"
                  alt="Premium construction services"
                  className="w-full h-[320px] md:h-[380px] object-cover"
                />
              </div>

            </div>
          </div>

          {/* Block 2: Quality & Safety Standards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className=" overflow-hidden ">
                <img
                  src="/images/service2.jpg"
                  alt="Quality and safety standards"
                  className="w-full h-[320px] md:h-[380px] object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">

              <h3 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-[rgb(var(--text))]">
  Quality & safety standards we never compromise on.
</h3>

<p className="mt-5 text-[rgb(var(--text))]/75 leading-relaxed text-md">
  Quality and safety remain central to every project we undertake. Our
  processes are designed to ensure strength, durability, and peace of mind.
</p>

              <ul className="mt-6 space-y-3 text-[rgb(var(--text))]/75">
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[rgb(var(--color-primary))]" />
                  • IS-standard approved construction materials
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[rgb(var(--color-primary))]" />
                  • Regular quality checks at every stage of execution
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[rgb(var(--color-primary))]" />
                  • Strict safety practices for workforce and site operations
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[rgb(var(--color-primary))]" />
                  • Full adherence to approved drawings and technical
                  specifications
                </li>
              </ul>
            </div>
          </div>

          {/* Block 3: Why Choose */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>

<h3 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-[rgb(var(--text))]">
  Company overview & core strengths.
</h3>

<p className="mt-5 text-[rgb(var(--text))]/75 leading-relaxed text-md">
  Unity Heights Constructions is a professionally managed construction firm
  specializing in high-quality residential and commercial developments.
  With a strong emphasis on precision, reliability, and refined execution,
  we deliver spaces that balance aesthetics, functionality, and long-term value.
</p>


<ul className="mt-6 space-y-3 text-[rgb(var(--text))]/75">
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[rgb(var(--color-primary))]" />
                  • Single-point responsibility
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[rgb(var(--color-primary))]" />
                  • Clear communication
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[rgb(var(--color-primary))]" />
                  • Attention to detail
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[rgb(var(--color-primary))]" />
                  • Post-completion support
                </li>
              </ul>

            </div>

            <div className="relative">
              <div className=" overflow-hidden">
                <img
                  src="/images/service3 comp.jpg"
                  alt="Construction execution and finishing"
                  className="w-full h-[320px] md:h-[380px] object-cover"
                />
              </div>
            </div>
          </div>

        

          {/* Experience & Expertise */}
          {/* <div className="rounded-3xl border border-[rgb(var(--text))]/20 bg-[rgb(var(--bg))]/40 p-8 sm:p-10 shadow-sm">
            <p className="text-sm font-semibold tracking-wide text-[rgb(var(--color-primary))]">
              Experience & Expertise
            </p>

            <h3 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight text-[rgb(var(--text))]">
              Delivered by experienced teams & trusted vendors.
            </h3>

            <p className="mt-4 text-[rgb(var(--text))]/75 text-lg leading-relaxed">
              Backed by years of industry experience, our team has successfully
              delivered a wide range of residential and commercial projects. Our
              expertise in contract-based execution, combined with a strong
              network of trusted vendors and suppliers, ensures consistent
              quality and efficient project delivery.
            </p>
          </div> */}
        </div>
      </section>



     {/* FAQ SECTION (NEW) */}
           <section className="py-10 pb-40">
             <div className="max-w-7xl mx-auto px-6">
               <SectionTitle
                 title="Frequently Asked Questions"
                 subtitle="Quick answers to common questions about our construction process and services."
               />
     
               {/*
                                  IMPORTANT:
                                  - We DO NOT use columns-2 (masonry) because it causes jumping
                                  - We DO NOT use grid for FAQ items because it causes row gaps
                                  - We manually split items into 2 columns for perfect stable layout
                                */}
     
               <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
     
                 {/* LEFT COLUMN */}
                 <div className="flex flex-col gap-5">
                   {faqs
                     .map((item, index) => ({ item, index }))
                     .filter(({ index }) => index % 2 === 0)
                     .map(({ item, index }) => (
                       <FAQItem
                         key={item.q}
                         item={item}
                         isOpen={openIndex === index}
                         onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                       />
                     ))}
                 </div>
     
                 {/* RIGHT COLUMN */}
                 <div className="flex flex-col gap-5">
                   {faqs
                     .map((item, index) => ({ item, index }))
                     .filter(({ index }) => index % 2 === 1)
                     .map(({ item, index }) => (
                       <FAQItem
                         key={item.q}
                         item={item}
                         isOpen={openIndex === index}
                         onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                       />
                     ))}
                 </div>
     
               </div>
             </div>
           </section>
     

      
            {/* CONSULTATION FORM SECTION */}
                  <section className="pb-40">
                    <div className="max-w-7xl mx-auto px-6" id="consultation">
                      <div className="rounded-sm border border-[rgb(var(--text))]/20 bg-[rgb(var(--bg))]/40 p-8 sm:p-10 shadow-sm">
                        <h3 className="text-3xl font-semibold tracking-tight text-[rgb(var(--text))]">
                          Request a Project Consultation
                        </h3>
                        <p className="mt-3 text-[rgb(var(--text-dark))] text-md">
                          Share your details and project requirements — we’ll get back to you shortly.
                        </p>
            
            
            
                        <form
  onSubmit={onSubmit}
  className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6"
>
  <input type="hidden" name="_captcha" value="false" />
  <input type="hidden" name="_template" value="table" />
                          {/* IMPORTANT: replace YOUR_FORM_ID here too */}
            
                          {/* Name */}
                          <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-[rgb(var(--text))]">
                              Name
                            </label>
                            <input
                              name="name"
                              value={form.name}
                              onChange={handleChange}
                              placeholder="Your full name"
                              className={`rounded-sm border px-4 py-3 bg-[rgb(var(--bg))]/60 text-[rgb(var(--text))] outline-none transition
                                                           ${errors.name ? "border-red-500/60" : "border-[rgb(var(--text))]/20"}
                                                           focus:border-[rgb(var(--color-primary))]/70`}
                            />
                            {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                          </div>
            
                          {/* Email */}
                          <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-[rgb(var(--text))]">
                              Email
                            </label>
                            <input
                              name="email"
                              value={form.email}
                              onChange={handleChange}
                              placeholder="example@gmail.com"
                              className={`rounded-sm border px-4 py-3 bg-[rgb(var(--bg))]/60 text-[rgb(var(--text))] outline-none transition
                                                           ${errors.email ? "border-red-500/60" : "border-[rgb(var(--text))]/20"}
                                                           focus:border-[rgb(var(--color-primary))]/70`}
                            />
                            {errors.email && (
                              <p className="text-sm text-red-500">{errors.email}</p>
                            )}
                          </div>
            
                          {/* Phone */}
                          <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-[rgb(var(--text))]">
                              Phone Number
                            </label>
                            <input
                              name="phone"
                              value={form.phone}
                              onChange={handleChange}
                              placeholder="10 digit phone number"
                              maxLength={10}
                              className={`rounded-sm border px-4 py-3 bg-[rgb(var(--bg))]/60 text-[rgb(var(--text))] outline-none transition
                                                           ${errors.phone ? "border-red-500/60" : "border-[rgb(var(--text))]/20"}
                                                           focus:border-[rgb(var(--color-primary))]/70`}
                            />
                            {errors.phone && (
                              <p className="text-sm text-red-500">{errors.phone}</p>
                            )}
                          </div>
            
                          {/* Project Details */}
                          <div className="flex flex-col gap-2 lg:col-span-2">
                            <label className="text-sm font-medium text-[rgb(var(--text))]">
                              Project Details
                            </label>
                            <textarea
                              name="details"
                              value={form.details}
                              onChange={handleChange}
                              placeholder="Tell us about your project (location, budget range, size, timeline...)"
                              rows={5}
                              className={`rounded-sm border px-4 py-3 
                                               bg-[rgb(var(--bg))]/60 text-[rgb(var(--text))] 
                                               placeholder:text-black/40
                                               outline-none transition resize-none
                                               ${errors.details ? "border-red-500/60" : "border-[rgb(var(--text))]/20"}
                                               focus:border-[rgb(var(--color-primary))]/70`}
                            />
                            {errors.details ? (
                              <p className="text-sm text-red-500">{errors.details}</p>
                            ) : (
                              <p className="text-sm text-[rgb(var(--text))]/50">
                                Minimum 10 characters
                              </p>
                            )}
                          </div>
            
                          {/* Submit */}
                          <div className="lg:col-span-2 flex flex-col gap-3 items-start">

            
            
                            <Button  
  variant="primary"
  disabled={submittedOnce}
>
  {submittedOnce ? "Submitting..." : "Submit Request"}
</Button>


{showSuccess && (
  <p className="text-sm font-medium text-green-600">
    Your message has been sent successfully. We’ll contact you shortly.
  </p>
)}
            
                            <p className="text-sm text-[rgb(var(--text))]/60 mt-2 sm:mt-3">
                              We respect your privacy. Your details are used only for contacting you.
                            </p>

                            

                          </div>
                        </form>
                      </div>
                    </div>
                  </section>





    </div>
  );
}
