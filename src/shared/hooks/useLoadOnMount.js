import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

// Reusable hook: dispatch a thunk once, only if data was never requested.
export function useLoadOnMount(status, thunk) {
  const dispatch = useDispatch();
  useEffect(() => {
    if (status === 'idle') dispatch(thunk());
  }, [status, thunk, dispatch]);
}
