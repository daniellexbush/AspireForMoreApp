import { useState, useEffect } from 'react';
import { ArrowLeft, Calendar as CalendarIcon, Clock, User, Check, ChevronLeft, ChevronRight } from 'lucide-react';

interface AppointmentsProps {
  onBack: () => void;
}

export function Appointments({ onBack }: AppointmentsProps) {
  const [step, setStep] = useState<'type' | 'date' | 'time' | 'details' | 'confirmed'>('type');
  const [selectedType, setSelectedType] = useState<'15min' | '60min' | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedPerson, setSelectedPerson] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [currentMonth, setCurrentMonth] = useState(new Date());

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const appointmentTypes = [
    {
      id: '15min' as const,
      name: '15-Minute Consultation',
      duration: '15 minutes',
      price: 'FREE',
      description: 'Quick chat to discuss your goals, ask questions, or get guidance on your next steps.',
      features: [
        'Introduction & goal setting',
        'Quick advice or guidance',
        'Community resource recommendations',
        'Next steps planning'
      ],
      color: 'from-green-400 to-emerald-500'
    },
    {
      id: '60min' as const,
      name: '1-Hour Deep Dive',
      duration: '60 minutes',
      price: 'TBC',
      description: 'In-depth session for comprehensive support, strategy planning, or detailed mentorship.',
      features: [
        'Comprehensive goal analysis',
        'Personalized action plan',
        'Detailed strategy session',
        'Follow-up resources & support'
      ],
      color: 'from-[#330E0B] to-pink-500'
    }
  ];

  const teamMembers = [
    { id: 'founder1', name: 'Sarah Johnson', role: 'Co-Founder', expertise: 'Business Strategy & Growth' },
    { id: 'founder2', name: 'Emma Williams', role: 'Co-Founder', expertise: 'Wellness & Mindset' },
    { id: 'mentor1', name: 'Lisa Chen', role: 'Community Mentor', expertise: 'Career Development' },
    { id: 'mentor2', name: 'Rachel Brown', role: 'Community Mentor', expertise: 'Financial Wellness' }
  ];

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM'
  ];

  // Calendar helpers
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    // Add empty slots for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    // Add days of month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }
    return days;
  };

  const isDateAvailable = (date: Date | null) => {
    if (!date) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date >= today;
  };

  const isSameDay = (date1: Date | null, date2: Date | null) => {
    if (!date1 || !date2) return false;
    return date1.toDateString() === date2.toDateString();
  };

  const formatDate = (date: Date | null) => {
    if (!date) return '';
    return date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const handleBooking = () => {
    // In production, this would send booking request to backend
    console.log('Booking:', {
      type: selectedType,
      date: selectedDate,
      time: selectedTime,
      person: selectedPerson,
      name,
      email,
      notes
    });
    setStep('confirmed');
  };

  if (step === 'confirmed') {
    return (
      <div className="pb-20 bg-gray-50 relative min-h-screen">
        <div className="flex items-center justify-center min-h-screen p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Appointment Requested!</h2>
            <p className="text-gray-600 mb-6">
              We've received your appointment request. You'll receive a confirmation email at <span className="font-semibold">{email}</span> within 24 hours.
            </p>
            <div className="bg-[#faf7f7] rounded-lg p-4 mb-6 text-left">
              <h3 className="font-semibold mb-2">Appointment Details</h3>
              <div className="space-y-2 text-sm text-gray-700">
                <p><span className="font-medium">Type:</span> {appointmentTypes.find(t => t.id === selectedType)?.name}</p>
                <p><span className="font-medium">Date:</span> {formatDate(selectedDate)}</p>
                <p><span className="font-medium">Time:</span> {selectedTime}</p>
                <p><span className="font-medium">With:</span> {teamMembers.find(m => m.id === selectedPerson)?.name}</p>
              </div>
            </div>
            <button
              onClick={onBack}
              className="w-full bg-[#330E0B] text-white py-3 rounded-full font-semibold hover:bg-[#4a1410] transition-colors"
            >
              Back to Profile
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20 bg-gray-50 relative min-h-screen">
      {/* Header */}
      <div className="bg-white sticky top-0 z-20 border-b border-gray-100">
        <div className="px-4 py-4">
          <button onClick={step === 'type' ? onBack : () => setStep(step === 'date' ? 'type' : step === 'time' ? 'date' : step === 'details' ? 'time' : 'type')} className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>
        </div>
        <div className="px-4 pb-4">
          <h1 className="text-2xl font-bold">Book an Appointment</h1>
          <p className="text-sm text-gray-600 mt-1">
            {step === 'type' && 'Choose your appointment type'}
            {step === 'date' && 'Select a date'}
            {step === 'time' && 'Choose your preferred time'}
            {step === 'details' && 'Complete your booking'}
          </p>
        </div>

        {/* Progress Steps */}
        <div className="px-4 pb-4">
          <div className="flex items-center justify-between max-w-md mx-auto">
            {['Type', 'Date', 'Time', 'Details'].map((label, idx) => (
              <div key={label} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                    (step === 'type' && idx === 0) ||
                    (step === 'date' && idx === 1) ||
                    (step === 'time' && idx === 2) ||
                    (step === 'details' && idx === 3)
                      ? 'bg-[#330E0B] text-white'
                      : idx < (['type', 'date', 'time', 'details'].indexOf(step))
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    {idx < (['type', 'date', 'time', 'details'].indexOf(step)) ? <Check className="w-4 h-4" /> : idx + 1}
                  </div>
                  <span className="text-xs mt-1 font-medium">{label}</span>
                </div>
                {idx < 3 && (
                  <div className={`h-0.5 flex-1 mx-2 ${
                    idx < (['type', 'date', 'time', 'details'].indexOf(step)) ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Step 1: Appointment Type */}
        {step === 'type' && (
          <div className="p-4 space-y-4">
            {appointmentTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => {
                  setSelectedType(type.id);
                  setStep('date');
                }}
                className={`w-full bg-white rounded-xl p-5 text-left border-2 transition-all hover:shadow-lg ${
                  selectedType === type.id ? 'border-[#330E0B]' : 'border-gray-100'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-lg mb-1">{type.name}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {type.duration}
                      </span>
                      <span className={`font-semibold ${type.price === 'FREE' ? 'text-green-600' : 'text-[#330E0B]'}`}>
                        {type.price}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mb-3">{type.description}</p>
                <div className="space-y-2">
                  {type.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                      <Check className="w-4 h-4 text-[#330E0B] flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Step 2: Date Selection */}
        {step === 'date' && (
          <div className="bg-white p-4">
            <div className="max-w-md mx-auto">
              {/* Month Navigation */}
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={previousMonth}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <h3 className="font-semibold">
                  {currentMonth.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
                </h3>
                <button
                  onClick={nextMonth}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2 mb-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="text-center text-xs font-semibold text-gray-500 py-2">
                    {day}
                  </div>
                ))}
                {getDaysInMonth(currentMonth).map((date, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (date && isDateAvailable(date)) {
                        setSelectedDate(date);
                        setStep('time');
                      }
                    }}
                    disabled={!date || !isDateAvailable(date)}
                    className={`aspect-square rounded-lg text-sm font-medium transition-colors ${
                      !date
                        ? 'invisible'
                        : !isDateAvailable(date)
                        ? 'text-gray-300 cursor-not-allowed'
                        : isSameDay(date, selectedDate)
                        ? 'bg-[#330E0B] text-white'
                        : 'hover:bg-[#faf7f7] text-gray-700'
                    }`}
                  >
                    {date?.getDate()}
                  </button>
                ))}
              </div>

              <p className="text-xs text-gray-500 text-center">
                Select an available date to continue
              </p>
            </div>
          </div>
        )}

        {/* Step 3: Time Selection */}
        {step === 'time' && (
          <div className="p-4">
            <div className="bg-white rounded-xl p-4 mb-4">
              <p className="text-sm text-gray-600">
                <span className="font-semibold">Selected Date:</span> {formatDate(selectedDate)}
              </p>
            </div>

            <div className="bg-white rounded-xl p-4 mb-4">
              <h3 className="font-semibold mb-3">Available Times</h3>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => {
                      setSelectedTime(time);
                      setStep('details');
                    }}
                    className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                      selectedTime === time
                        ? 'bg-[#330E0B] text-white'
                        : 'bg-gray-50 text-gray-700 hover:bg-[#faf7f7]'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Details & Confirmation */}
        {step === 'details' && (
          <div className="p-4">
            <div className="bg-white rounded-xl p-4 mb-4">
              <h3 className="font-semibold mb-3">Appointment Summary</h3>
              <div className="space-y-2 text-sm text-gray-700">
                <p><span className="font-medium">Type:</span> {appointmentTypes.find(t => t.id === selectedType)?.name}</p>
                <p><span className="font-medium">Date:</span> {formatDate(selectedDate)}</p>
                <p><span className="font-medium">Time:</span> {selectedTime}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 mb-4">
              <h3 className="font-semibold mb-3">Who would you like to meet?</h3>
              <div className="space-y-2">
                {teamMembers.map((member) => (
                  <button
                    key={member.id}
                    onClick={() => setSelectedPerson(member.id)}
                    className={`w-full p-3 rounded-lg border-2 text-left transition-all ${
                      selectedPerson === member.id
                        ? 'border-[#330E0B] bg-[#faf7f7]'
                        : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[#330E0B] rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{member.name}</p>
                        <p className="text-xs text-gray-600">{member.role}</p>
                        <p className="text-xs text-[#330E0B] mt-1">{member.expertise}</p>
                      </div>
                      {selectedPerson === member.id && (
                        <Check className="w-5 h-5 text-[#330E0B]" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 mb-4">
              <h3 className="font-semibold mb-3">Your Details</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#330E0B]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#330E0B]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notes (Optional)
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Let us know what you'd like to discuss..."
                    rows={3}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#330E0B] resize-none"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleBooking}
              disabled={!selectedPerson || !name || !email}
              className="w-full bg-[#330E0B] text-white py-3 rounded-full font-semibold hover:bg-[#4a1410] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Confirm Appointment
            </button>

            <p className="text-xs text-gray-500 text-center mt-3">
              You'll receive a confirmation email once your appointment is approved
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
