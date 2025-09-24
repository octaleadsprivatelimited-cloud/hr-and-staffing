import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Users, Briefcase, Target, Calculator, BookOpen, TrendingUp, ArrowRight } from 'lucide-react'

const Services = () => {
  const mainServices = [
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Temporary Staffing',
      description: 'Flexible workforce solutions for short-term projects, seasonal needs, and interim positions.',
      features: ['Quick placement', 'Flexible terms', 'Industry expertise', 'Quality assurance'],
      href: '/services/temporary-staffing',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: 'Permanent Placement',
      description: 'Find the perfect long-term fit for your organization with our comprehensive placement services.',
      features: ['Thorough screening', 'Cultural fit assessment', '90-day guarantee', 'Ongoing support'],
      href: '/services/permanent-placement',
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Executive Search',
      description: 'Senior-level talent acquisition for leadership positions and specialized roles.',
      features: ['Confidential search', 'Executive assessment', 'Market intelligence', 'Negotiation support'],
      href: '/services/executive-search',
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: <Calculator className="w-8 h-8" />,
      title: 'Payroll Services',
      description: 'Comprehensive payroll management for temporary and contract employees.',
      features: ['Automated processing', 'Tax compliance', 'Benefits administration', 'Detailed reporting'],
      href: '/services/payroll-services',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'HR Consulting',
      description: 'Strategic HR guidance to optimize your workforce and organizational structure.',
      features: ['Policy development', 'Compliance guidance', 'Performance management', 'Strategic planning'],
      href: '/services/hr-consulting',
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Training & Development',
      description: 'Professional development programs to enhance your team\'s skills and capabilities.',
      features: ['Customized programs', 'Industry certifications', 'Soft skills training', 'Leadership development'],
      href: '/services/training-development',
      image: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    }
  ]

  const industrySolutions = [
    { name: 'Technology Staffing', href: '/solutions/technology-staffing' },
    { name: 'Healthcare Staffing', href: '/solutions/healthcare-staffing' },
    { name: 'Finance Staffing', href: '/solutions/finance-staffing' },
    { name: 'Manufacturing Staffing', href: '/solutions/manufacturing-staffing' },
    { name: 'Retail Staffing', href: '/solutions/retail-staffing' },
    { name: 'Industry Solutions', href: '/solutions/industry-solutions' }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-max">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Our Services
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-primary-100 leading-relaxed"
            >
              Comprehensive HR and staffing solutions tailored to meet your unique business needs
            </motion.p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Core Services
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              From temporary staffing to executive search, we provide end-to-end recruitment solutions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {mainServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="md:flex">
                  <div className="md:w-1/2">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-48 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-1/2 p-6">
                    <div className="flex items-center mb-4">
                      <div className="text-primary-600 mr-3">
                        {service.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-secondary-900">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-secondary-600 mb-4">
                      {service.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-secondary-700">
                          <div className="w-2 h-2 bg-primary-600 rounded-full mr-2"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={service.href}
                      className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="section-padding bg-secondary-50">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Industry-Specific Solutions
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Specialized staffing solutions for different industries and sectors
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industrySolutions.map((solution, index) => (
              <motion.div
                key={solution.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link
                  to={solution.href}
                  className="block bg-white rounded-lg shadow-md hover:shadow-lg p-6 text-center transition-shadow duration-300"
                >
                  <h3 className="font-semibold text-secondary-900 text-sm">
                    {solution.name}
                  </h3>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              How we ensure the perfect match every time
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Discovery',
                description: 'We understand your needs, culture, and requirements through detailed consultation.'
              },
              {
                step: '02',
                title: 'Search',
                description: 'Our team identifies and screens qualified candidates using our extensive network.'
              },
              {
                step: '03',
                title: 'Selection',
                description: 'We present you with pre-screened candidates and facilitate the interview process.'
              },
              {
                step: '04',
                title: 'Success',
                description: 'We ensure smooth onboarding and provide ongoing support for long-term success.'
              }
            ].map((process, index) => (
              <motion.div
                key={process.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                  {process.step}
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  {process.title}
                </h3>
                <p className="text-secondary-600">
                  {process.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600">
        <div className="container-max text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how our services can help you achieve your recruitment goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-primary-600 hover:bg-primary-50 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Contact Us Today
            </Link>
            <Link
              to="/pricing"
              className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services
