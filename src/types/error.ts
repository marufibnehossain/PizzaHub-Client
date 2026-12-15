export interface RouteErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
    unstable_retry?: () => void;
}