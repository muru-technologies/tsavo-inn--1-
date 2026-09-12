import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Calendar, Users, Briefcase } from 'lucide-react';

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EventModal: React.FC<EventModalProps> = ({ isOpen, onClose }) => {
  const [eventType, setEventType] = useState('Executive Retreat');
  const [attendees, setAttendees] = useState('25');
  const [preferredDate, setPreferredDate] = useState('2026-10-15');
  const [contactName, setContactName] = useState('');
  const [contactOrg, setContactOrg] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#101914]/90 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.35 }}
          className="relative w-full max-w-2xl bg-[#171513] border border-[#B68A52]/40 shadow-2xl p-6 sm:p-10 text-[#E8DDC7] my-8"
        >
          <button
            id="close-event-modal"
            onClick={onClose}
            className="absolute top-6 right-6 text-[#E8DDC7]/60 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6 stroke-[1.5]" />
          </button>

          {!submitted ? (
            <div>
              <div className="border-b border-[#E8DDC7]/15 pb-6 mb-8">
                <span className="text-[10px] uppercase font-sans tracking-[0.35em] text-[#B68A52] block mb-1">
                  CONFERENCE & RETREAT INQUIRY
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl uppercase tracking-[0.08em] text-[#E8DDC7]">
                  PLAN YOUR GATHERING
                </h3>
                <p className="font-sans text-xs text-[#E8DDC7]/70 mt-2 font-light">
                  Tailored corporate retreats, executive summits, and celebratory occasions in Mtito Andei.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-sans tracking-wider text-[#B68A52]">
                      Event Nature
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full bg-[#101914] border border-[#E8DDC7]/20 p-3 text-xs text-[#E8DDC7] focus:border-[#B68A52] focus:outline-none"
                    >
                      <option>Executive Leadership Retreat</option>
                      <option>Strategic Planning Conference</option>
                      <option>Conservation & Research Forum</option>
                      <option>Private Family Milestone</option>
                      <option>Intimate Wedding Celebration</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-sans tracking-wider text-[#B68A52]">
                      Estimated Delegates / Guests
                    </label>
                    <input
                      type="text"
                      value={attendees}
                      onChange={(e) => setAttendees(e.target.value)}
                      placeholder="e.g. 15 to 40"
                      className="w-full bg-[#101914] border border-[#E8DDC7]/20 p-3 text-xs text-[#E8DDC7] focus:border-[#B68A52] focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-sans tracking-wider text-[#B68A52]">
                      Target Date
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-[#101914] border border-[#E8DDC7]/20 p-3 text-xs text-[#E8DDC7] focus:border-[#B68A52] focus:outline-none"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-sans tracking-wider text-[#B68A52]">
                      Organization / Entity
                    </label>
                    <input
                      type="text"
                      value={contactOrg}
                      onChange={(e) => setContactOrg(e.target.value)}
                      placeholder="Company or Family Name"
                      className="w-full bg-[#101914] border border-[#E8DDC7]/20 p-3 text-xs text-[#E8DDC7] focus:border-[#B68A52] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-sans tracking-wider text-[#B68A52]">
                      Lead Organizer Name
                    </label>
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full bg-[#101914] border border-[#E8DDC7]/20 p-3 text-xs text-[#E8DDC7] focus:border-[#B68A52] focus:outline-none"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-sans tracking-wider text-[#B68A52]">
                      Direct Email
                    </label>
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="organizer@domain.com"
                      className="w-full bg-[#101914] border border-[#E8DDC7]/20 p-3 text-xs text-[#E8DDC7] focus:border-[#B68A52] focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-sans tracking-wider text-[#B68A52]">
                    Audio-Visual, Dietary, or Expedition Requests
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Specific requests for projection, breakout sessions, bush banquets, or park access..."
                    className="w-full bg-[#101914] border border-[#E8DDC7]/20 p-3 text-xs text-[#E8DDC7] focus:border-[#B68A52] focus:outline-none"
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    id="submit-event-proposal"
                    className="w-full font-sans text-xs uppercase tracking-[0.3em] font-medium text-[#101914] bg-[#E8DDC7] hover:bg-[#B68A52] hover:text-white py-4 transition-all duration-300 border border-[#E8DDC7]"
                  >
                    SUBMIT GATHERING REQUEST →
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="text-center py-8 space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#B68A52]/20 border border-[#B68A52] mx-auto flex items-center justify-center text-[#B68A52]">
                <Check className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#B68A52]">
                  PROPOSAL REQUEST LOGGED
                </span>
                <h3 className="font-serif text-3xl text-[#E8DDC7]">
                  We Look Forward to Hosting You
                </h3>
                <p className="font-sans text-xs text-[#E8DDC7]/80 max-w-md mx-auto leading-relaxed">
                  Our event coordinator will review requirements for your {eventType} ({attendees} guests) around {preferredDate} and contact {contactEmail}.
                </p>
              </div>

              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="font-sans text-xs uppercase tracking-[0.2em] bg-[#B68A52] text-white px-8 py-3 border border-[#B68A52]"
              >
                Close
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
