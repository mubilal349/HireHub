import Container from "../layout/Container";

function AuthLayout({ children, maxWidth = "max-w-lg", className = "" }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 transition-colors dark:bg-slate-950 sm:px-6">
      <Container>
        <div className={`mx-auto w-full ${maxWidth} ${className}`}>
          {children}
        </div>
      </Container>
    </main>
  );
}

export default AuthLayout;
