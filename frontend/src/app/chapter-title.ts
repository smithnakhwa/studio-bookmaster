import { Component, inject } from '@angular/core';
import { ChapterTitleService } from './chapter-title.service';
import { ToolbarModule } from 'primeng/toolbar';
import { ButtonModule } from 'primeng/button';
import { PopoverModule } from 'primeng/popover';
import { MessageService } from 'primeng/api';
import { Data } from './data';

@Component({
  selector: 'app-chapter-title',
  template: `<p-toolbar>
    <span>{{ title() }}</span>
    <ng-template #end>
      <p-button label="AI Assistant" (click)="op.toggle($event)" size="small" />
      <p-popover #op>
        <div class="content">
          <textarea rows="5" cols="30" pTextarea #prompt></textarea>
          <p-button label="Submit" (click)="submit(prompt.value)" />
        </div>
      </p-popover>
    </ng-template>
  </p-toolbar>`,
  styles: `
    .content {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      align-items: end;
    }
  `,
  imports: [ToolbarModule, ButtonModule, PopoverModule],
})
export class ChapterTitle {
  private readonly data = inject(Data);
  private readonly messageService = inject(MessageService);
  protected readonly title = inject(ChapterTitleService).title;

  submit(text: string) {
    this.data.ask(text).subscribe({
      next: (result) => this.messageService.add({
        severity: 'success',
        summary: 'AI Assistant',
        detail: result.message,
      }),
      error: () => this.messageService.add({
        severity: 'error',
        summary: 'AI Assistant',
        detail: 'The assistant could not process your request.',
      }),
    });
  }
}
