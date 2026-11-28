import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Plus, CheckCircle2, LogOut } from "lucide-react";
import { useCurrentWorker, useLogoutWorker } from "../../lib/queries";
import type { Order } from "../../lib/api";
import OrdersList from "../../components/OrdersList";
import OrderDetails from "../../components/OrderDetails";
import OrderReceipt from "../../components/OrderReceipt";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card } from "@/components/ui/card";

interface NavigationState {
    usr?: {
        successMessage?: string;
        order?: Order;
    };
}

export default function Orders() {
    // Initialize state from navigation state if present
    const initialState = (() => {
        const state = window.history.state as NavigationState;
        if (state?.usr?.successMessage) {
            // Clear the state immediately to prevent re-initialization
            window.history.replaceState({}, document.title);
            return {
                successMessage: state.usr.successMessage,
                showReceipt: !!state.usr.order,
                createdOrder: state.usr.order || null,
                refreshTrigger: 1,
            };
        }
        return {
            successMessage: "",
            showReceipt: false,
            createdOrder: null,
            refreshTrigger: 0,
        };
    })();

    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [showReceipt, setShowReceipt] = useState(initialState.showReceipt);
    const [createdOrder, setCreatedOrder] = useState<Order | null>(initialState.createdOrder);
    const [successMessage, setSuccessMessage] = useState(initialState.successMessage);
    const [refreshTrigger, setRefreshTrigger] = useState(initialState.refreshTrigger);
    const navigate = useNavigate();

    const { data: worker } = useCurrentWorker();
    const { mutate: logoutWorker, isPending: isLoggingOut } = useLogoutWorker({
        onSuccess: () => {
            navigate("/login");
        },
    });

    // Keyboard shortcut: N to create new order
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Only trigger if no input/textarea is focused and no modifier keys
            const target = e.target as HTMLElement;
            const isInputFocused =
                target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable;

            if (!isInputFocused && e.key === "n" && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey) {
                e.preventDefault();
                navigate("/orders/new");
            }
            // Escape to close modals
            if (e.key === "Escape") {
                setSelectedOrder(null);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [navigate]);

    // Auto-clear success message after 5 seconds
    useEffect(() => {
        if (successMessage) {
            const timer = setTimeout(() => {
                setSuccessMessage("");
            }, 5000);

            return () => clearTimeout(timer);
        }
    }, [successMessage]);

    const handleLogout = () => {
        logoutWorker();
    };

    const handleCloseReceipt = () => {
        setShowReceipt(false);
        setCreatedOrder(null);
    };

    const handleOrderUpdate = () => {
        setSuccessMessage("Order status updated successfully!");
        setRefreshTrigger((prev) => prev + 1);

        // Clear success message after 5 seconds
        setTimeout(() => {
            setSuccessMessage("");
        }, 5000);
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-card shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold">TechLaundry</h1>
                            {worker && <p className="text-sm text-muted-foreground mt-1">Welcome, {worker.fullName}</p>}
                        </div>
                        <Button onClick={handleLogout} disabled={isLoggingOut} variant="secondary">
                            <LogOut className="h-4 w-4" />
                            {isLoggingOut ? "Logging out..." : "Logout"}
                        </Button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Success Message */}
                {successMessage && (
                    <Alert className="mb-6 border-green-600/20 bg-green-50 dark:bg-green-950">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        <AlertDescription className="text-green-800 dark:text-green-200">
                            {successMessage}
                        </AlertDescription>
                    </Alert>
                )}

                {/* Create Order Button */}
                <div className="flex justify-end mb-6">
                    <Button onClick={() => navigate("/orders/new")} size="lg">
                        <Plus className="h-5 w-5" />
                        Create New Order
                        <span className="text-xs opacity-70 ml-2">Press N</span>
                    </Button>
                </div>

                {/* Orders List */}
                <Card className="p-6">
                    <h2 className="text-2xl font-bold mb-6">Orders</h2>
                    <OrdersList
                        onOrderSelect={setSelectedOrder}
                        refreshTrigger={refreshTrigger}
                        isModalOpen={!!selectedOrder || showReceipt}
                    />
                </Card>

                {/* Order Details Modal */}
                {selectedOrder && (
                    <OrderDetails
                        order={selectedOrder}
                        onClose={() => setSelectedOrder(null)}
                        onUpdate={handleOrderUpdate}
                        onPrintReceipt={(order) => {
                            setCreatedOrder(order);
                            setShowReceipt(true);
                        }}
                    />
                )}

                {/* Order Receipt Modal */}
                {showReceipt && createdOrder && (
                    <OrderReceipt order={createdOrder} onClose={handleCloseReceipt} autoPrint={false} />
                )}
            </main>
        </div>
    );
}
