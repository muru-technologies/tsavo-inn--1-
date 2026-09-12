import React, { useState } from 'react';
import { HOTEL_INFO } from '../data/hotel';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Train, Car, Navigation } from 'lucide-react';
import { useSearchParams } from '../lib/router';

export const ContactPage: React.FC = () => {
  const searchParams = useSearchParams();
  const initialType = searchParams.get('type') || 'general';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(
    initialType === 'conference'
      ? 'Conference & Event Proposal'
      : initialType === 'transfer'
      ? 'SGR Train Transfer Inquiry'
      : 'General Inquiry'
  );
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 500);
  };

  return (
    <div className="bg-[#101914] text-[#E8DDC7] min-h-screen pt-24 sm:pt-28 pb-20">
      {/* Header Banner */}
      <section className="py-14 sm:py-20 bg-[#142019] border-b border-[#E8DDC7]/15">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-3">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#B68A52] font-semibold">
            GET IN TOUCH
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#E8DDC7] font-light">
            Contact & Directions
          </h1>
          <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/70 max-w-xl mx-auto font-light leading-relaxed">
            Our Mtito Andei front desk and reservations team are at your service 24 hours daily.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Direct Hotel Information */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#B68A52] block">
                LOCATION & ADDRESS
              </span>
              <h3 className="font-serif text-3xl text-[#E8DDC7] font-light">
                Tsavo Inn, Mtito Andei
              </h3>
              <p className="text-xs font-sans text-[#E8DDC7]/80 leading-relaxed font-light">
                Conveniently situated directly off the main A109 Nairobi–Mombasa corridor, at the entrance to Tsavo West National Park.
              </p>
            </div>

            {/* Direct Cards */}
            <div className="space-y-4 text-xs font-sans">
              <div className="bg-[#18251e] border border-[#E8DDC7]/15 p-5 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#B68A52] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#E8DDC7] text-sm block mb-1">Physical Location</strong>
                  <p className="text-[#E8DDC7]/80 leading-relaxed">
                    {HOTEL_INFO.contact.address}
                    <br />
                    Mtito Andei, Makueni County, Kenya
                  </p>
                  <span className="text-[11px] font-mono text-[#B68A52] mt-1 block">
                    GPS: {HOTEL_INFO.contact.coordinates.formatted}
                  </span>
                </div>
              </div>

              <div className="bg-[#18251e] border border-[#E8DDC7]/15 p-5 flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#B68A52] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#E8DDC7] text-sm block mb-1">Direct Telephone</strong>
                  <a
                    href={`tel:${HOTEL_INFO.contact.phone}`}
                    className="text-[#E8DDC7] text-sm font-serif font-semibold hover:text-[#B68A52] transition-colors"
                  >
                    {HOTEL_INFO.contact.phoneDisplay}
                  </a>
                  <span className="text-[11px] text-[#E8DDC7]/60 block mt-0.5">
                    WhatsApp & Phone · 24-Hour Front Desk
                  </span>
                </div>
              </div>

              <div className="bg-[#18251e] border border-[#E8DDC7]/15 p-5 flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#B68A52] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#E8DDC7] text-sm block mb-1">Electronic Mail</strong>
                  <a
                    href={`mailto:${HOTEL_INFO.contact.email}`}
                    className="text-[#E8DDC7] hover:text-[#B68A52] transition-colors"
                  >
                    {HOTEL_INFO.contact.email}
                  </a>
                  <span className="text-[11px] text-[#E8DDC7]/60 block mt-0.5">
                    For booking confirmations & corporate rate packages
                  </span>
                </div>
              </div>

              <div className="bg-[#18251e] border border-[#E8DDC7]/15 p-5 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#B68A52] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#E8DDC7] text-sm block mb-1">Reception & Security</strong>
                  <p className="text-[#E8DDC7]/80">
                    24 Hours / 7 Days a week front desk coverage and gated vehicle security.
                  </p>
                </div>
              </div>
            </div>

            {/* SGR Transfer Callout */}
            <div className="bg-[#142019] border border-[#B68A52]/40 p-5 space-y-2 text-xs font-sans">
              <div className="flex items-center gap-2 text-[#B68A52] font-semibold uppercase tracking-wider text-[11px]">
                <Train className="w-4 h-4" />
                <span>SGR Madaraka Express Station Transfers</span>
              </div>
              <p className="text-[#E8DDC7]/80 font-light leading-relaxed">
                Traveling on the SGR Madaraka Express train between Nairobi and Mombasa? We can arrange driver pick-up or drop-off directly at Mtito Andei railway station (5 minutes drive).
              </p>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#18251e] border border-[#E8DDC7]/20 p-8 sm:p-10 shadow-2xl">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#101914] border border-[#B68A52] text-[#B68A52] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-3xl text-[#E8DDC7] font-light">
                    Message Dispatched
                  </h3>
                  <p className="text-xs font-sans text-[#E8DDC7]/80 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[#E8DDC7]">{name}</strong>. Our front desk management team in Mtito Andei has received your note and will reply to <strong className="text-[#E8DDC7]">{email}</strong> shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="mt-4 px-6 py-2.5 bg-[#E8DDC7] text-[#101914] text-xs font-sans uppercase tracking-widest font-semibold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-[#E8DDC7]/15 pb-4">
                    <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#B68A52] block mb-1">
                      DIRECT COMMUNICATION
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#E8DDC7] font-light">
                      Send an Inquiry or Message
                    </h3>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="text-[11px] font-sans uppercase tracking-wider text-[#E8DDC7]/80 block mb-1.5"
                    >
                      Your Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Grace Wanjiru"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#101914] border border-[#E8DDC7]/20 text-[#E8DDC7] px-4 py-3 text-xs font-sans focus:outline-none focus:border-[#B68A52]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="text-[11px] font-sans uppercase tracking-wider text-[#E8DDC7]/80 block mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="grace@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#101914] border border-[#E8DDC7]/20 text-[#E8DDC7] px-4 py-3 text-xs font-sans focus:outline-none focus:border-[#B68A52]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="text-[11px] font-sans uppercase tracking-wider text-[#E8DDC7]/80 block mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="+254 7XX XXX XXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#101914] border border-[#E8DDC7]/20 text-[#E8DDC7] px-4 py-3 text-xs font-sans focus:outline-none focus:border-[#B68A52]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="text-[11px] font-sans uppercase tracking-wider text-[#E8DDC7]/80 block mb-1.5"
                    >
                      Inquiry Category
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-[#101914] border border-[#E8DDC7]/20 text-[#E8DDC7] px-4 py-3 text-xs font-sans focus:outline-none focus:border-[#B68A52]"
                    >
                      <option value="General Inquiry">General Hotel Inquiry</option>
                      <option value="Room Reservation Inquiry">Room Reservation Question</option>
                      <option value="Conference & Event Proposal">Conference & Meeting Hall Booking</option>
                      <option value="SGR Train Transfer Inquiry">SGR Madaraka Train Station Transfer</option>
                      <option value="Dining & Restaurant">Restaurant & Catering Reservation</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="text-[11px] font-sans uppercase tracking-wider text-[#E8DDC7]/80 block mb-1.5"
                    >
                      Message / Request Details *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      placeholder="Please let us know how we can assist your journey or event..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-[#101914] border border-[#E8DDC7]/20 text-[#E8DDC7] px-4 py-3 text-xs font-sans focus:outline-none focus:border-[#B68A52] resize-none"
                    />
                  </div>

                  <button
                    id="contact-submit-btn"
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-[#E8DDC7] hover:bg-[#B68A52] text-[#101914] hover:text-white font-sans text-xs uppercase tracking-[0.3em] font-semibold transition-all duration-300 border border-[#E8DDC7] shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{loading ? 'TRANSMITTING...' : 'DISPATCH INQUIRY'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Full-width Map Frame */}
        <div className="mt-16 bg-[#18251e] border border-[#E8DDC7]/20 h-[400px] overflow-hidden shadow-2xl relative">
          <iframe
            title="Tsavo Inn Location Map"
            src="https://maps.google.com/maps?q=-2.6911,38.1653&hl=en&z=14&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(90%)' }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  );
};
