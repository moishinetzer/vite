// App.js

import React, { useState } from 'react'

function App() {
  const [activeFAQ, setActiveFAQ] = useState(null)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      quote:
        'Punchpocket helped us boost repeat visits by 28% in our first month. We saw our monthly revenue jump as a direct result!',
      author: 'Mario, Owner of Mario’s Pizzeria',
    },
    {
      quote:
        'It’s so simple; our staff learned it in minutes. We’ve saved on printing costs and seen more loyal customers come back.',
      author: 'Jasmine, Salon Manager',
    },
    // Add more testimonials as needed
  ]

  // Carousel Effect for Testimonials
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1,
      )
    }, 5000) // Change testimonial every 5 seconds
    return () => clearInterval(timer)
  }, [testimonials.length])

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section
        className="bg-gradient-to-b from-[#744b98] to-white text-white py-20 px-5 text-center"
        id="hero"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-[#744b98] mb-4">
          Turn One-Time Shoppers Into Loyal Customers
        </h1>
        <p className="text-lg md:text-2xl mb-8">
          Experience a <em>30% increase in returning customers</em>—no extra
          signups needed. With{' '}
          <strong>Punchpocket’s signature purple advantage</strong> (#744b98),
          launching your digital loyalty program is simple, affordable, and
          hassle-free.
        </p>
        <a
          href="#"
          className="bg-[#744b98] hover:bg-[#5e3a7a] text-white font-semibold py-3 px-6 rounded-full transition duration-300"
        >
          Start Your Free Trial
        </a>
      </section>

      {/* Narrative/Storytelling Section */}
      <section className="py-16 px-5 bg-white" id="story">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center">
          {/* Placeholder for Image */}
          <div className="md:w-1/2 mb-8 md:mb-0">
            {/* Replace with actual image or illustration */}
            <img
              src="https://via.placeholder.com/400x300?text=Luna's+Coffee+House"
              alt="Luna's Coffee House"
              className="rounded-lg shadow-lg"
            />
          </div>
          <div className="md:w-1/2 md:pl-12">
            <h2 className="text-3xl font-bold text-[#744b98] mb-4">
              A Local Success Story
            </h2>
            <p className="text-lg mb-4">
              Meet Sarah, owner of <em>Luna’s Coffee House</em>. She used to
              juggle paper punch cards that customers often forgot or lost—until
              she discovered <strong>Punchpocket</strong>.{' '}
              <em>
                “We saw a 30% increase in repeat visits within just one month,”
              </em>{' '}
              Sarah explains. Customers loved the convenience of digital
              punches, and Sarah immediately noticed{' '}
              <em>consistent revenue growth</em> from loyal buyers returning
              more frequently.
            </p>
            <p className="text-lg">
              Beyond a clear boost in profits, Sarah also saved money on
              printing costs. If a simple switch could make this kind of
              difference for Luna’s Coffee House,{' '}
              <em>imagine what Punchpocket can do for your business.</em>
            </p>
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section
        className="py-16 px-5 bg-gradient-to-b from-white to-[#f9f9f9]"
        id="benefits"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[#744b98] mb-12">
            Maximizing Your ROI
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Benefit 1 */}
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition duration-300">
              <h3 className="text-xl font-semibold text-[#744b98] mb-2">
                No Extra Signups
              </h3>
              <p className="text-gray-700 mb-4">
                Your customers <em>already</em> use Punchpocket—no tedious forms
                or account creation.
              </p>
              <p className="text-green-600 font-medium">
                Result: Reduced friction translates into <em>faster sales</em>{' '}
                and <em>happier customers</em>.
              </p>
            </div>
            {/* Benefit 2 */}
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition duration-300">
              <h3 className="text-xl font-semibold text-[#744b98] mb-2">
                30% More Return Visits
              </h3>
              <p className="text-gray-700 mb-4">
                On average, <em>1 in 3 users</em> earns 3+ punches in their
                first month.
              </p>
              <p className="text-green-600 font-medium">
                Result: <em>Reliable repeat business</em> that boosts your
                revenue and often pays for itself in just a few{' '}
                <em>extra visits</em>.
              </p>
            </div>
            {/* Benefit 3 */}
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition duration-300">
              <h3 className="text-xl font-semibold text-[#744b98] mb-2">
                Unlimited & Cost-Effective
              </h3>
              <p className="text-gray-700 mb-4">
                Just <strong>£30/month</strong> with <em>no limits</em> on
                digital cards or features.
              </p>
              <p className="text-green-600 font-medium">
                Result: Often pays for itself in the <em>first week</em>, as
                even a handful of returning customers can <em>easily</em> cover
                the cost.
              </p>
            </div>
            {/* Benefit 4 */}
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition duration-300">
              <h3 className="text-xl font-semibold text-[#744b98] mb-2">
                Analytics & Growth
              </h3>
              <p className="text-gray-700 mb-4">
                Track loyalty metrics, customer engagement, and more.
              </p>
              <p className="text-green-600 font-medium">
                Result: Adjust strategies on the fly to <em>increase ROI</em>{' '}
                and <em>keep customers coming back</em>.
              </p>
            </div>
            {/* Benefit 5 */}
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition duration-300">
              <h3 className="text-xl font-semibold text-[#744b98] mb-2">
                Shared User Base
              </h3>
              <p className="text-gray-700 mb-4">
                Tap into our <em>growing community</em> of Punchpocket users.
              </p>
              <p className="text-green-600 font-medium">
                Result: Instantly reach <em>thousands</em> of potential
                customers already comfortable with Punchpocket’s “purple
                gradient” interface—<em>no extra marketing needed</em>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-5 bg-white" id="how-it-works">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[#744b98] mb-12">
            How It Works
          </h2>
          <div className="flex flex-col md:flex-row md:justify-between items-center">
            {/* Step 1 */}
            <div className="flex flex-col items-center mb-8 md:mb-0">
              {/* Placeholder for Icon */}
              <div className="bg-[#744b98] text-white rounded-full p-4 mb-4">
                {/* Replace with actual icon */}
                <span>📱</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">User App</h3>
              <p className="text-center">
                Customers <em>already</em> have Punchpocket—no new signup, no
                extra steps. At checkout, they simply scan or tap to earn a
                digital punch.
              </p>
            </div>
            {/* Step 2 */}
            <div className="flex flex-col items-center mb-8 md:mb-0">
              {/* Placeholder for Icon */}
              <div className="bg-[#744b98] text-white rounded-full p-4 mb-4">
                {/* Replace with actual icon */}
                <span>💻</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Cashier App</h3>
              <p className="text-center">
                Your team uses our <em>user-friendly</em> cashier app. Award
                punches by scanning a QR code or tapping the customer’s phone.
                Simple Onboarding: After a <em>quick 15-minute walkthrough</em>,
                your staff will be awarding digital punches in minutes.
              </p>
            </div>
          </div>
          {/* Optional Demo Video or Infographic */}
          <div className="mt-12 text-center">
            <h3 className="text-2xl font-semibold text-[#744b98] mb-4">
              Watch our 30-second demo below to see the Punchpocket app in
              action!
            </h3>
            {/* Placeholder for Video */}
            <div className="flex justify-center">
              <iframe
                width="560"
                height="315"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with actual demo video URL
                title="Punchpocket Demo"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full max-w-xl rounded-lg shadow-lg"
              ></iframe>
            </div>
            {/* Alternatively, an infographic can be placed here */}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        className="py-16 px-5 bg-gradient-to-b from-[#f9f9f9] to-white"
        id="pricing"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#744b98] mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg mb-6">
            <strong>£30/month</strong> –{' '}
            <em>unlimited cards, unlimited features, unlimited growth.</em>
          </p>
          <p className="text-lg mb-8">
            It’s the equivalent of <em>one lunch or one haircut</em> each month.
            By bringing in just a few extra loyal customers, you can recoup this
            cost <em>right away</em>. Many businesses find that{' '}
            <strong>Punchpocket</strong> pays for itself{' '}
            <em>in the first week</em>.
          </p>
          <a
            href="#"
            className="bg-[#744b98] hover:bg-[#5e3a7a] text-white font-semibold py-3 px-6 rounded-full transition duration-300"
          >
            Start Your Free Trial
          </a>
        </div>
      </section>

      {/* Social Proof / Testimonials Section */}
      <section className="py-16 px-5 bg-white" id="testimonials">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#744b98] mb-12">
            Trusted by Local Businesses Everywhere
          </h2>
          {/* Placeholder for Logo Carousel or List */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {/* Replace with actual logos */}
            <img
              src="https://via.placeholder.com/100x50?text=Business+1"
              alt="Business 1"
              className="h-12 object-contain"
            />
            <img
              src="https://via.placeholder.com/100x50?text=Business+2"
              alt="Business 2"
              className="h-12 object-contain"
            />
            <img
              src="https://via.placeholder.com/100x50?text=Business+3"
              alt="Business 3"
              className="h-12 object-contain"
            />
            {/* Add more logos as needed */}
          </div>
          {/* Testimonial Carousel */}
          <div className="max-w-2xl mx-auto">
            <blockquote className="text-xl italic text-gray-700 mb-4">
              “{testimonials[currentTestimonial].quote}”
            </blockquote>
            <p className="text-lg font-semibold text-[#744b98]">
              — {testimonials[currentTestimonial].author}
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        className="py-16 px-5 bg-gradient-to-b from-[#f9f9f9] to-white"
        id="faq"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[#744b98] mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {/* FAQ Item 1 */}
            <div>
              <button
                className="w-full flex justify-between items-center p-4 bg-white rounded-lg shadow focus:outline-none"
                onClick={() => setActiveFAQ(activeFAQ === 1 ? null : 1)}
              >
                <span>Is £30 really worth it?</span>
                <span>{activeFAQ === 1 ? '-' : '+'}</span>
              </button>
              {activeFAQ === 1 && (
                <div className="p-4 bg-white border-l-4 border-[#744b98]">
                  <p>
                    Absolutely.{' '}
                    <em>£30 is just one lunch or one haircut each month</em>—but
                    it keeps customers returning again and again. In many cases,
                    the monthly fee is covered by the{' '}
                    <em>additional revenue from a handful of extra visits</em>.
                  </p>
                </div>
              )}
            </div>
            {/* FAQ Item 2 */}
            <div>
              <button
                className="w-full flex justify-between items-center p-4 bg-white rounded-lg shadow focus:outline-none"
                onClick={() => setActiveFAQ(activeFAQ === 2 ? null : 2)}
              >
                <span>How long does it take to set up?</span>
                <span>{activeFAQ === 2 ? '-' : '+'}</span>
              </button>
              {activeFAQ === 2 && (
                <div className="p-4 bg-white border-l-4 border-[#744b98]">
                  <p>
                    Setup is straightforward—download our cashier app, and
                    you’re off to the races. We’ll guide you through a short,{' '}
                    <em>15-minute onboarding</em> to ensure your team is
                    comfortable.
                  </p>
                </div>
              )}
            </div>
            {/* FAQ Item 3 */}
            <div>
              <button
                className="w-full flex justify-between items-center p-4 bg-white rounded-lg shadow focus:outline-none"
                onClick={() => setActiveFAQ(activeFAQ === 3 ? null : 3)}
              >
                <span>
                  Do my customers need to create new accounts or sign up?
                </span>
                <span>{activeFAQ === 3 ? '-' : '+'}</span>
              </button>
              {activeFAQ === 3 && (
                <div className="p-4 bg-white border-l-4 border-[#744b98]">
                  <p>
                    <em>Nope!</em> They likely <em>already have</em>{' '}
                    Punchpocket. Even new customers can instantly join the
                    shared user base—<em>no tedious forms or emails needed</em>.
                  </p>
                </div>
              )}
            </div>
            {/* FAQ Item 4 */}
            <div>
              <button
                className="w-full flex justify-between items-center p-4 bg-white rounded-lg shadow focus:outline-none"
                onClick={() => setActiveFAQ(activeFAQ === 4 ? null : 4)}
              >
                <span>What happens after the free trial?</span>
                <span>{activeFAQ === 4 ? '-' : '+'}</span>
              </button>
              {activeFAQ === 4 && (
                <div className="p-4 bg-white border-l-4 border-[#744b98]">
                  <p>
                    You’re free to continue with our simple £30/month plan or
                    cancel at any time—
                    <em>no hidden fees, no long-term contracts</em>. We believe
                    our product speaks for itself.
                  </p>
                </div>
              )}
            </div>
            {/* FAQ Item 5 */}
            <div>
              <button
                className="w-full flex justify-between items-center p-4 bg-white rounded-lg shadow focus:outline-none"
                onClick={() => setActiveFAQ(activeFAQ === 5 ? null : 5)}
              >
                <span>Is my data secure?</span>
                <span>{activeFAQ === 5 ? '-' : '+'}</span>
              </button>
              {activeFAQ === 5 && (
                <div className="p-4 bg-white border-l-4 border-[#744b98]">
                  <p>
                    We take data security seriously. Your business and customer
                    information are protected at every step with
                    industry-standard safeguards.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section
        className="py-20 px-5 bg-[#744b98] text-white text-center"
        id="final-cta"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Boost Your Customer Loyalty & Revenue?
          </h2>
          <p className="text-lg mb-8">
            Join the countless small and medium-sized businesses thriving with{' '}
            <strong>Punchpocket</strong>. Enjoy{' '}
            <strong>immediate access</strong> to an existing user base,
            real-time analytics, and <em>unlimited</em> digital punch cards—all
            for just £30/month.
          </p>
          <a
            href="#"
            className="bg-white hover:bg-gray-200 text-[#744b98] font-semibold py-3 px-6 rounded-full transition duration-300"
          >
            Claim Your Free Trial Today
          </a>
          <p className="mt-6">
            Discover how{' '}
            <strong>Punchpocket’s signature purple advantage</strong> makes
            loyalty simple, powerful, and <em>profitable</em>. Your loyal
            customers are just a <em>punch</em> away!
          </p>
        </div>
      </section>

      {/* Footer (Optional) */}
      <footer className="py-6 px-5 bg-gray-100 text-center text-gray-600">
        &copy; {new Date().getFullYear()} Punchpocket. All rights reserved.
      </footer>
    </div>
  )
}

export default App
