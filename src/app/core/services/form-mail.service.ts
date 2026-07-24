import { Injectable } from '@angular/core';

/**
 * Sends form submissions to your email via Web3Forms (https://web3forms.com).
 *
 * SETUP (one-time, ~2 minutes):
 *  1. Go to https://web3forms.com and enter the email where you want enquiries.
 *  2. You'll receive an Access Key on that email.
 *  3. Paste it below in ACCESS_KEY — that's it. No backend, no account needed.
 */
const ACCESS_KEY: string = 'ef620771-c53f-4c02-966d-276fbb00f0ab';

@Injectable({ providedIn: 'root' })
export class FormMailService {
  /** True once a real access key has been configured. */
  get isConfigured(): boolean {
    return ACCESS_KEY !== 'YOUR_WEB3FORMS_ACCESS_KEY' && ACCESS_KEY.length > 10;
  }

  /**
   * Sends the given fields to your email. Resolves to true on success.
   * If the access key hasn't been set yet, it simulates success (demo mode)
   * so the site keeps working out of the box.
   */
  async send(subject: string, fields: Record<string, string>): Promise<boolean> {
    if (!this.isConfigured) {
      // Demo mode — no key configured yet, pretend it worked.
      await new Promise((r) => setTimeout(r, 900));
      return true;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject,
          from_name: 'Tridev Heights Website',
          ...fields
        })
      });
      const data = await response.json();
      return response.ok && data.success === true;
    } catch {
      return false;
    }
  }
}
