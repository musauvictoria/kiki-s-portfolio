import { Component, OnDestroy } from '@angular/core';
import { ProjectGalleryComponent } from './components/project-gallery.component';
import { SiteHeaderComponent } from './components/site-header.component';
import { CONTACT_EMAIL, LINKEDIN_URL, SKILLS } from './data/portfolio.data';

@Component({
  imports: [ProjectGalleryComponent, SiteHeaderComponent],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App implements OnDestroy {
  protected readonly skills = SKILLS;
  protected readonly contactEmail = CONTACT_EMAIL;
  protected readonly linkedinUrl = LINKEDIN_URL;
  protected readonly currentYear = new Date().getFullYear();
  protected formStatus = '';
  protected profilePhotoUrl = '/projects/profile-placeholder.svg';
  protected profilePhotoSelected = false;
  protected profilePhotoError = '';
  private profilePhotoObjectUrl: string | null = null;
  private readonly maxProfilePhotoSize = 10 * 1024 * 1024;
  private readonly allowedProfilePhotoTypes = new Set([
    'image/avif',
    'image/gif',
    'image/jpeg',
    'image/png',
    'image/webp',
  ]);

  protected onProfilePhotoSelected(event: Event): void {
    const input = event.currentTarget;
    if (!(input instanceof HTMLInputElement)) {
      return;
    }

    const file = input.files?.[0];
    input.value = '';
    if (!file) {
      return;
    }

    if (!this.allowedProfilePhotoTypes.has(file.type)) {
      this.profilePhotoError = 'Choose a JPEG, PNG, WebP, AVIF, or GIF image.';
      return;
    }
    if (file.size > this.maxProfilePhotoSize) {
      this.profilePhotoError = 'Choose an image smaller than 10 MB.';
      return;
    }

    if (this.profilePhotoObjectUrl) {
      URL.revokeObjectURL(this.profilePhotoObjectUrl);
    }
    this.profilePhotoObjectUrl = URL.createObjectURL(file);
    this.profilePhotoUrl = this.profilePhotoObjectUrl;
    this.profilePhotoSelected = true;
    this.profilePhotoError = '';
  }

  ngOnDestroy(): void {
    if (this.profilePhotoObjectUrl) {
      URL.revokeObjectURL(this.profilePhotoObjectUrl);
    }
  }

  protected sendMessage(event: SubmitEvent): void {
    event.preventDefault();
    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement)) {
      return;
    }

    const fields = new FormData(form);
    const subject = String(fields.get('subject'));
    const body = [
      `From: ${String(fields.get('name'))} (${String(fields.get('email'))})`,
      '',
      String(fields.get('message')),
    ].join('\n');
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    this.formStatus = 'Opening your email app with this message…';
    window.location.href = mailto;
  }
}
