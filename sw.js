self.addEventListener('push', event => {
    const data = event.data ? event.data.json() : {};
    const options = {
        body: data.body || 'لديك إشعار جديد',
        icon: '/icon-192.png'
    };
    event.waitUntil(
        self.registration.showNotification(data.title || 'تنبيه', options)
    );
});
self.addEventListener('notificationclick', event => {
    event.notification.close();
    event.waitUntil(
        clients.openWindow('/')
    );
});