import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreditCard, CheckCircle, Check, ArrowLeft, Shield, Smartphone, Wallet, Loader2 } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/utils/formatters';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_COST, EXPRESS_SHIPPING_COST, TAX_RATE } from '@/utils/constants';
import Button from '@/components/common/Button';
import Modal from '@/components/common/Modal';

export default function CheckoutPage() {
  const { items, cartSubtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [orderId, setOrderId] = useState('');
  
  const [shippingData, setShippingData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '', country: 'US',
    shippingMethod: cartSubtotal > FREE_SHIPPING_THRESHOLD ? 'free' : 'standard'
  });

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [paymentData, setPaymentData] = useState({
    cardNumber: '', expiry: '', cvv: '', nameOnCard: ''
  });
  const [mpesaPhone, setMpesaPhone] = useState('+254');
  const [mpesaProcessing, setMpesaProcessing] = useState(false);

  // Redirect if empty
  React.useEffect(() => {
    if (items.length === 0 && !showSuccessModal) {
      navigate('/cart');
    }
  }, [items, navigate, showSuccessModal]);

  const shippingCost = shippingData.shippingMethod === 'express' ? EXPRESS_SHIPPING_COST 
                      : (shippingData.shippingMethod === 'free' ? 0 : STANDARD_SHIPPING_COST);
  const tax = cartSubtotal * TAX_RATE;
  const total = cartSubtotal + shippingCost + tax;

  const handleShippingChange = (e) => {
    setShippingData({ ...shippingData, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e) => {
    setPaymentData({ ...paymentData, [e.target.name]: e.target.value });
  };

  const submitShipping = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const submitPayment = (e) => {
    e.preventDefault();
    setStep(3);
  };

  const placeOrder = () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setOrderId('NTH-' + Date.now().toString(36).toUpperCase());
      setShowSuccessModal(true);
    }, 1500);
  };

  const handleSuccessClose = () => {
    clearCart();
    navigate('/dashboard/orders');
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 dark:bg-slate-900 py-12">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Progress Steps */}
        <div className="mb-12 max-w-3xl mx-auto">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 w-full h-1 bg-slate-200 dark:bg-slate-700 -z-10 -translate-y-1/2"></div>
            <div className="absolute left-0 top-1/2 h-1 bg-blue-600 -z-10 -translate-y-1/2 transition-all duration-500" style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}></div>
            
            {[
              { num: 1, label: 'Shipping' },
              { num: 2, label: 'Payment' },
              { num: 3, label: 'Review' }
            ].map((s) => (
              <div key={s.num} className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 transition-colors ${
                  step > s.num ? 'bg-emerald-500 text-white' : 
                  step === s.num ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 
                  'bg-white dark:bg-slate-800 text-slate-400 border-2 border-slate-200 dark:border-slate-700'
                }`}>
                  {step > s.num ? <Check className="w-5 h-5" /> : s.num}
                </div>
                <span className={`text-sm font-medium ${step >= s.num ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content Area */}
          <div className="lg:w-2/3">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 md:p-8">
              
              {/* Step 1: Shipping */}
              {step === 1 && (
                <form onSubmit={submitShipping}>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Contact & Shipping</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">First Name</label>
                      <input required type="text" name="firstName" value={shippingData.firstName} onChange={handleShippingChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Last Name</label>
                      <input required type="text" name="lastName" value={shippingData.lastName} onChange={handleShippingChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                      <input required type="email" name="email" value={shippingData.email} onChange={handleShippingChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Phone</label>
                      <input required type="tel" name="phone" value={shippingData.phone} onChange={handleShippingChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Shipping Address</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <div className="col-span-full">
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Street Address</label>
                      <input required type="text" name="address" value={shippingData.address} onChange={handleShippingChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">City</label>
                      <input required type="text" name="city" value={shippingData.city} onChange={handleShippingChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">State/Province</label>
                      <input required type="text" name="state" value={shippingData.state} onChange={handleShippingChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">ZIP / Postal Code</label>
                      <input required type="text" name="zip" value={shippingData.zip} onChange={handleShippingChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Country</label>
                      <select required name="country" value={shippingData.country} onChange={handleShippingChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none">
                        <option value="US">United States</option>
                        <option value="KE">Kenya</option>
                        <option value="CA">Canada</option>
                        <option value="GB">United Kingdom</option>
                        <option value="AU">Australia</option>
                        <option value="NG">Nigeria</option>
                        <option value="ZA">South Africa</option>
                        <option value="TZ">Tanzania</option>
                        <option value="UG">Uganda</option>
                      </select>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Shipping Method</h3>
                  <div className="space-y-3 mb-8">
                    {cartSubtotal > FREE_SHIPPING_THRESHOLD && (
                      <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-colors ${shippingData.shippingMethod === 'free' ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/10' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
                        <input type="radio" name="shippingMethod" value="free" checked={shippingData.shippingMethod === 'free'} onChange={handleShippingChange} className="h-4 w-4 text-blue-600" />
                        <div className="ml-4 flex-1">
                          <span className="block font-medium text-slate-900 dark:text-white">Free Standard Shipping</span>
                          <span className="block text-sm text-slate-500">5-7 business days</span>
                        </div>
                        <span className="font-semibold text-emerald-500">Free</span>
                      </label>
                    )}
                    <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-colors ${shippingData.shippingMethod === 'standard' ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/10' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
                      <input type="radio" name="shippingMethod" value="standard" checked={shippingData.shippingMethod === 'standard'} onChange={handleShippingChange} className="h-4 w-4 text-blue-600" />
                      <div className="ml-4 flex-1">
                        <span className="block font-medium text-slate-900 dark:text-white">Standard Shipping</span>
                        <span className="block text-sm text-slate-500">5-7 business days</span>
                      </div>
                      <span className="font-semibold text-slate-900 dark:text-white">{formatPrice(STANDARD_SHIPPING_COST)}</span>
                    </label>
                    <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-colors ${shippingData.shippingMethod === 'express' ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/10' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
                      <input type="radio" name="shippingMethod" value="express" checked={shippingData.shippingMethod === 'express'} onChange={handleShippingChange} className="h-4 w-4 text-blue-600" />
                      <div className="ml-4 flex-1">
                        <span className="block font-medium text-slate-900 dark:text-white">Express Shipping</span>
                        <span className="block text-sm text-slate-500">2-3 business days</span>
                      </div>
                      <span className="font-semibold text-slate-900 dark:text-white">{formatPrice(EXPRESS_SHIPPING_COST)}</span>
                    </label>
                  </div>

                  <div className="flex justify-end">
                    <Button type="submit" variant="primary" size="lg">Continue to Payment</Button>
                  </div>
                </form>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <form onSubmit={submitPayment}>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Payment Method</h2>
                  
                  <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 p-4 rounded-xl mb-6 flex items-start gap-3 border border-blue-100 dark:border-blue-800">
                    <Shield className="w-5 h-5 shrink-0 mt-0.5" />
                    <p className="text-sm">This is a demo application. No actual payment will be processed.</p>
                  </div>

                  {/* Payment Method Tabs */}
                  <div className="grid grid-cols-3 gap-3 mb-8">
                    {[
                      { id: 'card', label: 'Credit Card', icon: CreditCard },
                      { id: 'mpesa', label: 'M-Pesa', icon: Smartphone },
                      { id: 'paypal', label: 'PayPal', icon: Wallet },
                    ].map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setPaymentMethod(id)}
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                          paymentMethod === id
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'
                            : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:border-slate-300 dark:hover:border-slate-600'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                        <span className="text-sm font-semibold">{label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Card Form */}
                  {paymentMethod === 'card' && (
                    <div className="space-y-4 mb-8">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Card Number</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <CreditCard className="h-5 w-5 text-slate-400" />
                          </div>
                          <input required type="text" name="cardNumber" placeholder="0000 0000 0000 0000" value={paymentData.cardNumber} onChange={handlePaymentChange} className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none font-mono" />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Expiry Date</label>
                          <input required type="text" name="expiry" placeholder="MM/YY" value={paymentData.expiry} onChange={handlePaymentChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none font-mono" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">CVV</label>
                          <input required type="text" name="cvv" placeholder="123" value={paymentData.cvv} onChange={handlePaymentChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none font-mono" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Name on Card</label>
                        <input required type="text" name="nameOnCard" value={paymentData.nameOnCard} onChange={handlePaymentChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>
                    </div>
                  )}

                  {/* M-Pesa Form */}
                  {paymentMethod === 'mpesa' && (
                    <div className="space-y-4 mb-8">
                      <div className="bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-800/50 rounded-xl p-5">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-emerald-500 text-white rounded-xl flex items-center justify-center font-bold text-sm">M</div>
                          <div>
                            <p className="font-semibold text-emerald-900 dark:text-emerald-300">M-Pesa Payment</p>
                            <p className="text-xs text-emerald-700 dark:text-emerald-400">Lipa Na M-Pesa</p>
                          </div>
                        </div>
                        <p className="text-sm text-emerald-800 dark:text-emerald-300/80">
                          Enter your Safaricom phone number. An STK push will be sent to your phone to complete the payment.
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">M-Pesa Phone Number</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Smartphone className="h-5 w-5 text-emerald-500" />
                          </div>
                          <input
                            required
                            type="tel"
                            placeholder="+254 7XX XXX XXX"
                            value={mpesaPhone}
                            onChange={(e) => setMpesaPhone(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none text-lg font-mono"
                          />
                        </div>
                      </div>
                      {mpesaProcessing && (
                        <div className="flex items-center gap-3 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 rounded-xl">
                          <Loader2 className="w-5 h-5 text-amber-600 animate-spin" />
                          <div>
                            <p className="font-medium text-amber-800 dark:text-amber-300 text-sm">Awaiting M-Pesa Confirmation...</p>
                            <p className="text-xs text-amber-700 dark:text-amber-400">Please check your phone and enter your M-Pesa PIN</p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* PayPal */}
                  {paymentMethod === 'paypal' && (
                    <div className="space-y-4 mb-8">
                      <div className="bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-200 dark:border-indigo-800/50 rounded-xl p-6 text-center">
                        <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Wallet className="w-8 h-8" />
                        </div>
                        <p className="font-semibold text-indigo-900 dark:text-indigo-300 mb-1">PayPal Checkout</p>
                        <p className="text-sm text-indigo-700 dark:text-indigo-400">
                          You will be redirected to PayPal to complete your payment securely.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <Button type="button" variant="outline" onClick={() => setStep(1)} leftIcon={ArrowLeft}>Back</Button>
                    <Button type="submit" variant="primary" size="lg">Continue to Review</Button>
                  </div>
                </form>
              )}

              {/* Step 3: Review */}
              {step === 3 && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Review Order</h2>
                  
                  <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-6 mb-6 border border-slate-200 dark:border-slate-700">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-semibold text-slate-900 dark:text-white">Shipping Details</h3>
                      <button onClick={() => setStep(1)} className="text-sm text-blue-600 hover:text-blue-700">Edit</button>
                    </div>
                    <div className="text-slate-600 dark:text-slate-400 text-sm">
                      <p>{shippingData.firstName} {shippingData.lastName}</p>
                      <p>{shippingData.address}</p>
                      <p>{shippingData.city}, {shippingData.state} {shippingData.zip}</p>
                      <p>{shippingData.email} | {shippingData.phone}</p>
                      <p className="mt-2 font-medium">Method: {shippingData.shippingMethod === 'express' ? 'Express' : 'Standard'} Shipping</p>
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-6 mb-8 border border-slate-200 dark:border-slate-700">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-semibold text-slate-900 dark:text-white">Payment Method</h3>
                      <button onClick={() => setStep(2)} className="text-sm text-blue-600 hover:text-blue-700">Edit</button>
                    </div>
                    <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400 text-sm">
                      {paymentMethod === 'card' && (
                        <>
                          <CreditCard className="w-5 h-5 text-slate-400" />
                          <span>Credit Card ending in {paymentData.cardNumber.slice(-4) || 'XXXX'}</span>
                        </>
                      )}
                      {paymentMethod === 'mpesa' && (
                        <>
                          <Smartphone className="w-5 h-5 text-emerald-500" />
                          <span>M-Pesa — {mpesaPhone}</span>
                        </>
                      )}
                      {paymentMethod === 'paypal' && (
                        <>
                          <Wallet className="w-5 h-5 text-indigo-500" />
                          <span>PayPal</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button type="button" variant="outline" onClick={() => setStep(2)} leftIcon={ArrowLeft}>Back</Button>
                    <Button onClick={placeOrder} variant="primary" size="lg" isLoading={isSubmitting}>Place Order</Button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar: Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {items.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover bg-slate-100" />
                    <div className="flex-1 text-sm">
                      <p className="font-medium text-slate-900 dark:text-white line-clamp-2">{item.name}</p>
                      <div className="text-slate-500 mt-1 flex justify-between">
                        <span>Qty: {item.quantity}</span>
                        <span className="font-medium text-slate-900 dark:text-white">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm mb-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Subtotal</span>
                  <span className="font-medium text-slate-900 dark:text-white">{formatPrice(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Shipping</span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {shippingCost === 0 ? <span className="text-emerald-500">Free</span> : formatPrice(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Estimated Tax</span>
                  <span className="font-medium text-slate-900 dark:text-white">{formatPrice(tax)}</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center pt-4 border-t border-slate-200 dark:border-slate-700">
                <span className="text-lg font-bold text-slate-900 dark:text-white">Total</span>
                <span className="text-2xl font-bold text-blue-600">{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <Modal isOpen={showSuccessModal} onClose={handleSuccessClose} size="sm" title="Order Confirmed">
        <div className="text-center py-6">
          <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Order Placed Successfully!</h3>
          <p className="text-slate-500 dark:text-slate-400 mb-6">
            Thank you for your purchase. Your order ID is <span className="font-mono font-bold text-slate-700 dark:text-slate-300">{orderId}</span>
          </p>
          <Button variant="primary" fullWidth onClick={handleSuccessClose}>
            View My Orders
          </Button>
        </div>
      </Modal>
    </div>
  );
}
