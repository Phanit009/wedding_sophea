import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { KhmerOrnament } from './KhmerOrnament';
import { CheckCircle2, XCircle, Send, HeartHandshake } from 'lucide-react';

interface RSVPProps {
  guestName: string;
}

export const RSVP: React.FC<RSVPProps> = ({ guestName }) => {
  const [attending, setAttending] = useState<boolean | null>(null);
  const [name, setName] = useState(guestName !== "Our Dear Friend" ? guestName : "");
  const [guestCount, setGuestCount] = useState<number>(1);
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Check if user already submitted RSVP previously
    const savedRSVP = localStorage.getItem("wedding_rsvp_data");
    if (savedRSVP) {
      try {
        const parsed = JSON.parse(savedRSVP);
        if (parsed && parsed.submitted) {
          setSubmitted(true);
          setAttending(parsed.attending);
        }
      } catch (e) {
        console.error("Error reading RSVP local storage", e);
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const rsvpPayload = {
      guestName: name || guestName,
      attending,
      guestCount: attending ? guestCount : 0,
      phone,
      message,
      submittedAt: new Date().toISOString(),
      submitted: true,
    };

    // Save to LocalStorage (Architecture easily extensible to Firebase/Supabase API call)
    localStorage.setItem("wedding_rsvp_data", JSON.stringify(rsvpPayload));
    setSubmitted(true);

    if (attending) {
      // Trigger Golden Confetti Celebration!
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#B88A3B', '#DAB870', '#4B241F', '#FFF9EF'],
      });
    }
  };

  return (
    <section id="rsvp" className="py-20 md:py-28 bg-[#FFF9EF] paper-texture relative">
      <div className="container px-4">
        
        {/* Card max-width 700px centered */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="max-w-[700px] mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-[#B88A3B]/30 shadow-2xl relative"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <KhmerOrnament type="top-crown" />
            <h2 className="khmer-title text-3xl md:text-4xl text-[#4B241F] font-bold mb-1">
              ការឆ្លើយតបការអញ្ជើញ (RSVP)
            </h2>
            <p className="english-title text-xs md:text-sm tracking-[0.2em] text-[#B88A3B] uppercase font-semibold">
              WILL YOU ATTEND OUR WEDDING?
            </p>
          </div>

          {submitted ? (
            /* Success State */
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#F7EEDC] text-[#B88A3B] mx-auto flex items-center justify-center">
                <HeartHandshake className="w-8 h-8" />
              </div>
              
              <h3 className="khmer-title text-2xl text-[#4B241F] font-bold">
                {attending ? "សូមអរគុណសម្រាប់ការឆ្លើយតប!" : "សូមអរគុណសម្រាប់ការជូនពរ!"}
              </h3>

              <p className="khmer-body text-base text-[#6E5A53]">
                {attending
                  ? `យើងខ្ញុំទន្ទឹងរង់ចាំទទួលស្វាគមន៍ ${name || guestName} យ៉ាងកក់ក្តៅក្នុងថ្ងៃមង្គលការ!`
                  : `យើងខ្ញុំសូមថ្លែងអំណរគុណចំពោះពាក្យជូនពរ និងមេត្រីភាពរបស់ ${name || guestName}!`}
              </p>

              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 text-xs font-serif text-[#B88A3B] underline hover:text-[#4B241F] cursor-pointer"
              >
                កែប្រែការឆ្លើយតប &bull; Update Response
              </button>
            </div>
          ) : (
            /* RSVP Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Question: Will you attend? */}
              <div className="text-center mb-6">
                <p className="khmer-body text-base text-[#3A2924] font-medium mb-4">
                  តើលោកអ្នកអាចចូលរួមក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍បានដែរឬទេ?
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
                  <button
                    type="button"
                    onClick={() => setAttending(true)}
                    className={`flex items-center justify-center gap-2 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      attending === true
                        ? 'border-[#B88A3B] bg-[#F7EEDC] text-[#4B241F] shadow-md'
                        : 'border-gray-200 bg-white text-[#6E5A53] hover:border-[#DAB870]'
                    }`}
                  >
                    <CheckCircle2 className={`w-5 h-5 ${attending === true ? 'text-[#B88A3B]' : 'text-gray-400'}`} />
                    <span className="khmer-title text-sm font-bold">ចូលរួម &bull; Yes, I will attend</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAttending(false)}
                    className={`flex items-center justify-center gap-2 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      attending === false
                        ? 'border-[#4B241F] bg-[#4B241F] text-white shadow-md'
                        : 'border-gray-200 bg-white text-[#6E5A53] hover:border-[#4B241F]'
                    }`}
                  >
                    <XCircle className={`w-5 h-5 ${attending === false ? 'text-white' : 'text-gray-400'}`} />
                    <span className="khmer-title text-sm font-bold">មិនបានចូលរួម &bull; Sorry, I cannot</span>
                  </button>
                </div>
              </div>

              {attending !== null && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.4 }}
                  className="space-y-4 border-t border-[#B88A3B]/20 pt-6"
                >
                  {/* Name Field */}
                  <div>
                    <label className="khmer-title text-sm text-[#4B241F] block mb-1.5 font-semibold">
                      ឈ្មោះពេញ &bull; Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="ឧទាហរណ៍៖ សុខា / Sokha"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#B88A3B] focus:ring-2 focus:ring-[#B88A3B]/20 outline-none transition-all font-serif text-sm text-[#3A2924]"
                    />
                  </div>

                  {/* Number of Guests (Only if attending) */}
                  {attending && (
                    <div>
                      <label className="khmer-title text-sm text-[#4B241F] block mb-1.5 font-semibold">
                        ចំនួនភ្ញៀវចូលរួម &bull; Number of Guests
                      </label>
                      <select
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#B88A3B] focus:ring-2 focus:ring-[#B88A3B]/20 outline-none transition-all font-serif text-sm text-[#3A2924] bg-white"
                      >
                        <option value={1}>១ នាក់ &bull; 1 Person</option>
                        <option value={2}>២ នាក់ &bull; 2 Persons</option>
                        <option value={3}>៣ នាក់ &bull; 3 Persons</option>
                        <option value={4}>៤ នាក់ &bull; 4 Persons</option>
                      </select>
                    </div>
                  )}

                  {/* Phone Field */}
                  <div>
                    <label className="khmer-title text-sm text-[#4B241F] block mb-1.5 font-semibold">
                      លេខទូរស័ព្ទ &bull; Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="012 345 678"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#B88A3B] focus:ring-2 focus:ring-[#B88A3B]/20 outline-none transition-all font-serif text-sm text-[#3A2924]"
                    />
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="khmer-title text-sm text-[#4B241F] block mb-1.5 font-semibold">
                      សារពរជ័យ &bull; Best Wishes / Message
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="សូមជូនពរជ័យ សិរីសួស្តី ជ័យមង្គល..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#B88A3B] focus:ring-2 focus:ring-[#B88A3B]/20 outline-none transition-all font-serif text-sm text-[#3A2924]"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-gradient-to-r from-[#B88A3B] via-[#DAB870] to-[#B88A3B] text-[#291713] font-serif font-bold tracking-wider uppercase shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 mt-4"
                  >
                    <Send className="w-4 h-4" />
                    <span>ផ្ញើការឆ្លើយតប &bull; Submit RSVP</span>
                  </button>
                </motion.div>
              )}

            </form>
          )}

        </motion.div>

      </div>
    </section>
  );
};
