import { useEffect, useState } from 'react';
import WebApp from '@twa-dev/sdk';

export function useTelegramInit() {
    const [isTelegramWebapp, setIsTelegramWebapp] = useState(false);
    const [user, setUser] = useState<{ id?: number; first_name?: string } | null>(null);

    useEffect(() => {
        // Check if the app is opened inside Telegram
        if (WebApp.initData) {
            WebApp.ready();
            WebApp.expand(); // Expand to full height

            setIsTelegramWebapp(true);

            if (WebApp.initDataUnsafe?.user) {
                setUser(WebApp.initDataUnsafe.user);
            }
        }
    }, []);

    return { isTelegramWebapp, user };
}
