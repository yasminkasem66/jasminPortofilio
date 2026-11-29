import { Component, ContentChildren, ElementRef, QueryList, TemplateRef } from "@angular/core";
import { TabComponent } from "./tab/tab.component";

@Component({
    selector: "app-tabs-group",
    templateUrl: "./tabs-group.component.html",
    styleUrls: ["./tabs-group.component.scss"],
    standalone: false
})
export class TabsGroupComponent {
  @ContentChildren(TabComponent) tabs?: QueryList<TabComponent>;
  selectedIndex = 0;

  constructor(private host: ElementRef<HTMLElement>) {}

  selectTab(index: number): void {
    this.selectedIndex = index;
    // keep the active tab visible in the horizontal (mobile) scroller
    const btn = this.host.nativeElement.querySelectorAll<HTMLElement>('[role="tab"]')[index];
    btn?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
  }

  /** Arrow-key navigation between tabs (WAI-ARIA tabs pattern). */
  onKeydown(event: KeyboardEvent): void {
    const count = this.tabs?.length ?? 0;
    if (!count) return;
    const rtl = getComputedStyle(this.host.nativeElement).direction === 'rtl';
    let next: number | null = null;
    switch (event.key) {
      case 'ArrowDown': next = this.selectedIndex + 1; break;
      case 'ArrowUp': next = this.selectedIndex - 1; break;
      case 'ArrowRight': next = this.selectedIndex + (rtl ? -1 : 1); break;
      case 'ArrowLeft': next = this.selectedIndex + (rtl ? 1 : -1); break;
      case 'Home': next = 0; break;
      case 'End': next = count - 1; break;
    }
    if (next === null) return;
    event.preventDefault();
    next = (next + count) % count;
    this.selectTab(next);
    this.host.nativeElement.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  }

  getTabTemplateByIndex(index: number): TemplateRef<any> | undefined {
    return this.tabs?.get(index)?.template;
  }
}
