import { useCallback, useEffect, useState } from 'react';
import { findScenario, type Scenario } from '../domain/statuses';

const PARAM = 'state';

/** Демо-состояние хранится в ?state=… — им удобно делиться ссылкой. */
export function useScenario(): [Scenario, (id: string) => void] {
  const [scenario, setScenario] = useState(() =>
    findScenario(new URLSearchParams(window.location.search).get(PARAM)),
  );

  const select = useCallback((id: string) => {
    const next = findScenario(id);
    setScenario(next);
    const url = new URL(window.location.href);
    url.searchParams.set(PARAM, next.id);
    window.history.replaceState(null, '', url);
  }, []);

  useEffect(() => {
    const onPop = () => setScenario(findScenario(new URLSearchParams(window.location.search).get(PARAM)));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  return [scenario, select];
}
