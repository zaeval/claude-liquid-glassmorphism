/**
 * indexing dog, in types. Everything lives in window.IndexingDog. Builders return plain elements: append them.
 */
type Content = Node | string | number | false | null | undefined | Content[];
type Props = Record<string, unknown>;
type Tone = 'sand' | 'clay' | 'sage' | 'sky';
/** The third part is for a Select only: it can be seen, but not chosen. */
type Choice<T> = [value: T, label: string, only?: boolean];

interface ButtonProps extends Props { kind?: 'primary' | 'danger' | 'quiet'; /** Glass, for a button above the page. */ floats?: boolean; small?: boolean; icon?: boolean; /** What a screen reader says. Needed with `icon`. */ name?: string; onclick?: (e: MouseEvent) => void }
interface MenuItem { label: string; run?: () => void; danger?: boolean; chosen?: boolean }
interface Option<T = unknown> { value: T; label: string; note?: string; group?: string }
interface Series { name: string; data: number[]; color?: string; /** The time before. */ faint?: boolean }
interface Count { name: string; value: number; before?: number; color?: string }

interface IndexingDog {
  /** Makes elements: h('div.card', { onclick }, 'text', child). */
  h(tag: string, props?: Props | Content, ...children: Content[]): HTMLElement;
  svg(tag: string, props?: Props, ...children: Content[]): SVGElement;
  theme: { readonly now: 'light' | 'dark'; choose(value: 'light' | 'dark' | 'device'): void };
  /** The WebGL part. It starts by itself, unless <html data-glass-off>. */
  glass: { readonly running: boolean; start(): void; stop(): void; /** Say that a picture behind changed and the DOM did not. */ refresh(): void; wake(ms?: number): void; /** `drop` with `above` hangs beside `from`; with a place, or empty, it flies to where `el` is. Without `from` it spreads in its own middle. */ grow(el: Element, from: DOMRect | null, how?: { radius?: number; drop?: { x?: number; y?: number; above?: boolean } }): void; shrink(el: Element, to: DOMRect | null, how?: { radius?: number; drop?: { x?: number; y?: number; above?: boolean } }): Promise<void>; ripple(el: Element, by: number): void; appear(el: Element): void; vanish(el: Element): Promise<void> };

  // Actions and navigation
  Button(label: Content, props?: ButtonProps): HTMLButtonElement;
  Toolbar(...buttons: HTMLElement[]): HTMLElement;
  /** Changes the theme of the page itself. `onpick` hears which one it is now, to remember it. */
  ThemeSwitch(props?: { onpick?: (now: 'light' | 'dark') => void; name?: string }): HTMLButtonElement;
  /** Without a name it shows the logo of indexing dog. */
  TopBar(props: { mark?: Node; name?: string; items: Choice<string>[]; current?: string; tools?: HTMLElement[]; onpick?: (value: string) => void }): HTMLElement;
  Tabs<T>(value: T, options: Choice<T>[], onchange?: (value: T) => void, props?: { floats?: boolean; name?: string }): HTMLElement;
  SideNav(groups: { name: string; items: Choice<string>[] }[], current: string, props?: { name?: string }): HTMLElement;
  SelectionBar(text: Content, ...buttons: HTMLElement[]): HTMLElement;

  // Overlays
  Menu(anchor: Element, items: (MenuItem | { group: string })[], props?: { width?: number }): () => void;
  Picker<T>(anchor: Element, props: { options: Option<T>[]; onpick: (value: T, option: Option<T>) => void; hint?: string; width?: number }): () => void;
  Dialog(title: string, content: Content | ((close: () => void) => Content), props?: { wide?: boolean; keep?: boolean; from?: Element; onclose?: () => void }): () => void;
  Confirm(title: string, text: Content, action: string, work: () => unknown, props?: { from?: Element }): () => void;
  Toast(text: string, props?: { bad?: boolean; offer?: { label: string; run: () => void }; stays?: boolean }): HTMLElement;
  Tooltip: { (x: number, y: number, title: string, rows: { name: string; value: string; color?: string; faint?: boolean }[]): HTMLElement; hide(): void };

