import { useState } from 'react';
import { Calendar, Clock, Upload, X, Check, MessageCircle, Phone } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/app/components/ui/dialog';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { format, addDays, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, isBefore, startOfToday } from 'date-fns';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

type Step = 'quote' | 'calendar' | 'confirmation';

export function BookingModal({ open, onClose }: BookingModalProps) {
  const [step, setStep] = useState<Step>('quote');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    zip: '',
    year: '',
    make: '',
    model: '',
    vehicleSize: '',
    service: '',
    condition: '',
    notes: ''
  });

  const today = startOfToday();
  const [currentMonth, setCurrentMonth] = useState(today);
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const timeSlots = [
    '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'
  ];

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('calendar');
  };

  const handleBooking = () => {
    setStep('confirmation');
  };

  const handleClose = () => {
    setStep('quote');
    setSelectedDate(null);
    setSelectedTime(null);
    setFormData({
      name: '',
      phone: '',
      email: '',
      address: '',
      zip: '',
      year: '',
      make: '',
      model: '',
      vehicleSize: '',
      service: '',
      condition: '',
      notes: ''
    });
    onClose();
  };

  const isDayAvailable = (day: Date) => {
    return !isBefore(day, today) && isSameMonth(day, currentMonth);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white border-border">
        {step === 'quote' && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-foreground">Request Quote + Book Appointment</DialogTitle>
              <p className="text-foreground/70 mt-2">
                Fill out the form below or text us at <a href="sms:7204876659" className="text-primary hover:underline font-semibold">(720) 487-6659</a> for fastest response
              </p>
            </DialogHeader>

            {/* Quick Contact Options */}
            <div className="grid grid-cols-2 gap-3 p-4 bg-secondary/50 rounded-lg border border-border">
              <a 
                href="sms:7204876659"
                className="flex items-center justify-center gap-2 px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-semibold"
              >
                <MessageCircle className="h-5 w-5" />
                Text for Quick Quote
              </a>
              <a 
                href="tel:7204876659"
                className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-border text-foreground rounded-lg hover:border-primary hover:bg-secondary transition-colors font-semibold"
              >
                <Phone className="h-5 w-5" />
                Call Now
              </a>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-foreground/50">or fill out the form</span>
              </div>
            </div>

            <form onSubmit={handleQuoteSubmit} className="space-y-6">
              {/* Contact Info */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name" className="text-foreground">Name *</Label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-white border-border text-foreground"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-foreground">Phone *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-white border-border text-foreground"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email" className="text-foreground">Email (optional)</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-white border-border text-foreground"
                  />
                </div>
                <div>
                  <Label htmlFor="zip" className="text-foreground">Zip Code *</Label>
                  <Input
                    id="zip"
                    required
                    value={formData.zip}
                    onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                    placeholder="Denver Metro"
                    className="bg-white border-border text-foreground"
                  />
                </div>
              </div>

              {/* Vehicle Info */}
              <div className="border-t border-border pt-6">
                <h3 className="text-lg font-bold text-foreground mb-4">Vehicle Information</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="year" className="text-foreground">Year *</Label>
                    <Input
                      id="year"
                      required
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                      className="bg-white border-border text-foreground"
                    />
                  </div>
                  <div>
                    <Label htmlFor="make" className="text-foreground">Make *</Label>
                    <Input
                      id="make"
                      required
                      value={formData.make}
                      onChange={(e) => setFormData({ ...formData, make: e.target.value })}
                      className="bg-white border-border text-foreground"
                    />
                  </div>
                  <div>
                    <Label htmlFor="model" className="text-foreground">Model *</Label>
                    <Input
                      id="model"
                      required
                      value={formData.model}
                      onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                      className="bg-white border-border text-foreground"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mt-4">
                  <div>
                    <Label htmlFor="vehicleSize" className="text-foreground">Vehicle Size *</Label>
                    <Select value={formData.vehicleSize} onValueChange={(value) => setFormData({ ...formData, vehicleSize: value })}>
                      <SelectTrigger className="bg-white border-border text-foreground">
                        <SelectValue placeholder="Select size" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-border">
                        <SelectItem value="sedan">Sedan</SelectItem>
                        <SelectItem value="suv">SUV</SelectItem>
                        <SelectItem value="truck">Truck</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="service" className="text-foreground">Service *</Label>
                    <Select value={formData.service} onValueChange={(value) => setFormData({ ...formData, service: value })}>
                      <SelectTrigger className="bg-white border-border text-foreground">
                        <SelectValue placeholder="Select service" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-border">
                        <SelectItem value="ceramic">Ceramic Coating</SelectItem>
                        <SelectItem value="paint">Paint Correction</SelectItem>
                        <SelectItem value="interior">Interior Detail</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="condition" className="text-foreground">Condition *</Label>
                    <Select value={formData.condition} onValueChange={(value) => setFormData({ ...formData, condition: value })}>
                      <SelectTrigger className="bg-white border-border text-foreground">
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-border">
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="moderate">Moderate</SelectItem>
                        <SelectItem value="heavy">Heavy</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <Label htmlFor="notes" className="text-foreground">Additional Notes</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="bg-white border-border text-foreground min-h-24"
                  placeholder="Any special requests or concerns?"
                />
              </div>

              {/* Photo Upload Placeholder */}
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors bg-secondary/20">
                <Upload className="h-8 w-8 text-foreground/50 mx-auto mb-2" />
                <p className="text-foreground/70 mb-1">Upload Vehicle Photos</p>
                <p className="text-sm text-foreground/50">Front, side, and interior views (optional but helps with accurate quotes)</p>
              </div>

              <Button 
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 py-6 text-lg"
              >
                Continue to Booking
              </Button>

              <p className="text-xs text-foreground/50 text-center">
                Quote-based pricing • Final quote confirmed after review • Text (720) 487-6659 for fastest response
              </p>
            </form>
          </>
        )}

        {step === 'calendar' && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-foreground">Choose Date & Time</DialogTitle>
              <p className="text-foreground/70 mt-2">
                Select your preferred appointment slot
              </p>
            </DialogHeader>

            <div className="mt-6 space-y-6">
              {/* Calendar */}
              <div className="bg-secondary/30 border-2 border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-foreground">
                    {format(currentMonth, 'MMMM yyyy')}
                  </h3>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setCurrentMonth(addDays(currentMonth, -30))}
                      className="border-border text-foreground hover:bg-secondary"
                    >
                      ←
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setCurrentMonth(addDays(currentMonth, 30))}
                      className="border-border text-foreground hover:bg-secondary"
                    >
                      →
                    </Button>
                  </div>
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div key={day} className="text-center text-sm text-foreground/50 py-2 font-medium">
                      {day}
                    </div>
                  ))}
                  {daysInMonth.map((day, index) => {
                    const available = isDayAvailable(day);
                    const selected = selectedDate && format(day, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');
                    const today = isToday(day);

                    return (
                      <button
                        key={index}
                        disabled={!available}
                        onClick={() => setSelectedDate(day)}
                        className={`
                          aspect-square rounded-lg flex items-center justify-center text-sm transition-all font-medium
                          ${!available ? 'text-foreground/20 cursor-not-allowed' : 'text-foreground hover:bg-secondary'}
                          ${selected ? 'bg-primary text-white hover:bg-primary' : ''}
                          ${today && !selected ? 'border-2 border-primary' : 'border-2 border-transparent'}
                        `}
                      >
                        {format(day, 'd')}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots */}
              {selectedDate && (
                <div className="bg-secondary/30 border-2 border-border rounded-xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-bold text-foreground">
                      Available Times for {format(selectedDate, 'MMM d, yyyy')}
                    </h3>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                    {timeSlots.map((time) => {
                      const isSelected = selectedTime === time;
                      return (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`
                            py-3 px-4 rounded-lg text-sm transition-all font-medium
                            ${isSelected 
                              ? 'bg-primary text-white' 
                              : 'bg-white border-2 border-border text-foreground hover:border-primary'
                            }
                          `}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-4">
                <Button
                  variant="outline"
                  onClick={() => setStep('quote')}
                  className="flex-1 border-2 border-border text-foreground hover:bg-secondary"
                >
                  Back
                </Button>
                <Button
                  onClick={handleBooking}
                  disabled={!selectedDate || !selectedTime}
                  className="flex-1 bg-primary hover:bg-primary/90 disabled:opacity-50"
                >
                  Request Quote + Hold Time
                </Button>
              </div>

              <p className="text-xs text-foreground/50 text-center">
                Appointment pending confirmation • Final quote will be sent after review
              </p>
            </div>
          </>
        )}

        {step === 'confirmation' && (
          <div className="py-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <Check className="h-8 w-8 text-primary" />
            </div>
            <DialogTitle className="text-2xl font-bold text-foreground mb-2">
              Request Received!
            </DialogTitle>
            <p className="text-foreground/70 mb-6 max-w-md mx-auto">
              Thanks, {formData.name}! We'll text you within a few hours to confirm your quote and appointment.
            </p>

            <div className="bg-secondary/30 border-2 border-border rounded-xl p-6 mb-6 text-left max-w-md mx-auto">
              <h4 className="font-bold text-foreground mb-3">Appointment Details:</h4>
              <div className="space-y-2 text-sm text-foreground/70">
                <p><span className="text-foreground/50">Service:</span> {formData.service}</p>
                <p><span className="text-foreground/50">Vehicle:</span> {formData.year} {formData.make} {formData.model}</p>
                {selectedDate && (
                  <p><span className="text-foreground/50">Requested Date:</span> {format(selectedDate, 'MMM d, yyyy')} at {selectedTime}</p>
                )}
                <p><span className="text-foreground/50">Status:</span> <span className="text-primary font-semibold">Pending Confirmation</span></p>
              </div>
            </div>

            <p className="text-sm text-foreground/60 mb-6">
              We'll contact you at <span className="text-foreground font-semibold">{formData.phone}</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-4">
              <a href="sms:7204876659" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-semibold">
                <MessageCircle className="h-5 w-5" />
                Text Us Now
              </a>
              <Button
                onClick={handleClose}
                variant="outline"
                className="border-2 border-border"
              >
                Close
              </Button>
            </div>

            <p className="text-xs text-foreground/50">
              For fastest service, text us at (720) 487-6659
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}