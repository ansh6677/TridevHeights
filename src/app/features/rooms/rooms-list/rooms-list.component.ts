import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { DataService } from '../../../core/services/data.service';
import { SeoService } from '../../../core/services/seo.service';
import { PgLocation, Room } from '../../../core/models';

interface TypeFilter {
  value: string;
  label: string;
}

@Component({
  selector: 'app-rooms-list',
  standalone: false,
  templateUrl: './rooms-list.component.html',
  styleUrls: ['./rooms-list.component.scss']
})
export class RoomsListComponent implements OnInit, OnDestroy {
  rooms: Room[] = [];
  activeType = 'all';
  maxBudget = 0;
  /** Set when the visitor arrived from the home search with a location picked. */
  location?: PgLocation;

  readonly types: TypeFilter[] = [
    { value: 'all', label: 'All rooms' },
    { value: 'triple', label: 'Triple sharing' },
    { value: 'twin', label: 'Double sharing' },
    { value: 'single', label: 'Single (private)' }
  ];

  private sub?: Subscription;

  constructor(public data: DataService, private route: ActivatedRoute, private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update(
      'Rooms & Suites',
      'Triple sharing, double sharing and private single rooms at Tridev Heights PG, Rabale & Ghansoli — AC and non-AC options, fully furnished, same rent at both locations.'
    );
    this.rooms = this.data.rooms;

    this.sub = this.route.queryParamMap.subscribe((params) => {
      const type = params.get('type');
      if (type && this.types.some((t) => t.value === type)) {
        this.activeType = type;
      }
      this.location = this.data.getLocation(params.get('location'));
      const budget = Number(params.get('budget'));
      this.maxBudget = Number.isFinite(budget) && budget > 0 ? budget : 0;
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  get filteredRooms(): Room[] {
    return this.rooms.filter(
      (room) =>
        (this.activeType === 'all' || room.type === this.activeType) &&
        (this.maxBudget === 0 || room.price <= this.maxBudget)
    );
  }

  setType(type: string): void {
    this.activeType = type;
  }

  setLocation(location?: PgLocation): void {
    this.location = location;
  }

  clearBudget(): void {
    this.maxBudget = 0;
  }
}
