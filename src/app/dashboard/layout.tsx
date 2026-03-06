
import { SecurityHeader } from "@/components/cyber/SecurityHeader";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <SecurityHeader />
      <div className="pt-20 px-6 pb-6">
        {children}
      </div>
    </div>
  );
}
