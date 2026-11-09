import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { register } from '@/routes';
import { store } from '@/routes/login';

type Props = {
    status?: string;
    canResetPassword?: boolean;
};

export default function Login({ status }: Props) {
    const fillCredentials = (email: string) => {
        const emailInput = document.getElementById('email') as HTMLInputElement;
        const passInput = document.getElementById(
            'password',
        ) as HTMLInputElement;
        if (emailInput && passInput) {
            emailInput.value = email;
            passInput.value = 'password';
            emailInput.dispatchEvent(new Event('input', { bubbles: true }));
            passInput.dispatchEvent(new Event('input', { bubbles: true }));
        }
    };

    return (
        <>
            <Head title="Log in" />

            {/* Quick-fill Evaluation Accounts Box */}
            <div className="mb-5 space-y-2 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 text-xs backdrop-blur-xs">
                <div className="flex items-center justify-between font-semibold text-zinc-800">
                    <span className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                        Evaluation Accounts
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">
                        password: password
                    </span>
                </div>
                <div className="grid grid-cols-1 gap-1.5 font-mono text-[11px]">
                    <button
                        type="button"
                        onClick={() => fillCredentials('admin@ecommerce.test')}
                        className="flex items-center justify-between rounded-lg border border-zinc-200/90 bg-white/90 px-2.5 py-1.5 text-left text-zinc-700 shadow-2xs transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950"
                    >
                        <span>
                            👑 <strong className="text-zinc-900">Admin:</strong>{' '}
                            admin@ecommerce.test
                        </span>
                        <span className="font-sans text-[10px] font-semibold text-emerald-600">
                            Click to Fill
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={() => fillCredentials('owner1@ecommerce.test')}
                        className="flex items-center justify-between rounded-lg border border-zinc-200/90 bg-white/90 px-2.5 py-1.5 text-left text-zinc-700 shadow-2xs transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950"
                    >
                        <span>
                            🏪{' '}
                            <strong className="text-zinc-900">
                                Lumina Owner:
                            </strong>{' '}
                            owner1@ecommerce.test
                        </span>
                        <span className="font-sans text-[10px] font-semibold text-indigo-600">
                            Click to Fill
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={() => fillCredentials('owner2@ecommerce.test')}
                        className="flex items-center justify-between rounded-lg border border-zinc-200/90 bg-white/90 px-2.5 py-1.5 text-left text-zinc-700 shadow-2xs transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950"
                    >
                        <span>
                            🏺{' '}
                            <strong className="text-zinc-900">
                                Artisan Owner:
                            </strong>{' '}
                            owner2@ecommerce.test
                        </span>
                        <span className="font-sans text-[10px] font-semibold text-indigo-600">
                            Click to Fill
                        </span>
                    </button>
                </div>
            </div>

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
                className="flex flex-col gap-6"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-6">
                            <div className="grid gap-2">
                                <Label
                                    htmlFor="email"
                                    className="font-medium text-zinc-700"
                                >
                                    Email address
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="email"
                                    placeholder="email@example.com"
                                    className="border-zinc-200 bg-white/85 text-zinc-900 placeholder:text-zinc-400 focus-visible:border-zinc-900 focus-visible:ring-zinc-900/10"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <Label
                                    htmlFor="password"
                                    className="font-medium text-zinc-700"
                                >
                                    Password
                                </Label>
                                <PasswordInput
                                    id="password"
                                    name="password"
                                    required
                                    tabIndex={2}
                                    autoComplete="current-password"
                                    placeholder="Password"
                                    className="border-zinc-200 bg-white/85 text-zinc-900 placeholder:text-zinc-400 focus-visible:border-zinc-900 focus-visible:ring-zinc-900/10"
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="flex items-center space-x-3">
                                <Checkbox
                                    id="remember"
                                    name="remember"
                                    tabIndex={3}
                                    className="border-zinc-300 data-[state=checked]:bg-zinc-900 data-[state=checked]:text-white"
                                />
                                <Label
                                    htmlFor="remember"
                                    className="cursor-pointer text-sm font-normal text-zinc-600"
                                >
                                    Remember me
                                </Label>
                            </div>

                            <Button
                                type="submit"
                                className="mt-2 w-full bg-zinc-950 font-semibold text-white shadow-sm hover:bg-zinc-800"
                                tabIndex={4}
                                disabled={processing}
                                data-test="login-button"
                            >
                                {processing && (
                                    <Spinner className="text-white" />
                                )}
                                Log in
                            </Button>
                        </div>

                        <div className="text-center text-sm text-zinc-500">
                            Don't have an account?{' '}
                            <TextLink
                                href={register()}
                                tabIndex={5}
                                className="font-medium text-zinc-950 hover:underline"
                            >
                                Sign up
                            </TextLink>
                        </div>
                    </>
                )}
            </Form>

            {status && (
                <div className="mt-4 text-center text-sm font-medium text-emerald-600">
                    {status}
                </div>
            )}
        </>
    );
}

Login.layout = {
    title: 'Log in to your account',
    description: 'Enter your email and password below to log in',
};
