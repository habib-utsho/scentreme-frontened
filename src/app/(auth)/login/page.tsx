import { Suspense } from "react";

import { FullPageSpinner } from "@/components/shared/full-page-spinner";
import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <Suspense fallback={<FullPageSpinner />}>
      <LoginForm />
    </Suspense>
  );
}
