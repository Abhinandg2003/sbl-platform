import PageHeader from "../components/common/PageHeader";

export default function PrivacyPolicy() {
  return (
    <div className="w-full  bg-[rgb(var(--bg))]">
      {/* HERO */}
      <section className="relative overflow-hidden min-h-[110vh] sm:min-h-[90vh] md:min-h-[110vh]">


        <img
          className="absolute inset-0 h-full w-full object-cover"
          src="/images/gallery/building why us.jpg"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/0" />

        {/* Optional: Extra dark overlay for readability */}

        {/* Bottom fade overlay (video fades into page bg) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 sm:h-56 bg-gradient-to-b from-transparent to-[rgb(var(--bg))]" />



        <div className="relative z-10 max-w-7xl mt-7 md:mt-10 lg:mt-10 mx-auto px-6 pt-50 pb-16 ">
          <h1 className=" text-center  mt-0 text-5xl md:text-6xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-white text-shadow-lg text-shadow-black/5 ">
            Your Privacy
            <span className="text-[rgb(var(--color-secondary))] "> Matters</span>{" "} <br />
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

      <section className="py-20">
        <div className="sm:mt-0 md:mt-7 pb-10">
          <div className="pt-10 pb-0 md:pb-15 max-w-7xl mx-auto px-6 border border-[rgb(var(--text))]/20 rounded-sm">
            <h2 className="mt-5 text-4xl md:text-5xl font-bold tracking-tight text-[rgb(var(--text))] text-center">
              Privacy Policy
            </h2>

            <p className="mt-4 text-[rgb(var(--text))] leading-relaxed text-center pb-10 text-md">
              This Privacy Policy explains how Unity Heights Constructions
              collects, uses, and protects your information when you visit our
              website.
            </p>

            <div className="mt-10 space-y-8">
              <div>
                <h3 className="font-semibold text-[rgb(var(--text))] pl-10">
                  1. Information we collect
                </h3>
                <p className="mt-2 text-[rgb(var(--text))]/75 pl-10 leading-relaxed">
                  We may collect basic details such as your name, phone number,
                  email address, and message when you contact us through the
                  website.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[rgb(var(--text))] pl-10">
                  2. How we use your information
                </h3>
                <p className="mt-2 text-[rgb(var(--text))]/75 pl-10 leading-relaxed">
                  We use your information to respond to enquiries, provide
                  service updates, and improve our website experience.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[rgb(var(--text))] pl-10">
                  3. Data protection
                </h3>
                <p className="mt-2 text-[rgb(var(--text))]/75 pl-10 leading-relaxed">
                  We take reasonable measures to protect your information. We do
                  not sell or share your personal data with third parties unless
                  required by law.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[rgb(var(--text))] pl-10">
                  4. Cookies
                </h3>
                <p className="mt-2 text-[rgb(var(--text))]/75 pl-10 leading-relaxed">
                  Our website may use cookies to improve performance and user
                  experience. You can disable cookies in your browser settings.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[rgb(var(--text))] pl-10">
                  5. Contact
                </h3>
                <p className="mt-2 text-[rgb(var(--text))]/75 pl-10 leading-relaxed">
                  If you have any questions about this Privacy Policy, you can
                  contact Unity Heights Constructions.
                </p>
              </div>
            </div>

            <p className="mt-10 text-sm text-[rgb(var(--text))]/50 pl-10">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
