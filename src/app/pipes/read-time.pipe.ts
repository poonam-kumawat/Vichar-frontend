import { Pipe, PipeTransform } from '@angular/core';

// Estimates reading time from blog HTML at ~200 words per minute
@Pipe({
  name: 'readTime',
  standalone: true,
})
export class ReadTimePipe implements PipeTransform {
  transform(html: string | null | undefined): string {
    const text = (html || '').replace(/<[^>]*>/g, ' ');
    const words = text.split(/\s+/).filter(Boolean).length;
    return `${Math.max(1, Math.ceil(words / 200))} min read`;
  }
}
