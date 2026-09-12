import React, { useState } from 'react';
import { User, Mail, Phone, Users, MessageSquare, AlertCircle } from 'lucide-react';
import { GuestDetails } from '../lib/booking';

interface BookingFormProps {
  initialGuests?: number;
  maxGuests?: number;
  onSubmit: (details: GuestDetails) => void;
  loading?: boolean;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  initialGuests = 2,
  maxGuests = 4,
  onSubmit,
  loading = false,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState(initialGuests);
  const [specialRequests, setSpecialRequests] = useState('');

  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    phone?: string;
  }>({});

  const validate = () => {
    const errs: typeof errors = {};
    if (!fullName.trim()) {
      errs.fullName = 'Please enter your full name.';
    } else if (fullName.trim().length < 3) {
      errs.fullName = 'Name must be at least 3 characters.';
    }

    if (!email.trim()) {
      errs.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please provide a valid email address.';
    }

    if (!phone.trim()) {
      errs.phone = 'Please enter your contact phone number.';
    } else if (phone.trim().length < 7) {
      errs.phone = 'Please provide a complete phone number.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        guests,
        specialRequests: specialRequests.trim(),
      });
    }
  };

  return (
    <form
      id="guest-booking-form"
      onSubmit={handleSubmit}
      className="bg-[#18251e] border border-[#E8DDC7]/20 p-6 sm:p-8 shadow-2xl space-y-6"
    >
      <div className="border-b border-[#E8DDC7]/15 pb-4">
        <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#B68A52] block mb-1">
          STEP 2 OF 3
        </span>
        <h3 className="font-serif text-2xl text-[#E8DDC7] font-light">
          Primary Guest Information
        </h3>
        <p className="font-sans text-xs text-[#E8DDC7]/70 mt-1">
          Your booking confirmation and stay details will be dispatched immediately to these credentials.
        </p>
      </div>

      <div className="space-y-4">
        {/* Full Name */}
        <div>
          <label
            htmlFor="guest-fullname"
            className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/80 flex items-center gap-1.5 mb-1.5"
          >
            <User className="w-3.5 h-3.5 text-[#B68A52]" />
            <span>Full Name *</span>
          </label>
          <input
            id="guest-fullname"
            type="text"
            required
            placeholder="e.g. David Mwangi"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={`w-full bg-[#101914] border ${
              errors.fullName ? 'border-red-400' : 'border-[#E8DDC7]/20'
            } text-[#E8DDC7] px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#B68A52] transition-colors placeholder:text-[#E8DDC7]/30`}
          />
          {errors.fullName && (
            <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        {/* Email & Phone Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="guest-email"
              className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/80 flex items-center gap-1.5 mb-1.5"
            >
              <Mail className="w-3.5 h-3.5 text-[#B68A52]" />
              <span>Email Address *</span>
            </label>
            <input
              id="guest-email"
              type="email"
              required
              placeholder="david@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full bg-[#101914] border ${
                errors.email ? 'border-red-400' : 'border-[#E8DDC7]/20'
              } text-[#E8DDC7] px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#B68A52] transition-colors placeholder:text-[#E8DDC7]/30`}
            />
            {errors.email && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="guest-phone"
              className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/80 flex items-center gap-1.5 mb-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#B68A52]" />
              <span>Phone / WhatsApp *</span>
            </label>
            <input
              id="guest-phone"
              type="tel"
              required
              placeholder="+254 712 345 678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={`w-full bg-[#101914] border ${
                errors.phone ? 'border-red-400' : 'border-[#E8DDC7]/20'
              } text-[#E8DDC7] px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#B68A52] transition-colors placeholder:text-[#E8DDC7]/30`}
            />
            {errors.phone && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>
        </div>

        {/* Guests Count */}
        <div>
          <label
            htmlFor="guest-count"
            className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/80 flex items-center gap-1.5 mb-1.5"
          >
            <Users className="w-3.5 h-3.5 text-[#B68A52]" />
            <span>Number of Guests in this Room</span>
          </label>
          <select
            id="guest-count"
            value={guests}
            onChange={(e) => setGuests(parseInt(e.target.value))}
            className="w-full bg-[#101914] border border-[#E8DDC7]/20 text-[#E8DDC7] px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#B68A52]"
          >
            {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
        </div>

        {/* Special Requests */}
        <div>
          <label
            htmlFor="guest-special-requests"
            className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/80 flex items-center gap-1.5 mb-1.5"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#B68A52]" />
            <span>Special Requests or Arrival Notes (Optional)</span>
          </label>
          <textarea
            id="guest-special-requests"
            rows={3}
            placeholder="e.g. Estimated arrival time, dietary preferences, SGR train transfer request at Mtito Andei..."
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
            className="w-full bg-[#101914] border border-[#E8DDC7]/20 text-[#E8DDC7] px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#B68A52] transition-colors placeholder:text-[#E8DDC7]/30 resize-none"
          />
        </div>
      </div>

      <div className="pt-2">
        <button
          id="submit-guest-details"
          type="submit"
          disabled={loading}
          className="w-full py-4 bg-[#E8DDC7] hover:bg-[#B68A52] text-[#101914] hover:text-white font-sans text-xs uppercase tracking-[0.3em] font-semibold transition-all duration-300 border border-[#E8DDC7] shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {loading ? (
            <span>PROCESSING...</span>
          ) : (
            <span>PROCEED TO REVIEW & CONFIRM</span>
          )}
        </button>
      </div>
    </form>
  );
};
