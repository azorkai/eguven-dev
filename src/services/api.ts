export const api = {
    contact: {
        send: async (data: {
            name: string;
            email: string;
            message: string;
            token: string;
            /* Honeypot value and the moment the form was rendered: spam signals the server reads. */
            company?: string;
            startedAt?: number;
        }) => {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            if (!response.ok) throw new Error('Failed to send message');
            return response.json();
        },
    },
};
