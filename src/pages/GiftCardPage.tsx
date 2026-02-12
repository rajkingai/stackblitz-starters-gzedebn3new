import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';

interface GiftCardFormData {
  fullName: string;
  email: string;
  confirmEmail: string;
  phone: string;
  amount: string | number;
  selectedAmount: number | null;
}

interface SubmitState {
  loading: boolean;
  error: string | null;
  success: boolean;
}

const GiftCardPage = () => {
  const [formData, setFormData] = useState<GiftCardFormData>({
    fullName: '',
    email: '',
    confirmEmail: '',
    phone: '',
    amount: '',
    selectedAmount: null,
  });

  const [submitState, setSubmitState] = useState<SubmitState>({
    loading: false,
    error: null,
    success: false,
  });

  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const presetAmounts = [20, 50, 100];

  const handlePresetAmount = (amount: number) => {
    setFormData({
      ...formData,
      selectedAmount: amount,
      amount: amount,
    });
    setValidationErrors({
      ...validationErrors,
      amount: '',
    });
  };

  const handleCustomAmount = (value: string) => {
    const numValue = value === '' ? '' : Math.max(0, parseInt(value) || 0);
    setFormData({
      ...formData,
      selectedAmount: null,
      amount: numValue,
    });
    setValidationErrors({
      ...validationErrors,
      amount: '',
    });
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      errors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!isValidEmail(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!formData.confirmEmail.trim()) {
      errors.confirmEmail = 'Please confirm your email';
    } else if (formData.email !== formData.confirmEmail) {
      errors.confirmEmail = 'Email addresses do not match';
    }

    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    }

    const amountNum = typeof formData.amount === 'number' ? formData.amount : parseInt(formData.amount);
    if (!amountNum || amountNum < 10) {
      errors.amount = 'Please select or enter a valid amount ($10 minimum)';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSubmitState({ loading: true, error: null, success: false });

    try {
      const amountNum = typeof formData.amount === 'number' ? formData.amount : parseInt(formData.amount);

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/gift-card-checkout`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            amount: amountNum * 100,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to create checkout session');
      }

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else if (data.sessionId) {
        const stripe = await loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);
        if (stripe) {
          const { error: stripeError } = await stripe.redirectToCheckout({ sessionId: data.sessionId });
          if (stripeError) {
            throw new Error(stripeError.message);
          }
        } else {
          throw new Error('Failed to load Stripe');
        }
      } else {
        throw new Error('No session ID or URL returned');
      }
    } catch (error) {
      setSubmitState({
        loading: false,
        error: error instanceof Error ? error.message : 'An error occurred. Please try again.',
        success: false,
      });
    }
  };

  if (submitState.success) {
    return (
      <div className="min-h-screen bg-neutral-50 pt-32 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white border border-zinc-200 p-8 sm:p-12 text-center">
            <div className="mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extralight mb-4 text-zinc-900">Payment Successful</h1>
            <p className="text-lg text-zinc-600 mb-8 font-light">
              Thank you for your purchase! Your gift card has been ordered and a confirmation email will be sent to {formData.email}.
            </p>
            <a
              href="/"
              className="inline-block px-10 py-4 bg-[#550015] hover:bg-[#6d0019] transition-all text-white tracking-widest text-sm uppercase font-light"
            >
              Back to Home
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 pt-32 pb-16 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extralight mb-4 text-zinc-900">
            Gift Cards
          </h1>
          <p className="text-zinc-600 font-light text-lg">
            Share the experience of MŌTTŌ. Give the gift of fresh, handcrafted perfection.
          </p>
        </div>

        <div className="bg-white border border-zinc-200 p-8 sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <h2 className="text-2xl font-extralight mb-6 text-zinc-900">Select Amount</h2>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {presetAmounts.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => handlePresetAmount(amount)}
                    className={`py-4 px-4 border-2 transition-all font-light text-lg tracking-wide ${
                      formData.selectedAmount === amount
                        ? 'border-[#550015] bg-[#550015] text-white'
                        : 'border-zinc-300 text-zinc-900 hover:border-[#550015]'
                    }`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-sm font-light text-zinc-700 mb-2">
                  Or enter a custom amount
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-light text-zinc-600">$</span>
                  <input
                    type="number"
                    min="10"
                    step="1"
                    value={formData.amount}
                    onChange={(e) => handleCustomAmount(e.target.value)}
                    placeholder="Enter amount"
                    className={`flex-1 px-4 py-2 border font-light focus:outline-none focus:border-[#550015] ${
                      validationErrors.amount ? 'border-red-500' : 'border-zinc-300'
                    }`}
                  />
                </div>
                {validationErrors.amount && (
                  <p className="text-red-600 text-sm mt-1 font-light">{validationErrors.amount}</p>
                )}
              </div>
            </div>

            <div className="border-t border-zinc-200 pt-8">
              <h2 className="text-2xl font-extralight mb-6 text-zinc-900">Recipient Information</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-light text-zinc-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => {
                      setFormData({ ...formData, fullName: e.target.value });
                      setValidationErrors({ ...validationErrors, fullName: '' });
                    }}
                    className={`w-full px-4 py-3 border font-light focus:outline-none focus:border-[#550015] ${
                      validationErrors.fullName ? 'border-red-500' : 'border-zinc-300'
                    }`}
                    placeholder="John Doe"
                  />
                  {validationErrors.fullName && (
                    <p className="text-red-600 text-sm mt-1 font-light">{validationErrors.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-light text-zinc-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      setValidationErrors({ ...validationErrors, email: '' });
                    }}
                    className={`w-full px-4 py-3 border font-light focus:outline-none focus:border-[#550015] ${
                      validationErrors.email ? 'border-red-500' : 'border-zinc-300'
                    }`}
                    placeholder="john@example.com"
                  />
                  {validationErrors.email && (
                    <p className="text-red-600 text-sm mt-1 font-light">{validationErrors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-light text-zinc-700 mb-2">Confirm Email Address</label>
                  <input
                    type="email"
                    value={formData.confirmEmail}
                    onChange={(e) => {
                      setFormData({ ...formData, confirmEmail: e.target.value });
                      setValidationErrors({ ...validationErrors, confirmEmail: '' });
                    }}
                    className={`w-full px-4 py-3 border font-light focus:outline-none focus:border-[#550015] ${
                      validationErrors.confirmEmail ? 'border-red-500' : 'border-zinc-300'
                    }`}
                    placeholder="john@example.com"
                  />
                  {validationErrors.confirmEmail && (
                    <p className="text-red-600 text-sm mt-1 font-light">{validationErrors.confirmEmail}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-light text-zinc-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData({ ...formData, phone: e.target.value });
                      setValidationErrors({ ...validationErrors, phone: '' });
                    }}
                    className={`w-full px-4 py-3 border font-light focus:outline-none focus:border-[#550015] ${
                      validationErrors.phone ? 'border-red-500' : 'border-zinc-300'
                    }`}
                    placeholder="(555) 123-4567"
                  />
                  {validationErrors.phone && (
                    <p className="text-red-600 text-sm mt-1 font-light">{validationErrors.phone}</p>
                  )}
                </div>
              </div>
            </div>

            {submitState.error && (
              <div className="bg-red-50 border border-red-200 p-4">
                <p className="text-red-700 text-sm font-light">{submitState.error}</p>
              </div>
            )}

            <div className="border-t border-zinc-200 pt-8">
              <button
                type="submit"
                disabled={submitState.loading}
                className={`w-full py-4 px-6 text-white tracking-widest text-sm uppercase font-light transition-all ${
                  submitState.loading
                    ? 'bg-zinc-400 cursor-not-allowed'
                    : 'bg-[#550015] hover:bg-[#6d0019]'
                }`}
              >
                {submitState.loading ? 'Processing...' : 'Proceed to Payment'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default GiftCardPage;
