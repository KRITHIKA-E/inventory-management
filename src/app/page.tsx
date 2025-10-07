import Image from 'next/image';
import { LoginForm } from '@/components/auth/login-form';
import { Logo } from '@/components/logo';

export default function LoginPage() {
  return (
    <div className="relative min-h-screen w-full lg:grid lg:grid-cols-2">
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-6 lg:p-8">
        <div className="mx-auto w-full max-w-sm space-y-8">
          <div className="flex flex-col items-center space-y-4">
            <Logo />
            <div className="text-center">
              <h2 className="font-headline text-2xl font-bold tracking-tight text-foreground">
                Welcome Back, Seller!
              </h2>
              <p className="mt-2 text-muted-foreground">
                Sign in to manage your inventory.
              </p>
            </div>
          </div>
          <LoginForm />
          <p className="px-8 text-center text-sm text-muted-foreground">
            By clicking continue, you agree to our{' '}
            <a
              href="#"
              className="underline underline-offset-4 hover:text-primary"
            >
              Terms of Service
            </a>{' '}
            and{' '}
            <a
              href="#"
              className="underline underline-offset-4 hover:text-primary"
            >
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
      <div className="relative hidden bg-muted lg:block">
        <Image
          src="https://picsum.photos/seed/inventory/1200/1800"
          alt="E-commerce warehouse with shelves of boxes"
          data-ai-hint="warehouse inventory"
          fill
          className="object-cover dark:brightness-[0.3]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
        <div className="absolute bottom-8 left-8 right-8 rounded-lg bg-black/50 p-6 text-white backdrop-blur-sm">
          <h3 className="font-headline text-3xl font-bold">
            "The secret of getting ahead is getting started."
          </h3>
          <p className="mt-2 text-lg text-gray-300">- Mark Twain</p>
        </div>
      </div>
    </div>
  );
}
