import Link from 'next/link';

export default function Login() {
  return (
    <div className="min-h-screen bg-bgMain text-textMain flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link href="/">
          <h2 className="text-center text-3xl font-extrabold bg-gradient-to-r from-primary to-textMain text-transparent bg-clip-text">
            PropFirm Elite
          </h2>
        </Link>
        <h2 className="mt-6 text-center text-2xl font-bold text-textMain">
          Inicia sesión en tu cuenta
        </h2>
        <p className="mt-2 text-center text-sm text-textMuted">
          O{' '}
          <Link href="/register" className="font-medium text-primary hover:text-primaryHover transition-colors">
            regístrate para empezar tu evaluación
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-bgGlass border border-borderGlass py-8 px-4 shadow sm:rounded-xl sm:px-10">
          <form className="space-y-6" action="#" method="POST">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-textMain">
                Correo Electrónico
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="appearance-none block w-full px-3 py-2 border border-borderGlass rounded-md shadow-sm bg-transparent placeholder-textMuted focus:outline-none focus:ring-primary focus:border-primary sm:text-sm transition-colors text-textMain"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-textMain">
                Contraseña
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="appearance-none block w-full px-3 py-2 border border-borderGlass rounded-md shadow-sm bg-transparent placeholder-textMuted focus:outline-none focus:ring-primary focus:border-primary sm:text-sm transition-colors text-textMain"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-primary focus:ring-primary border-borderGlass rounded bg-bgGlass"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-textMuted">
                  Recordarme
                </label>
              </div>

              <div className="text-sm">
                <Link href="/forgot-password" className="font-medium text-primary hover:text-primaryHover transition-colors">
                  ¿Olvidaste tu contraseña?
                </Link>
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-bold text-black bg-primary hover:bg-primaryHover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
              >
                Ingresar
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-borderGlass" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-bgGlass text-textMuted">O continuar con</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div>
                <a
                  href="#"
                  className="w-full inline-flex justify-center py-2 px-4 border border-borderGlass rounded-md shadow-sm bg-transparent text-sm font-medium text-textMain hover:bg-bgGlassHover transition-colors"
                >
                  <span className="sr-only">Inicia sesión con Google</span>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                    />
                  </svg>
                </a>
              </div>

              <div>
                <a
                  href="#"
                  className="w-full inline-flex justify-center py-2 px-4 border border-borderGlass rounded-md shadow-sm bg-transparent text-sm font-medium text-textMain hover:bg-bgGlassHover transition-colors"
                >
                  <span className="sr-only">Inicia sesión con Apple</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 0C4.477 0 0 4.477 0 10s4.477 10 10 10 10-4.477 10-10S15.523 0 10 0zM14.243 14.243A5.969 5.969 0 0110 16a5.969 5.969 0 01-4.243-1.757A5.969 5.969 0 014 10a5.969 5.969 0 011.757-4.243A5.969 5.969 0 0110 4a5.969 5.969 0 014.243 1.757A5.969 5.969 0 0116 10a5.969 5.969 0 01-1.757 4.243z" />
                    <path d="M10 5a1 1 0 00-1 1v3H6a1 1 0 100 2h3v3a1 1 0 102 0v-3h3a1 1 0 100-2h-3V6a1 1 0 00-1-1z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
