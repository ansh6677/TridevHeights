import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { DataService } from '../../../core/services/data.service';
import { SeoService } from '../../../core/services/seo.service';
import { GalleryImage, Room } from '../../../core/models';

@Component({
  selector: 'app-room-details',
  standalone: false,
  templateUrl: './room-details.component.html',
  styleUrls: ['./room-details.component.scss']
})
export class RoomDetailsComponent implements OnInit, OnDestroy {
  room?: Room;
  roomGallery: GalleryImage[] = [];
  relatedRooms: Room[] = [];

  private sub?: Subscription;

  constructor(
    private data: DataService,
    private route: ActivatedRoute,
    private router: Router,
    private seo: SeoService
  ) {}

  ngOnInit(): void {
    this.sub = this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug') ?? '';
      const room = this.data.getRoomBySlug(slug);

      if (!room) {
        this.router.navigate(['/404']);
        return;
      }

      this.room = room;
      this.relatedRooms = this.data.getRelatedRooms(slug);
      this.roomGallery = room.gallery.map((src, i) => ({
        src,
        alt: `${room.name} — photo ${i + 1}`,
        category: room.typeLabel,
        span: i === 0 ? 'wide' : ''
      }));
      this.seo.update(`${room.name} — ₹${room.price.toLocaleString('en-IN')}/month`, room.tagline);
      window.scrollTo({ top: 0 });
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
