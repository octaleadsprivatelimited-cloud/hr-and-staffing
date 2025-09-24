import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Users, Briefcase, Target, Award, CheckCircle, Star } from 'lucide-react'
import HeroSlider from '../components/HeroSlider'
import ContactForm from '../components/ContactForm'

const Home = () => {
  const stats = [
    { number: '10,000+', label: 'Successful Placements' },
    { number: '500+', label: 'Happy Clients' },
    { number: '25+', label: 'Years Experience' },
    { number: '50+', label: 'Industries Served' }
  ]

  const services = [
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Temporary Staffing',
      description: 'Flexible workforce solutions for short-term and project-based needs.',
      href: '/services/temporary-staffing'
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: 'Permanent Placement',
      description: 'Find the perfect long-term fit for your organization.',
      href: '/services/permanent-placement'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Executive Search',
      description: 'Senior-level talent acquisition for leadership positions.',
      href: '/services/executive-search'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'HR Consulting',
      description: 'Strategic HR guidance to optimize your workforce.',
      href: '/services/hr-consulting'
    }
  ]

  const testimonials = [
    {
      name: 'Sarah Johnson',
      position: 'HR Director',
      company: 'TechCorp',
      content: 'HR & Staffing Agencies helped us find exceptional talent quickly. Their screening process is thorough and their candidates are top-notch.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      name: 'Michael Chen',
      position: 'CEO',
      company: 'InnovateLab',
      content: 'Outstanding service! They understood our needs and delivered exactly what we were looking for. Highly recommended.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      name: 'Emily Rodriguez',
      position: 'Operations Manager',
      company: 'Global Solutions',
      content: 'Professional, reliable, and results-driven. They made our hiring process seamless and efficient.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    }
  ]

  return (
    <div>
      {/* Hero Section with Slider */}
      <HeroSlider />

      {/* Contact Form Section */}
      <section className="section-padding bg-secondary-50">
        <div className="container-max">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-secondary-600">
                Whether you're looking for talent or opportunities, we're here to help.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-primary-600">
        <div className="container-max">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-primary-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Comprehensive HR and staffing solutions tailored to your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-primary-600 mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-secondary-600 mb-4">{service.description}</p>
                <Link
                  to={service.href}
                  className="text-primary-600 hover:text-primary-700 font-medium transition-colors"
                >
                  Learn More →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-secondary-50">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-secondary-600">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-lg p-6"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-secondary-900">{testimonial.name}</h4>
                    <p className="text-secondary-600 text-sm">
                      {testimonial.position} at {testimonial.company}
                    </p>
                  </div>
                </div>
                <div className="flex items-center mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-secondary-700 italic">"{testimonial.content}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600">
        <div className="container-max text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Workforce?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join thousands of companies that trust us with their talent acquisition needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-primary-600 hover:bg-primary-50 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Get Started Today
            </Link>
            <Link
              to="/services"
              className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
