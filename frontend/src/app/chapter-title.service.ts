import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ChapterTitleService {
  readonly title = signal('Chapter 6: Studio BookMaster');
}
