import React from 'react'
import { motion } from 'framer-motion'
import { Check, Star } from 'lucide-react'

const Pricing = () => {
  const plans = [
    {
      name: 'Basic',
      price: '$299',
      period: 'per month',
      description: 'Perfect for small businesses',
      features: [
        'Up to 5 job postings',
        'Basic candidate screening',
        'Email support',
        'Standard placement guarantee',
        '30-day candidate replacement'
      ],
      popular: false
    },
    {
      name: 'Professional',
      price: '$599',
      period: 'per month',
      description: 'Ideal for growing companies',
      features: [
        'Up to 15 job postings',
        'Advanced candidate screening',
        'Priority support',
        'Extended placement guarantee',
        '60-day candidate replacement',
        'Industry-specific matching',
        'Performance analytics'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: '$1,299',
      period: 'per month',
      description: 'For large organizations',
      features: [
        'Unlimited job postings',
        'Premium candidate screening',
        'Dedicated account manager',
        'Full placement guarantee',
        '90-day candidate replacement',
        'Custom industry solutions',
        'Advanced analytics & reporting',
        'Executive search services',
        'Custom training programs'
      ],
      popular: false
    }
  ]

  const addOns = [
    { service: 'Executive Search', price: '$2,500', description: 'Senior-level talent acquisition' },
    { service: 'Background Checks', price: '$50', description: 'Comprehensive candidate verification' },
    { service: 'Skills Testing', price: '$75', description: 'Technical and soft skills assessment' },
    { service: 'Onboarding Support', price: '$200', description: 'Complete new hire integration' }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-max">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Pricing Plans</h1>
            <p className="text-xl md:text-2xl text-primary-100">
              Choose the perfect plan for your recruitment needs
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Flexible Pricing Options
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              No hidden fees, no long-term contracts. Cancel anytime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative bg-white rounded-lg shadow-lg p-8 ${
                  plan.popular ? 'ring-2 ring-primary-600 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-secondary-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-secondary-600 mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-primary-600">
                      {plan.price}
                    </span>
                    <span className="text-secondary-600 ml-2">
                      {plan.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-secondary-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-primary-600 text-white hover:bg-primary-700'
                    : 'bg-secondary-100 text-secondary-900 hover:bg-secondary-200'
                }`}>
                  Choose Plan
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="section-padding bg-secondary-50">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Additional Services
            </h2>
            <p className="text-xl text-secondary-600">
              Enhance your recruitment process with our add-on services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addOns.map((addon, index) => (
              <motion.div
                key={addon.service}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-md p-6 text-center"
              >
                <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                  {addon.service}
                </h3>
                <div className="text-2xl font-bold text-primary-600 mb-2">
                  {addon.price}
                </div>
                <p className="text-secondary-600 text-sm">
                  {addon.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: 'Can I change my plan at any time?',
                answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.'
              },
              {
                question: 'What happens if I cancel my subscription?',
                answer: 'You can cancel anytime with no cancellation fees. Your access continues until the end of your billing period.'
              },
              {
                question: 'Do you offer custom pricing for large organizations?',
                answer: 'Yes, we offer enterprise solutions with custom pricing for organizations with 500+ employees.'
              },
              {
                question: 'Are there any setup fees?',
                answer: 'No setup fees for any of our plans. You only pay the monthly subscription fee.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-md p-6"
              >
                <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                  {faq.question}
                </h3>
                <p className="text-secondary-600">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Pricing
