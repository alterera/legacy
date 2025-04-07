'use client'

import { useEffect } from 'react'
import Script from 'next/script'
import Image from 'next/image'

interface PurchaseEventData {
  value: number
  currency: string
  content_name: string
  content_ids: string[]
  content_type: string
}

interface PageViewEventData {
  [key: string]: never // Empty object for PageView event
}

type EventData = PurchaseEventData | PageViewEventData

interface Fbq {
  (command: 'init', pixelId: string): void
  (command: 'track', eventName: 'Purchase', eventData: PurchaseEventData): void
  (command: 'track', eventName: 'PageView', eventData?: PageViewEventData): void
  (command: 'track', eventName: string, eventData?: EventData): void
}

declare global {
  interface Window {
    fbq: Fbq
  }
}

const META_PIXEL_ID = '8804926739607133'

export default function MetaPixel() {
  useEffect(() => {
    // Initialize the pixel
    window.fbq('init', META_PIXEL_ID)
    // Track page view
    window.fbq('track', 'PageView')
  }, [])

  return (
    <>
      <Script
        id="fb-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `,
        }}
      />
      <noscript>
        <div style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>
          <Image
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt="Facebook Pixel"
            width={1}
            height={1}
            style={{ display: 'none' }}
          />
        </div>
      </noscript>
    </>
  )
} 