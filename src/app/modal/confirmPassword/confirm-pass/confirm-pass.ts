import { AfterViewInit, Component, ElementRef, EventEmitter, HostListener, Output, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-confirm-pass',
  imports: [RouterLink],
  templateUrl: './confirm-pass.html',
  styleUrl: './confirm-pass.css',
})
export class ConfirmPass implements AfterViewInit {
  @Output() closeModal = new EventEmitter<void>();
  @ViewChild('cancelButton') private cancelButton?: ElementRef<HTMLButtonElement>;

  ngAfterViewInit() {
    this.cancelButton?.nativeElement.focus();
  }

  trapFocus(event: KeyboardEvent) {
    if (event.key !== 'Tab') return;

    const dialog = event.currentTarget as HTMLElement;
    const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('button:not(:disabled), a[href]'));
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.closeModal.emit();
  }
}
