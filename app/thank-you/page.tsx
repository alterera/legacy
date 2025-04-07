'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect } from 'react'

export default function ThankYouPage() {
  useEffect(() => {
    // Get product data from localStorage
    const purchaseData = localStorage.getItem('purchaseData')
    if (purchaseData && typeof window.fbq !== 'undefined') {
      const { productName, price } = JSON.parse(purchaseData)
      
      // Track purchase event
      window.fbq('track', 'Purchase', {
        value: price,
        currency: 'INR',
        content_name: productName,
        content_type: 'product'
      })

      // Clear the stored data
      localStorage.removeItem('purchaseData')
    }
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
        <div className="text-center">
          <div className="flex justify-center mb-8">
            <Image
              src="/assets/icons/check-mark.png"
              alt="Success"
              width={80}
              height={80}
              className="text-green-500"
            />
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Thank You for Your Purchase!
          </h1>
          
          <p className="text-lg text-gray-600 mb-8">
            Your order has been placed successfully. Our team will get in touch with you shortly for the installation and training process.
          </p>

          <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Next Steps
            </h2>
            <ul className="space-y-4 text-left">
              <li className="flex items-start gap-3">
                <Image
                  src="/assets/icons/tick.svg"
                  alt="Check"
                  width={20}
                  height={20}
                  className="mt-1 flex-shrink-0"
                />
                <span className="text-gray-600">
                  Our team will contact you within 24 hours to schedule the installation
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Image
                  src="/assets/icons/tick.svg"
                  alt="Check"
                  width={20}
                  height={20}
                  className="mt-1 flex-shrink-0"
                />
                <span className="text-gray-600">
                  We&apos;ll provide you with comprehensive training on how to use the product
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Image
                  src="/assets/icons/tick.svg"
                  alt="Check"
                  width={20}
                  height={20}
                  className="mt-1 flex-shrink-0"
                />
                <span className="text-gray-600">
                  You&apos;ll receive ongoing support and updates
                </span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
            >
              Browse More Products
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
} 