  // Fields: paper at rest, glass while somebody is in them
  Field(label: string, control: Element, note?: Content): HTMLElement;
  /** One line of text. `clear` adds a button that empties it, `pieces` are other buttons in the field. */
  Input(props?: Props & { clear?: boolean; pieces?: HTMLElement[] }): HTMLElement;
  /** The field around any other control, with the buttons that belong to it. */
  Well(control: Element, ...pieces: Content[]): HTMLElement;
  Select: { <T>(value: T, options: Choice<T>[], onchange?: (value: T) => void, props?: Props): HTMLElement; list(select: HTMLSelectElement): HTMLElement };
  Composer(props: { hint: string; action?: string; tools?: HTMLElement[]; onsend?: (text: string) => void }): HTMLElement;
  Checkbox(value: boolean, label: string, onchange?: (value: boolean) => void, props?: Props): HTMLElement;
  Switch(value: boolean, label: string, onchange?: (value: boolean) => void, props?: Props): HTMLElement;
  Slider(value: number, props?: { min?: number; max?: number; step?: number; name?: string; onchange?: (value: number) => void }): HTMLElement;

  // Paper
  Mark(): SVGElement;
  Logo(props?: { alone?: boolean }): HTMLElement;
  Greeting(title: string, text?: Content, props?: { tone?: Tone; tools?: HTMLElement[]; art?: Node | null }): HTMLElement;
  Card: { (title: string, ...content: Content[]): HTMLElement; on(tone: Tone, title: string, ...content: Content[]): HTMLElement };
  Tile(title: string, about: string, body: Node, props?: { wide?: number; high?: number; more?: string; onmore?: (button: HTMLElement) => void }): HTMLElement;
  Table<R>(columns: { label: string; right?: boolean; cell: (row: R) => Content }[], rows: R[], props?: { onrow?: (row: R) => void; empty?: string }): HTMLElement;
  Details(summary: string, content: Content, props?: { open?: boolean; badge?: HTMLElement }): HTMLElement;
  Chip(label: string, props?: { chosen?: boolean; onclick?: () => void; onremove?: () => void; adds?: boolean }): HTMLElement;
  Badge(text: string, kind?: 'on' | 'bad'): HTMLElement;
  Notice(text: string, props?: { calm?: boolean; action?: { label: string; run: () => void } }): HTMLElement;
  Empty(text: string, action?: HTMLElement): HTMLElement;
  /** The place of something that is on its way. `words` are for whoever cannot see it. */
  Skeleton(kind?: 'rows' | 'lines' | 'chart' | 'page', props?: { words?: string }): HTMLElement;
  /** The reason of a short wait without a shape. */
  Loading(words?: string): HTMLElement;
  Code(text: string, props?: { oncopy?: () => void }): HTMLElement;

  // Charts
  Chart(props: { labels: string[]; series: Series[]; shape?: 'lines' | 'bars'; /** The last value still grows. */ open?: boolean; height?: number; format?: (n: number) => string }): HTMLElement;
  Hero(numbers: { name: string; value: string; note?: Content }[]): HTMLElement;
  Ranks(rows: Count[], props?: { format?: (n: number) => string; onpick?: (row: Count) => void }): HTMLElement;
  Shares(rows: Count[], props?: { shape?: 'ring' | 'bar'; format?: (n: number) => string }): HTMLElement;
  Funnel(steps: { name: string; count: number }[], props?: { onlost?: (step: { name: string; count: number }) => void }): HTMLElement;
  Retention(cohorts: { name: string; size: number; shares: number[] }[], props?: { unit?: string }): HTMLElement;
  Calendar(days: { name: string; value: number }[], props?: { format?: (n: number) => string }): HTMLElement;
  Interval(range: [from: number, to: number], far: number, props?: { at?: number; sure?: boolean; thick?: boolean }): HTMLElement;
  Meter(share: number, props?: { name?: string }): HTMLElement;
}
declare global { interface Window { IndexingDog: IndexingDog } const IndexingDog: IndexingDog }
export {};
