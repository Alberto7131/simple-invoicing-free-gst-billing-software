import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const page = readFileSync(path.resolve(__dirname, 'InvoicesPageView.tsx'), 'utf8');
const styles = readFileSync(path.resolve(__dirname, '../../styles.css'), 'utf8');

describe('stock shortage scroll on refusal (#1696)', () => {
  it('attaches stockShortageRef to the stock-shortage alert', () => {
    expect(page).toContain('const stockShortageRef = useRef<HTMLDivElement>(null);');
    expect(page).toContain(
      '<div ref={stockShortageRef} className="form-error stock-shortage" role="alert" data-testid="stock-shortage">',
    );
  });

  it('scrolls stockShortageRef into view when stockShortage is set', () => {
    expect(page).toMatch(
      /useEffect\(\(\) => \{\s*if \(!stockShortage\) return;\s*stockShortageRef\.current\?\.scrollIntoView\(\{\s*block: 'center',\s*behavior: prefersReducedMotion\(\) \? 'auto' : 'smooth',\s*\}\);\s*\}, \[stockShortage\]\);/,
    );
  });

  it('gives .stock-shortage scroll-margin-block globally and on phone screens', () => {
    expect(styles).toContain('.invoice-composer-page .stock-shortage { scroll-margin-block: 96px 16px; }');
    expect(styles).toMatch(
      /@media \(max-width: 767px\) \{[\s\S]*?\.invoice-composer-page \.stock-shortage \{ scroll-margin-block: 80px 180px; \}/,
    );
  });
});
