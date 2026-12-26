/** The number of coins. It changes several times a second, right over a game that has no time to spare, so nothing's
 * ever written: every digit is there from the start, painted once in white and once in gold, and they're only moved
 * about. That can be left to the graphics; new text would have to be laid out and painted again for each coin. */
export class Score {
  private places: HTMLElement[][];
  private shown = 0;
  private jump: Animation[] = [];

  constructor(private el: HTMLElement) {
    const [white, gold] = [...el.children].map((set) => [...set.children].map((place) => place.firstElementChild as HTMLElement)) as [HTMLElement[], HTMLElement[]];
    this.places = white.map((strip, i) => [strip, gold[i]!]);
  }

  set(n: number) {
    if (n === this.shown) return;
    this.shown = n;
    const { places, el } = this;
    const digits = String(Math.min(n, 10 ** places.length - 1));
    const spare = places.length - digits.length;
    places.forEach((strips, i) => {
      // The last on each strip is a blank
      const move = `translateY(${(-100 / 11) * (i < spare ? 10 : Number(digits[i - spare]))}%)`;
      for (const s of strips) if (s.style.transform !== move) s.style.transform = move;
    });
    // Whatever's left over is on the left
    const shift = `translateX(${(-50 / places.length) * spare}%)`;
    for (const set of el.children as HTMLCollectionOf<HTMLElement>) if (set.style.transform !== shift) set.style.transform = shift;
  }

  /** A jump and a flash of gold, for each coin. */
  pop() {
    if (!this.jump.length) {
      const how = { duration: 260, easing: 'cubic-bezier(0.2, 0.9, 0.3, 1)' };
      this.jump = [this.el.animate([{ transform: 'scale(1.24)' }, { transform: 'none' }], how), this.el.lastElementChild!.animate([{ opacity: 1 }, { opacity: 0 }], how)];
    }
    for (const a of this.jump) {
      a.currentTime = 0;
      a.play();
    }
  }

  /** For anyone listening. */
  tell() {
    this.el.setAttribute('aria-label', `Coins: ${this.shown}`);
  }
}
