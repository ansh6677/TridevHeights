import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

import { FormMailService } from '../../../core/services/form-mail.service';

@Component({
  selector: 'app-contact-form',
  standalone: false,
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.scss']
})
export class ContactFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);
  private readonly mail = inject(FormMailService);

  sending = false;

  readonly subjects = ['General enquiry', 'Room availability', 'Pricing & offers', 'Partnership', 'Something else'];

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s]{10,15}$/)]],
    subject: ['General enquiry'],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  invalid(control: 'name' | 'email' | 'phone' | 'message'): boolean {
    const c = this.form.controls[control];
    return c.invalid && (c.dirty || c.touched);
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.sending = true;
    const v = this.form.getRawValue();

    const ok = await this.mail.send(`Tridev Heights — ${v.subject}`, {
      name: v.name,
      email: v.email,
      phone: v.phone,
      enquiry_type: v.subject,
      message: v.message
    });

    this.sending = false;

    if (ok) {
      this.form.reset({ subject: 'General enquiry' });
      this.snackBar.open('Message sent — we reply within a few hours.', 'Close', { duration: 5000 });
    } else {
      this.snackBar.open('Could not send right now. Please try WhatsApp or call us.', 'Close', { duration: 6000 });
    }
  }
}
