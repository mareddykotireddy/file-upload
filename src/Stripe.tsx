import React, { useCallback, useState, useEffect } from "react";
import { loadStripe } from '@stripe/stripe-js';
import {
    EmbeddedCheckoutProvider,
    EmbeddedCheckout
} from '@stripe/react-stripe-js';
import { message } from 'antd';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "pk_test_51BTUDGJAJfZb9HEBwDg86TN1KNprHjkfipXmEDMb0gSCassK5T3ZfxsAbcgKVmAIXF7oZ6ItlZZbXO6idTHE67IM007EwQ4uN3");

interface StripeCheckoutProps {
    clientSecret: string;
    onSuccess?: () => void;
    onError?: (error: string) => void;
}

const StripeCheckout: React.FC<StripeCheckoutProps> = ({
    clientSecret,
    onSuccess,
    onError
}) => {
    const [status, setStatus] = useState<string | null>(null);

    const fetchClientSecret = useCallback(() => {
        return Promise.resolve(clientSecret);
    }, [clientSecret]);

    const options = { fetchClientSecret };

    useEffect(() => {
        // Listen for payment completion
        const handlePaymentSuccess = () => {
            setStatus('complete');
            message.success('Payment completed successfully!');
            onSuccess?.();
        };

        const handlePaymentError = (error: string) => {
            setStatus('error');
            message.error(`Payment failed: ${error}`);
            onError?.(error);
        };

        // You can add event listeners here if needed
        // This is a simplified version - Stripe will handle most of this automatically

        return () => {
            // Cleanup if needed
        };
    }, [onSuccess, onError]);

    if (!clientSecret) {
        return (
            <div style={{
                padding: '20px',
                textAlign: 'center',
                color: '#fff'
            }}>
                Loading payment form...
            </div>
        );
    }

    return (
        <div id="checkout" style={{ width: '100%', minHeight: '400px' }}>
            <EmbeddedCheckoutProvider
                stripe={stripePromise}
                options={options}
            >
                <EmbeddedCheckout />
            </EmbeddedCheckoutProvider>
        </div>
    );
};

export default StripeCheckout;
