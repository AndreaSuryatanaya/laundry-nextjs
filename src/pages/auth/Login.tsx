import { useState, useEffect, useRef } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router";
import { Loader2 } from "lucide-react";
import { useLoginWorker } from "../../lib/queries";
import { queryKeys } from "../../lib/queries";
import type { LoginCredentials } from "../../lib/api";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function Login() {
    const [credentials, setCredentials] = useState<LoginCredentials>({
        email: "",
        password: "",
    });
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const emailInputRef = useRef<HTMLInputElement>(null);

    const {
        mutate: loginWorker,
        isPending,
        error,
    } = useLoginWorker({
        onSuccess: (result) => {
            queryClient.setQueryData(queryKeys.currentWorker, result.user);
            // Successfully logged in, redirect to orders page
            navigate("/orders");
        },
    });

    useEffect(() => {
        // Focus email input on mount
        emailInputRef.current?.focus();
    }, []);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        loginWorker(credentials);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        // Allow Enter to submit form
        if (e.key === "Enter" && !isPending) {
            e.preventDefault();
            handleSubmit(e as unknown as FormEvent);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 to-slate-100 p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center space-y-2">
                    <CardTitle className="text-3xl font-bold">TechLaundry</CardTitle>
                    <CardDescription>Login Kasir</CardDescription>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleSubmit} onKeyDown={handleKeyDown} className="space-y-6">
                        {error && (
                            <Alert variant="destructive">
                                <AlertDescription>{error.message}</AlertDescription>
                            </Alert>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                ref={emailInputRef}
                                type="email"
                                id="email"
                                value={credentials.email}
                                onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                                required
                                disabled={isPending}
                                placeholder="Enter your email"
                                autoComplete="email"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                                type="password"
                                id="password"
                                value={credentials.password}
                                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                                required
                                disabled={isPending}
                                placeholder="Enter your password"
                                autoComplete="current-password"
                            />
                        </div>

                        <Button type="submit" disabled={isPending} className="w-full" size="lg">
                            {isPending ? (
                                <>
                                    <Loader2 className="animate-spin" />
                                    Logging in...
                                </>
                            ) : (
                                <>
                                    Login
                                    <span className="text-xs opacity-70">↵ Enter</span>
                                </>
                            )}
                        </Button>
                    </form>
                </CardContent>

                <CardFooter className="flex flex-col space-y-4">
                    <div className="w-full rounded-lg border bg-muted/40 p-4 text-sm">
                        <p className="mb-3 text-center font-semibold">Akun Kasir Demo (Role: Admin)</p>
                        <div className="space-y-3">
                            <div>
                                <p className="font-medium">Admin Demo</p>
                                <p className="text-muted-foreground">Email: admin@fastlaundry.demo</p>
                                <p className="text-muted-foreground">Password: admin123</p>
                            </div>
                        </div>
                    </div>

                    <div className="text-center pt-4 border-t w-full">
                        <p className="text-xs text-muted-foreground">
                            Keyboard shortcuts: <kbd className="px-2 py-1 bg-muted rounded text-xs">Tab</kbd> to
                            navigate, <kbd className="px-2 py-1 bg-muted rounded text-xs">Enter</kbd> to submit
                        </p>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}
