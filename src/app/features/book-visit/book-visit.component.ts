import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';

import { DataService } from '../../core/services/data.service';
import { FormMailService } from '../../core/services/form-mail.service';
import { SeoService } from '../../core/services/seo.service';
import { PgLocation, Room } from '../../core/models';

/** Local (not UTC) yyyy-mm-dd, so the "today" cut-off is correct in IST. */
function localISODate(d: Date): string {
  const year = d.getFullYear();
  const month = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Rejects any date before today. The `min` attribute alone only limits the
 * browser's date-picker UI — a past date can still be typed in manually, so
 * the form itself has to enforce it.
 */
function futureDateValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value as string;
  if (!value) {
    return null; // `required` handles the empty case
  }
  const picked = new Date(`${value}T00:00:00`);
  if (Number.isNaN(picked.getTime())) {
    return { invalidDate: true };
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return picked < today ? { pastDate: true } : null;
}

@Component({
  selector: 'app-book-visit',
  standalone: false,
  templateUrl: './book-visit.component.html',
  styleUrl: './book-visit.component.scss'
})
export class BookVisitComponent {
  private readonly fb = inject(FormBuilder);
  private readonly data = inject(DataService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly mail = inject(FormMailService);
  private readonly route = inject(ActivatedRoute);

  readonly rooms: Room[] = this.data.rooms;
  readonly locations: PgLocation[] = this.data.locations;
  readonly slots = ['10:00 AM', '12:30 PM', '3:00 PM', '5:30 PM', '7:00 PM'];

  /** Earliest selectable day — today, in the visitor's own timezone. */
  readonly today = localISODate(new Date());

  /** Latest selectable day — 3 months out, so the picker stays sensible. */
  readonly maxDate = localISODate(
    new Date(new Date().setMonth(new Date().getMonth() + 3))
  );

  readonly steps = [
    {
      icon: 'edit_calendar',
      title: 'Pick a day & time',
      text: 'Choose a slot that works for you — mornings, evenings and weekends included. It takes under a minute.'
    },
    {
      icon: 'directions_walk',
      title: 'Take the guided tour',
      text: 'A resident host walks you through the rooms and common areas. Ask us anything — no scripts.'
    },
    {
      icon: 'vpn_key',
      title: 'Reserve when ready',
      text: 'Loved it? Block your room with a fully refundable ₹2,000 token. No brokerage, no pressure, no fine print.'
    }
  ];

  readonly perks = [
    { icon: 'schedule', label: '30–40 minute tour' },
    { icon: 'coffee', label: 'Chai & snacks on us' },
    { icon: 'group', label: 'Meet current residents' },
    { icon: 'currency_rupee', label: 'Zero obligation' }
  ];

  submitting = false;
  submitted = false;

  readonly form = this.fb.nonNullable.group({
    location: ['', Validators.required],
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s()]{10,15}$/)]],
    email: ['', [Validators.email]],
    roomType: ['', Validators.required],
    date: ['', [Validators.required, futureDateValidator]],
    slot: ['', Validators.required],
    notes: ['']
  });

  constructor(seo: SeoService) {
    seo.update(
      'Book a free visit',
      'Schedule a free guided tour of Tridev Heights PG in Rabale or Ghansoli, Navi Mumbai. Pick a slot, meet the residents and see the rooms — zero obligation.'
    );

    // Pre-fill from links like /book-visit?location=ghansoli&room=double-sharing-room
    const params = this.route.snapshot.queryParamMap;
    const location = params.get('location');
    const room = params.get('room');
    if (this.data.isLocationId(location)) {
      this.form.patchValue({ location });
    }
    if (room && this.rooms.some((r) => r.slug === room)) {
      this.form.patchValue({ roomType: room });
    }
  }

  /** The location currently picked in the form, if any. */
  get selectedLocation(): PgLocation | undefined {
    return this.data.getLocation(this.form.controls.location.value);
  }

  pickLocation(location: PgLocation): void {
    this.form.patchValue({ location: location.id });
    this.form.controls.location.markAsTouched();
  }

  get contact() {
    return this.data.contact;
  }

  get summary() {
    const v = this.form.getRawValue();
    const room = this.rooms.find((r) => r.slug === v.roomType);
    return {
      location: this.selectedLocation,
      name: v.name,
      room: room ? room.typeLabel : 'Any room',
      date: v.date,
      slot: v.slot
    };
  }

  invalid(control: string): boolean {
    const c = this.form.get(control);
    return !!c && c.invalid && (c.dirty || c.touched);
  }

  pickSlot(slot: string): void {
    this.form.patchValue({ slot });
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting = true;

    const v = this.form.getRawValue();
    const room = this.rooms.find((r) => r.slug === v.roomType);

    const location = this.data.getLocation(v.location);

    const ok = await this.mail.send(`Tridev Heights — New Visit Booking (${location?.area ?? v.location})`, {
      location: location ? `${location.area} — ${location.address}` : v.location,
      name: v.name,
      phone: v.phone,
      email: v.email || 'Not provided',
      room_interested_in: room ? room.typeLabel : v.roomType,
      visit_date: v.date,
      time_slot: v.slot,
      notes: v.notes || '—'
    });

    this.submitting = false;

    if (ok) {
      this.submitted = true;
      this.snackBar.open('Visit request received! We\'ll confirm on WhatsApp shortly.', 'Great', {
        duration: 5000
      });
    } else {
      this.snackBar.open('Could not send right now. Please WhatsApp or call us instead.', 'Close', {
        duration: 6000
      });
    }
  }

  bookAnother(): void {
    this.submitted = false;
    const location = this.form.controls.location.value;
    this.form.reset();
    this.form.patchValue({ location });
  }
}
