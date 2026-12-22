import { CheckoutHeader } from "@/components/checkout/CheckoutHeader";
import { CheckoutFooter } from "@/components/checkout/CheckoutFooter";
import { Stepper } from "@/components/checkout/Stepper";
import { PaymentStep } from "@/components/checkout/PaymentStep";

export default function CheckoutV2() {
  return (
    <div className="flex min-h-screen flex-col">
      <CheckoutHeader />
      <main className="mx-auto w-full max-w-[1280px] flex-1 px-6 pb-12 lg:px-0">
        <Stepper />
        <PaymentStep />
      </main>
      <CheckoutFooter />
    </div>
  );
}
