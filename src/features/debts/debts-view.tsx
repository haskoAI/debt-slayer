"use client";

import { useState } from "react";
import { Swords } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/motion";
import { DebtCard } from "./debt-card";
import { AddDebtDialog } from "./add-debt-dialog";
import { PaymentDialog } from "./payment-dialog";
import { StrategySimulator } from "./strategy-simulator";
import { useAppStore } from "@/store/useAppStore";
import { useHydrated } from "@/hooks/use-hydrated";
import { useFinancials } from "@/hooks/use-financials";
import { formatCurrency, formatPercent } from "@/utils/format";
import type { Debt } from "@/types";

export function DebtsView() {
  const hydrated = useHydrated();
  const debts = useAppStore((s) => s.debts);
  const fin = useFinancials();
  const [payDebt, setPayDebt] = useState<Debt | null>(null);
  const [payOpen, setPayOpen] = useState(false);

  const openPay = (d: Debt) => {
    setPayDebt(d);
    setPayOpen(true);
  };

  if (!hydrated) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <FadeIn>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Долги</h1>
            <p className="text-sm text-muted-foreground">Закрывайте их одну за одной ⚔️</p>
          </div>
          <AddDebtDialog />
        </div>
      </FadeIn>

      {debts.length === 0 ? (
        <EmptyState
          icon={Swords}
          title="Долгов пока нет"
          description="Добавьте кредитную карту, кредит или любой долг — и мы построим самый быстрый план погашения."
          action={<AddDebtDialog />}
        />
      ) : (
        <>
          {/* Summary */}
          <FadeIn>
            <Card className="grid grid-cols-3 divide-x divide-white/10 p-0">
              <Summary label="Всего" value={formatCurrency(fin.debtTotal)} />
              <Summary label="Мин / мес" value={formatCurrency(fin.minPayments)} />
              <Summary label="Ср. ставка" value={formatPercent(fin.apr)} />
            </Card>
          </FadeIn>

          {/* Simulator */}
          <FadeIn delay={0.05}>
            <StrategySimulator />
          </FadeIn>

          {/* List */}
          <div>
            <SectionHeading title="Ваши долги" subtitle={`всего ${debts.length}`} />
            <Stagger className="space-y-3">
              {debts.map((d) => (
                <StaggerItem key={d.id}>
                  <DebtCard debt={d} onPay={openPay} />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </>
      )}

      <PaymentDialog debt={payDebt} open={payOpen} onOpenChange={setPayOpen} />
    </div>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 text-center">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 font-bold tabular">{value}</p>
    </div>
  );
}
