import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/config';

export function useFirebaseSession() {
  const [activeUser, setActiveUser] = useState(undefined);

  useEffect(() => {
    const stopListening = onAuthStateChanged(auth, (nextActiveUser) => {
      setActiveUser(nextActiveUser);
    });

    return stopListening;
  }, []);

  return activeUser;
}