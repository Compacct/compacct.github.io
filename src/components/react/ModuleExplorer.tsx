import { useState } from 'preact/hooks';
import { Fragment, type ComponentChildren } from 'preact';

export default function ModuleExplorer({ mods, art }: { mods: { name: string; text: string }[]; art?: ComponentChildren }) {
  const [i, setI] = useState(0);
  const cur = mods[i];
  const select = (k: number, btn: HTMLElement) => {
    setI(k);
    // On phones, closing the item above can push the tapped one under the sticky header
    requestAnimationFrame(() => { if (btn.getBoundingClientRect().top < 76) btn.scrollIntoView({ block: 'start' }); });
  };
  return (
    <div className="mx">
      <div className="mx__list" role="group" aria-label="Modules">
        {mods.map((m, k) => (
          <Fragment key={m.name}>
            <button
              type="button"
              aria-pressed={k === i}
              className="mx__item"
              onClick={(e) => select(k, e.currentTarget)}
              onMouseEnter={() => { if (window.matchMedia('(min-width: 981px)').matches) setI(k); }}
            >
              <span>{String(k + 1).padStart(2, '0')}</span>
              <span>{m.name}</span>
              <span aria-hidden="true" style={{ color: 'var(--blue)' }}>→</span>
            </button>
            {k === i && (
              <div className="mx__inline">
                <p>{m.text}</p>
                <a className="btn btn--primary" style={{ alignSelf: 'flex-start' }} href="/book-a-demo/">Book A Demo <i>→</i></a>
              </div>
            )}
          </Fragment>
        ))}
      </div>
      <div className="card mx__panel" aria-live="polite">
        {art}
        <div>
          <h3>{cur.name}</h3>
          <p>{cur.text}</p>
          <a className="btn btn--primary" style={{ alignSelf: 'flex-start', marginTop: 8 }} href="/book-a-demo/">Book A Demo <i>→</i></a>
        </div>
      </div>
    </div>
  );
}
